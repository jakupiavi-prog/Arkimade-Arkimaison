(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, character => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[character]));
  const state = {content:null, sha:null, page:'arkimade', tab:'projects', dirty:false, busy:false};
  const previews = new Map();
  const categories = [['housing','Housing'],['social-building','Social building'],['education','Education'],['urban-planning','Urban planning'],['restoration','Restoration'],['villa','Villa'],['apartments','Apartments'],['offices','Offices'],['hotels','Hotels'],['restaurants','Restaurants'],['beauty-salons','Beauty salons']];
  let draft = null, projectIndex = -1, draftDirty = false;
  const get = (object, path) => path.split('.').reduce((value, key) => value?.[key], object);
  function set(object, path, value) {
    const keys = path.split('.'); const key = keys.pop();
    keys.reduce((result, part) => result[part], object)[key] = value;
  }
  function current() { return state.content.studios[state.page]; }
  function message(text, failure = false, target = '#editor-status') {
    const element = $(target); element.textContent = text; element.classList.toggle('error', failure);
    element.setAttribute('role', failure ? 'alert' : 'status');
  }
  function refreshState() {
    $('#save-state').textContent = state.busy ? 'Saving…' : state.dirty ? 'Unpublished changes' : 'All changes saved';
    $('#state-dot').classList.toggle('unsaved', state.dirty);
    $('#publish').disabled = state.busy || !state.dirty;
    $('#publish').textContent = state.busy ? 'Please wait…' : 'Publish changes';
    document.querySelectorAll('[data-upload]').forEach(input => {input.disabled = state.busy;});
    $('#project-form button[type="submit"]').disabled = state.busy;
  }
  function changed(scope) {
    if (scope === 'draft') draftDirty = true;
    else state.dirty = true;
    refreshState();
  }
  async function api(action, method = 'GET', data) {
    let response;
    try {
      response = await fetch('/api/cms?action=' + action, {method, credentials:'same-origin', cache:'no-store', headers:{'Content-Type':'application/json'}, ...(data ? {body:JSON.stringify(data)} : {}), signal:AbortSignal.timeout(30000)});
    } catch {throw new Error('The editor could not connect. Your edits are still here. Please try again.');}
    let result;
    try { result = await response.json(); } catch {throw new Error('The editing service is unavailable. Check that the latest website version is deployed.');}
    if (!response.ok) {
      if (response.status === 401 && state.content && !['login','logout'].includes(action) && !$('#session-dialog').open) $('#session-dialog').showModal();
      const failure = new Error(result.error || 'Something went wrong. Please try again.');failure.status = response.status;throw failure;
    }
    return result;
  }
  function field(label, path, value, options = {}) {
    const id = (options.scope === 'draft' ? 'project-' : 'field-') + path.replaceAll('.', '-');
    const attrs = `id="${id}" data-field="${path}" data-scope="${options.scope || 'page'}" maxlength="${options.max || 1200}"${options.required ? ' required' : ''}`;
    const control = options.rows ? `<textarea ${attrs} rows="${options.rows}">${esc(value)}</textarea>` : `<input ${attrs} type="${options.type || 'text'}" value="${esc(value)}">`;
    return `<div class="field${options.full ? ' full' : ''}"><label for="${id}">${label}</label>${control}${options.hint ? `<small>${options.hint}</small>` : ''}</div>`;
  }
  function safeSource(value) {
    if (/^assets\/(?:[\w-]+\/)*[\w-]+\.(png|jpe?g|webp)$/i.test(value)) return value;
    try {const url = new URL(value);if (url.protocol === 'https:' && !url.username && !url.password) return value;} catch {}
    return '';
  }
  function photo(image) {
    if (!image.src) return '<div class="photo-preview staff-no-photo">No photo yet</div>';
    const src = previews.get(image.src) || safeSource(image.src);
    const crop = image.crop;
    const style = crop ? ` style="width:${924 / crop.w * 100}%;left:${-crop.x / crop.w * 100}%;top:${-crop.y / crop.h * 100}%"` : '';
    return `<div class="photo-preview${crop ? ' cropped' : ''}"${crop ? ` style="aspect-ratio:${crop.w}/${crop.h}"` : ''}><img src="${esc(src)}" alt="${esc(image.alt)}"${style}></div>`;
  }
  function galleryEditor() {
    const rows = draft.photos.map((image,i) => {
      const path = 'photos.' + i;
      const action = (key,label,disabled=false) => `<button type="button" class="quiet" data-action="${key}" data-index="${i}"${disabled?' disabled':''}>${label}</button>`;
      return `<article class="gallery-row">
        <div data-photo-path="${path}" data-scope="draft">${photo(image)}</div>
        <div><strong>${i ? 'Photo ' + (i+1) : 'Cover photo'}</strong>
          <div class="gallery-actions">
            <label class="quiet upload-label">Replace<input type="file" data-upload="${i}" accept="image/jpeg,image/png,image/webp"></label>
            ${i ? action('cover','Make cover') : ''}
            ${draft.photos.length > 1 ? action('up','Earlier',!i)+action('down','Later',i===draft.photos.length-1)+action('remove','Remove') : ''}
          </div>
          <details><summary>Photo details</summary>
            ${field('Image address',path+'.src',image.src,{scope:'draft',max:2048})}
            ${field('Describe this photo',path+'.alt',image.alt,{scope:'draft',max:300})}
          </details>
        </div>
      </article>`;
    }).join('');
    return `<h3>Project photos</h3><p>Choose several photos at once. The first appears on the project card.</p>
      ${rows}<label class="secondary upload-label">Add photos<input type="file" multiple data-upload="add" accept="image/jpeg,image/png,image/webp"></label>
      <p class="image-caption" role="status">JPG, PNG or WebP · Large photos are optimized automatically.</p>`;
  }
  function refreshGallery() {
    $('#project-gallery').innerHTML = galleryEditor();
    changed('draft');
  }
  $('#project-fields').addEventListener('click', event => {
    const button = event.target.closest('[data-action]');
    if (!button || state.busy) return;
    const {action,index} = button.dataset;
    const i = Number(index);
    const photos = draft.photos;
    if (action === 'remove') {
      if (!confirm('Remove this photo from the project?')) return;
      photos.splice(i,1);
    } else {
      const next = action === 'cover' ? 0 : i + (action === 'up' ? -1 : 1);
      photos.splice(next,0,photos.splice(i,1)[0]);
    }
    refreshGallery();
  });
  function card(title, intro, body) {return `<section class="editor-card"><h2>${title}</h2>${intro ? `<p>${intro}</p>` : ''}${body}</section>`;}
  function renderProjects() {
    const page = current();
    let result = `<div class="section-intro"><div><h2>Your projects</h2><p>Add a project, update its story, or arrange the order.</p></div><button type="button" class="primary" data-add-project>Add project</button></div>`;
    if (!page.projects.length) return result + '<p class="empty-projects">Your next project starts here. Add a photo and a few details.</p>';
    return result + '<div class="project-list">' + page.projects.map((project,index) => `<article class="project-row">${photo(project.image)}<div class="project-info"><h3>${esc(project.name)}</h3><p>${esc(project.type || project.area)}</p></div><div class="project-controls"><button type="button" class="quiet" data-edit-project="${index}">Edit project</button><button type="button" class="quiet" data-move-project="${index}" data-direction="-1" aria-label="Move ${esc(project.name)} up"${index === 0 ? ' disabled' : ''}>Up</button><button type="button" class="quiet" data-move-project="${index}" data-direction="1" aria-label="Move ${esc(project.name)} down"${index === page.projects.length - 1 ? ' disabled' : ''}>Down</button><button type="button" class="quiet danger" data-remove-project="${index}" aria-label="Remove ${esc(project.name)}">Remove</button></div></article>`).join('') + '</div>';
  }
  function renderContact() {
    const page=current();
    return card('Contact details', 'Shown in the footer of this studio’s pages and on the welcome page after you publish. Leave a field empty to hide it.', field('Email','contactEmail',page.contactEmail,{type:'email',max:254}) + field('Phone','contactPhone',page.contactPhone,{type:'tel',max:80}) + field('Address','contactAddress',page.contactAddress,{rows:3,max:400}));
  }
  function renderStaff() {
    const page = current();
    return '<div class="section-intro"><h2>Your staff</h2><button type="button" class="primary" data-add-staff>Add staff member</button></div>'
      + (page.staff.length ? page.staff.map((member,index) => {
        const path = 'staff.' + index;
        return card('Staff member ' + (index + 1), '', field('Full name',path+'.name',member.name,{max:160,required:true}) + field('Role',path+'.role',member.role,{max:160}) + field('Biography',path+'.bio',member.bio,{rows:4,max:3000})
          + `<div class="staff-controls"><button type="button" class="quiet" data-move-staff="${index}" data-direction="-1"${index===0?' disabled':''}>Move up</button><button type="button" class="quiet" data-move-staff="${index}" data-direction="1"${index===page.staff.length-1?' disabled':''}>Move down</button><button type="button" class="quiet danger" data-remove-staff="${index}">Remove member</button></div>`);
      }).join('') : '<p class="empty-projects">Add your first staff member to introduce the team.</p>');
  }
  function render() {
    $('#page-title').textContent = state.page === 'arkimaison' ? 'Arkimaison' : 'Arkimade';
    $('#page-description').textContent = 'Manage projects, staff, and contact details.';
    $('#view-site').href = state.page + (state.tab === 'staff' ? '-staff' : '') + '.html';
    $('#page-nav').querySelectorAll('button').forEach(button => {
      if(button.dataset.page === state.page) button.setAttribute('aria-current','page'); else button.removeAttribute('aria-current');
    });
    $('#section-tabs').hidden = false;
    $('#section-tabs').innerHTML = [['projects','Projects'],['staff','Staff'],['contact','Contact']].map(([key,label]) => `<button type="button" data-tab="${key}"${state.tab === key ? ' aria-current="page"' : ''}>${label}</button>`).join('');
    $('#editor').innerHTML = {projects:renderProjects,staff:renderStaff,contact:renderContact}[state.tab]();
    refreshState();
  }
  function updatePhotographs() {
    document.querySelectorAll('[data-photo-path]').forEach(container => {
      const source = container.dataset.scope === 'draft' ? draft : current();
      container.innerHTML = photo(get(source,container.dataset.photoPath));
    });
  }
  function openProject(index) {
    projectIndex = index;
    draft = index >= 0 ? structuredClone(current().projects[index]) : {name:'',subtitle:'',area:'',floors:'',type:state.page === 'arkimade' ? 'Architecture' : 'Interior design',description:'',image:{src:'',alt:''},categories:[]};
    draftDirty = false;
    draft.photos = [draft.image, ...(draft.gallery || [])];
    const f = (label,path,options = {}) => field(label,path,get(draft,path),{...options,scope:'draft'});
    $('#project-editor-title').textContent = index < 0 ? 'A new project' : 'Edit project';
    $('#project-fields').innerHTML = f('Project name','name',{required:true,max:160}) + '<section class="image-editor" id="project-gallery">' + galleryEditor() + '</section>' + f('Short caption','subtitle',{max:400}) + '<div class="field-grid">' + f('Area or room','area',{max:120,hint:'For example: 300 m² or Living room.'}) + f('Levels or project stage','floors',{max:120,hint:'For example: Two storeys or Completed.'}) + '</div>' + f('Project type','type',{max:120,hint:'For example: Villa, Office, or Interior design.'}) + (state.page === 'arkimade' ? '<fieldset class="category-options"><legend>Show in these categories</legend>' + categories.map(([key,label]) => `<label><input type="checkbox" value="${key}" data-category${draft.categories.includes(key) ? ' checked' : ''}> ${label}</label>`).join('') + '</fieldset>' : '') + f('The story behind this project','description',{rows:5,max:6000});
    $('#project-editor').showModal();refreshState();
  }
  function closeProject() {
    if (state.busy) return;
    if (draftDirty && !confirm('Discard the changes to this project?')) return;
    draftDirty = false;$('#project-editor').close();draft = null;
  }
  // Leave room for base64 and JSON in the serverless request.
  async function preparePhoto(file) {
    const targetBytes = 3 * 1024 * 1024;
    if (file.size <= targetBytes) return file;
    const url = URL.createObjectURL(file);
    const image = new Image();
    try {
      image.src = url;
      await image.decode();
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
      const longest = Math.max(image.naturalWidth, image.naturalHeight);
      let scale = Math.min(1, 3840 / longest);
      while (scale * longest >= 1) {
        canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        // Browsers without WebP encoding fall back to PNG, preserving transparency.
        const photo = await new Promise(resolve => canvas.toBlob(resolve, 'image/webp', 0.9));
        if (photo && photo.size <= targetBytes) return photo;
        scale *= 0.8;
      }
      throw new Error('Unable to encode image');
    } catch {
      throw new Error('This browser could not process the photo. Try exporting it as a smaller JPG or PNG.');
    } finally {
      URL.revokeObjectURL(url);
    }
  }
  async function upload(input) {
    const files = Array.from(input.files);
    if (!files.length || state.busy) return;
    if (files.some(file => !['image/jpeg','image/png','image/webp'].includes(file.type))) {
      alert('Choose JPG, PNG or WebP photos. Export HEIC photos as JPG first.');
      input.value = '';return;
    }
    state.busy = true;refreshState();
    const gallery = $('#project-gallery');
    const status = gallery.querySelector('[role="status"]');
    const adding = input.dataset.upload === 'add';
    let completed = 0;
    try {
      for (const file of files) {
        status.textContent = 'Uploading photo ' + (completed+1) + ' of ' + files.length + '…';
        const prepared = await preparePhoto(file);
        const data = await new Promise((resolve,reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result.split(',')[1]);
          reader.onerror = () => reject(new Error('The photo could not be read.'));
          reader.readAsDataURL(prepared);
        });
        const result = await api('media','POST',{data});
        previews.set(result.src, URL.createObjectURL(prepared));
        const image = {src:result.src,alt:''};
        if (!adding) draft.photos[Number(input.dataset.upload)] = image;
        else if (!draft.photos[0].src) draft.photos[0] = image;
        else draft.photos.push(image);
        completed++;
        draftDirty = true;
      }
    } catch (failure) {
      alert('Uploaded ' + completed + ' of ' + files.length + '. ' + failure.message);
    } finally {
      state.busy = false;
      if (completed) refreshGallery();
      else {input.value = '';status.textContent = 'Upload failed. Please try again.';refreshState();}
    }
  }
  document.addEventListener('input', event => {
    const input = event.target;
    if (!input.matches('[data-field]') || !state.content) return;
    const scope = input.dataset.scope;
    const target = scope === 'draft' ? draft : current();
    set(target,input.dataset.field,input.value);
    if (input.dataset.field.endsWith('.src')) delete get(target,input.dataset.field.slice(0,-4)).crop;
    changed(scope);
  });
  document.addEventListener('change', event => {
    const input = event.target;
    if (input.matches('[data-upload]')) {upload(input);return;}
    if (input.matches('[data-field$=".src"]')) updatePhotographs();
    if (input.matches('[data-category]')) {draft.categories = [...$('#project-fields').querySelectorAll('[data-category]:checked')].map(checkbox => checkbox.value);changed('draft');}
  });
  $('#page-nav').addEventListener('click', event => {
    const button = event.target.closest('[data-page]');if (!button || state.busy) return;
    state.page = button.dataset.page;state.tab = 'projects';render();
  });
  $('#section-tabs').addEventListener('click', event => {const button = event.target.closest('[data-tab]');if (button && !state.busy) {state.tab = button.dataset.tab;render();}});
  $('#editor').addEventListener('click', event => {
    if (state.busy) return;
    const button = event.target.closest('button');if (!button) return;
    if (button.hasAttribute('data-add-staff')) {
      if (current().staff.length >= 30) {message('Each studio can have up to 30 staff members.',true);return;}
      current().staff.push({name:'',role:'',bio:''});changed();render();
    }
    if (button.hasAttribute('data-remove-staff')) {
      const index = Number(button.dataset.removeStaff);
      if (confirm('Remove this staff member? Publish when ready to apply the change.')) {current().staff.splice(index,1);changed();render();}
    }
    if (button.hasAttribute('data-move-staff')) {
      const staff=current().staff,index=Number(button.dataset.moveStaff),next=index+Number(button.dataset.direction);
      if(next>=0 && next<staff.length){[staff[index],staff[next]]=[staff[next],staff[index]];changed();render();}
    }
    if (button.hasAttribute('data-add-project')) {
      if (current().projects.length >= 60) {message('This studio already has 60 projects. Remove one before adding another.',true);return;}
      openProject(-1);
    }
    if (button.hasAttribute('data-edit-project')) openProject(Number(button.dataset.editProject));
    if (button.hasAttribute('data-remove-project')) {
      const index = Number(button.dataset.removeProject);
      if (confirm('Remove “' + current().projects[index].name + '” from this page? You can publish this change when ready.')) {current().projects.splice(index,1);changed();render();}
    }
    if (button.hasAttribute('data-move-project')) {
      const projects = current().projects, index = Number(button.dataset.moveProject), next = index + Number(button.dataset.direction);
      if (next >= 0 && next < projects.length) {[projects[index],projects[next]] = [projects[next],projects[index]];changed();render();}
    }
  });
  $('#project-form').addEventListener('submit', async event => {
    event.preventDefault();if (state.busy) return;
    if (draft.photos.some(image => !image.src.trim())) {
      alert('Add a photo or enter its image address before saving.');return;
    }
    const {photos} = draft;
    draft.image = photos[0];
    draft.gallery = photos.slice(1);
    delete draft.photos;
    state.busy = true;refreshState();
    message('Translating the project into Albanian and English…');
    try {
      const content = structuredClone(state.content);
      const index = projectIndex < 0 ? content.studios[state.page].projects.length : projectIndex;
      content.studios[state.page].projects[index] = draft;
      const result = await api('translate','POST',{content,brand:state.page,index});
      if (!result.project) throw new Error('The project could not be translated. Please try again.');
      draft = result.project;
    } catch (failure) {
      draft.photos = [draft.image,...(draft.gallery||[])];
      state.busy = false;refreshState();message(failure.message,true);
      alert(failure.message);return;
    }
    state.busy = false;
    if (projectIndex < 0) current().projects.push(draft);else current().projects[projectIndex] = draft;
    draftDirty = false;draft = null;$('#project-editor').close();changed();render();
  });
  $('#close-project').addEventListener('click',closeProject);$('#cancel-project').addEventListener('click',closeProject);
  $('#project-editor').addEventListener('cancel', event => {event.preventDefault();closeProject();});
  $('#publish').addEventListener('click', async () => {
    if (state.busy || !state.dirty) return;
    for (const field of $('#editor').querySelectorAll('input,textarea')) if (!field.reportValidity()) return;
    for (const [brand,page] of Object.entries(state.content.studios)) {
      const incomplete=page.staff.findIndex(member=>!member.name.trim());
      if(incomplete>=0){state.page=brand;state.tab='staff';render();message('Enter a name for staff member ' + (incomplete+1) + ', or remove the empty member, before publishing.',true);return;}
    }
    const snapshot = JSON.stringify(state.content);
    state.busy = true;refreshState();message('Saving your changes…');
    try {
      const result = await api('content','PUT',{content:JSON.parse(snapshot),sha:state.sha});
      state.sha = result.sha;state.dirty = JSON.stringify(state.content) !== snapshot;
      message(result.message);
    } catch (failure) {message(failure.message,true);}
    finally {state.busy = false;refreshState();}
  });
  async function start() {
    const result = await api('content');
    state.content=result.content;state.sha=result.sha;state.dirty=false;
    $('#sign-in').hidden=true;$('#dashboard').hidden=false;
    render();
  }
  $('#login-form').addEventListener('submit', async event => {
    event.preventDefault();const button = event.target.querySelector('button');button.disabled = true;
    try {await api('login','POST',{password:$('#password').value});$('#password').value = '';await start();}
    catch (failure) {message(failure.message,true,'#login-status');}
    finally {button.disabled = false;}
  });
  $('#session-form').addEventListener('submit', async event => {
    event.preventDefault();const button = event.target.querySelector('button');button.disabled = true;
    try {await api('login','POST',{password:$('#session-password').value});$('#session-password').value = '';$('#session-dialog').close();message('Signed in again. Your edits are ready to publish.');}
    catch (failure) {$('#session-status').textContent = failure.message;}
    finally {button.disabled = false;}
  });
  $('#cancel-session').addEventListener('click', () => $('#session-dialog').close());
  $('#sign-out').addEventListener('click', async () => {
    if (state.busy || ((state.dirty || draftDirty) && !confirm('Sign out and discard your unpublished changes?'))) return;
    try {await api('logout','POST',{});state.dirty = false;draftDirty = false;location.reload();} catch (failure) {message(failure.message,true);}
  });
  window.addEventListener('beforeunload', event => {if (state.dirty || draftDirty || state.busy) {event.preventDefault();event.returnValue = '';}});
  async function boot() {
    try {
      const status = await api('status');
      if (status.authenticated) await start();
      else if (!status.configured) {
        $('#login-form').querySelector('button').disabled = true;$('#password').disabled = true;
        message('Publishing is not connected. Please contact the site administrator.',false,'#login-status');
      } else message('Sign in with your owner password.',false,'#login-status');
    } catch (failure) {message(failure.message,true,'#login-status');}
  }
  boot();
})();
