const {test}=require('node:test');
const assert=require('node:assert/strict');
const {translateProject}=require('./lib/translate.cjs');
const {validateContent}=require('./lib/content.cjs');
const {render}=require('./lib/render.cjs');
test('translation supports both languages, survives storage and is reused until text changes',async()=>{
  const content=structuredClone(require('./content/site.json'));
  let calls=0;
  const options={key:'fixture',request:async(url,request)=>{
    calls++;
    const {q,target,source,format}=JSON.parse(request.body);
    assert.equal(source,undefined);
    assert.equal(format,'text');
    return {ok:true,json:async()=>({data:{translations:q.map(text=>({translatedText:target+' '+text}))}})};
  }};
  const studio=content.studios.arkimade;
  studio.projects[0]=await translateProject(studio.projects[0],options);
  assert.equal(calls,2);
  const saved=validateContent(content);
  assert.equal(saved.studios.arkimade.projects[0].translations.sq[studio.projects[0].description],'sq '+studio.projects[0].description);
  const html=render(require('node:fs').readFileSync('arkimade.html','utf8'),saved,'arkimade.html');
  assert(html.indexOf('id="project-translations"')<html.indexOf('src="assets/language.js"'));
  await translateProject(studio.projects[0],options);
  assert.equal(calls,2);
  studio.projects[0].description='Një shtëpi e re.';
  await translateProject(studio.projects[0],options);
  assert.equal(calls,4);
});
test('missing configuration and service failures preserve original project',async()=>{
  const project=structuredClone(require('./content/site.json').studios.arkimade.projects[0]);
  await assert.rejects(translateProject(project,{key:''}),/GOOGLE_TRANSLATE_API_KEY/);
  await assert.rejects(translateProject(project,{key:'fixture',request:async()=>({ok:false})}),/could not finish/);
  assert.equal(project.translations,undefined);
});
