const $ = selector => document.querySelector(selector);
const brand = document.body.dataset.brand || 'Arkimade';
const interior = brand === 'Arkimaison';
const {t} = siteLanguage;
const projects = JSON.parse(document.querySelector('#studio-data').textContent);
function closeMenu() {
  $('.header nav').classList.remove('open');
  $('.menu-button').setAttribute('aria-expanded','false');
  $('.menu-button').setAttribute('aria-label',siteLanguage.t('Open navigation'));
}
function openDialog(id) {
  document.querySelectorAll('dialog[open]').forEach(dialog => dialog.close());
  closeMenu();
  $(id).showModal();
  document.body.classList.add('modal-open');
}
document.querySelectorAll('[data-contact]').forEach(button => button.addEventListener('click',()=>openDialog('#contact-dialog')));
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.close-dialog').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>document.body.classList.toggle('modal-open',Boolean(document.querySelector('dialog[open]'))));
  dialog.addEventListener('click',event=>{
    if(event.target!==dialog)return;
    const bounds=dialog.getBoundingClientRect();
    if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)dialog.close();
  });
});
function projectGallery(project, node) {
  const images = [project.image, ...(project.gallery || [])];
  const frame = node('div','','project-gallery');
  const picture = node('div');
  const photo = node('img');
  const count = node('span');
  const play = node('button','Play');
  const dialog = $('#project-dialog');
  let index = 0, timer;
  picture.append(photo);
  frame.append(picture);
  function show(step) {
    index = (index + step + images.length) % images.length;
    const image = images[index];
    picture.className = image.crop ? 'crop' : 'crop cms-photo';
    for (const [key,value] of Object.entries(image.crop || {})) picture.style.setProperty('--'+key,value);
    photo.src = image.src;
    photo.alt = t(image.alt) || t(project.name) + (document.documentElement.lang==='sq' ? ' — foto ' : ' — photo ') + (index+1);
    count.textContent = (index+1) + ' / ' + images.length;
  }
  show(0);
  if (images.length === 1) return frame;
  const controls = node('div','','slide-controls');
  const previous = node('button','←'), next = node('button','→');
  previous.setAttribute('aria-label',siteLanguage.t('Previous photo'));
  next.setAttribute('aria-label',siteLanguage.t('Next photo'));
  count.setAttribute('aria-live','polite');
  controls.append(previous,count,next,play);
  frame.append(controls);
  function stop() {
    clearInterval(timer);
    timer = null;
    play.textContent = t('Play');
    count.setAttribute('aria-live','polite');
  }
  function move(step) {stop();show(step);}
  previous.onclick = () => move(-1);
  next.onclick = () => move(1);
  play.onclick = () => {
    if (timer) return stop();
    play.textContent = t('Pause');
    count.setAttribute('aria-live','off');
    timer = setInterval(() => show(1),4000);
  };
  function onKey(event) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    }
  }
  dialog.addEventListener('keydown',onKey);
  dialog.addEventListener('close',() => {
    stop();
    dialog.removeEventListener('keydown',onKey);
  },{once:true});
  let start;
  picture.addEventListener('touchstart',e => {start = e.touches.length === 1 ? e.touches[0] : null;},{passive:true});
  picture.addEventListener('touchend',e => {
    if (!start) return;
    const end = e.changedTouches[0];
    const dx = end.clientX - start.clientX;
    if (Math.abs(dx) > Math.max(40,Math.abs(end.clientY-start.clientY))) move(dx < 0 ? 1 : -1);
    start = null;
  });
  return frame;
}
document.querySelectorAll('[data-project]').forEach(button=>button.addEventListener('click',()=>{
  const project=projects[Number(button.dataset.project)];
  if (!project) return;
  const node=(tag,text,className)=>{const element=document.createElement(tag);if(text)element.textContent=t(text);if(className)element.className=className;return element;};
  const picture=projectGallery(project,node);
  const detail=node('div','','project-detail');
  detail.append(node('span',interior?'INTERIOR DESIGN':'ARCHITECTURE','eyebrow'),node('h2',project.name),node('p',project.description));
  const meta=node('div','','detail-meta');
  [project.area,project.floors,project.type].forEach(value=>meta.append(node('span',value)));
  const discuss=node('button','DISCUSS YOUR PROJECT','button');discuss.id='similar-project';
  detail.append(meta,discuss);$('#project-content').replaceChildren(picture,detail);
  $('#similar-project').addEventListener('click',()=>{
    openDialog('#contact-dialog');
    $('#contact-form [name=vision]').value=(document.documentElement.lang==='sq' ? 'Më intereson një projekt i frymëzuar nga ' : "I'm interested in a project inspired by ")+t(project.name)+'. ';
  });
  openDialog('#project-dialog');
}));
$('.menu-button').addEventListener('click',()=>{
  const expanded=$('.header nav').classList.toggle('open');
  $('.menu-button').setAttribute('aria-expanded',String(expanded));
  $('.menu-button').setAttribute('aria-label',siteLanguage.t(expanded?'Close navigation':'Open navigation'));
});
document.querySelectorAll('.header nav a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu();});
let briefUrl;
$('#contact-form').addEventListener('submit',event=>{
  event.preventDefault();
  const data=new FormData(event.target);
  const text=document.documentElement.lang==='sq'
    ? brand.toUpperCase()+' — PËRMBLEDHJE E PROJEKTIT '+(interior?'TË DIZAJNIT TË BRENDSHËM':'ARKITEKTUROR')+'\n\nEmri: '+data.get('name')+'\nEmail: '+data.get('email')+'\nLloji i projektit: '+data.get('type')+'\nVendndodhja: '+data.get('location')+'\n\nVIZIONI\n'+data.get('vision')+'\n\nPërgatitur në faqen e '+brand+'. Kjo përmbledhje nuk është dërguar.\n'
    : brand.toUpperCase()+' — '+(interior?'INTERIOR DESIGN':'ARCHITECTURAL')+' PROJECT BRIEF\n\nName: '+data.get('name')+'\nEmail: '+data.get('email')+'\nProject type: '+data.get('type')+'\nLocation: '+data.get('location')+'\n\nVISION\n'+data.get('vision')+'\n\nPrepared with the '+brand+' concept website. This brief has not been sent.\n';
  if(briefUrl)URL.revokeObjectURL(briefUrl);
  briefUrl=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
  $('#download-brief').href=briefUrl;
  $('#download-brief').download=brand.toLowerCase()+'-project-brief.txt';
  event.target.hidden=true;
  $('#brief-success').hidden=false;
});
$('.edit-brief').addEventListener('click',()=>{
  $('#contact-form').hidden=false;
  $('#brief-success').hidden=true;
});
$('#year').textContent=new Date().getFullYear();

