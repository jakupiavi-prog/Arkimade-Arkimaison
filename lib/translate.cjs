const crypto = require('node:crypto');
function texts(project) {
  return [...new Set(['name','subtitle','area','floors','type','description'].map(key=>project[key])
    .concat([project.image,...(project.gallery||[])].map(image=>image.alt)).filter(Boolean))];
}
function revision(project) {
  return crypto.createHash('sha256').update(JSON.stringify(texts(project))).digest('hex');
}
async function translateProject(project, {key=process.env.GOOGLE_TRANSLATE_API_KEY, request=fetch}={}) {
  const source = revision(project);
  if (project.translations?.source === source) return project;
  if (!key) throw Object.assign(new Error('Automatic translation needs GOOGLE_TRANSLATE_API_KEY in the hosting settings. Your project edits are still open.'),{status:503});
  const values = texts(project);
  const translations = {source,en:{},sq:{}};
  for (const target of ['en','sq']) {
    const response = await request('https://translation.googleapis.com/language/translate/v2', {
      method:'POST',headers:{'Content-Type':'application/json','X-Goog-Api-Key':key},
      body:JSON.stringify({q:values,target,format:'text'}),signal:AbortSignal.timeout(12000)
    });
    if (!response.ok) throw Object.assign(new Error('Translation could not finish. Check the translation service and try again. Your edits are still open.'),{status:502});
    const result = await response.json();
    if (result.data?.translations?.length !== values.length) throw new Error('Incomplete translation response.');
    values.forEach((text,i)=>{
      const translated = result.data.translations[i].translatedText;
      if (typeof translated !== 'string' || !translated.trim()) throw new Error('Invalid translation response.');
      translations[target][text] = translated;
    });
  }
  return {...project,translations};
}
module.exports = {translateProject,revision,texts};
