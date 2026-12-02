'use strict';
// Dependency-free catalog and transport checks; run from any working directory.
const fs=require('node:fs'), path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
const html=read('index.html'), manifest=JSON.parse(read('quality/chant-evidence.json'));
const baseline={"shiva":"4ffbf905","gayatri":"90e60663","restored":"fc13c164","mahamrityunjaya":"fe4d25de"};
const fail=m=>{throw Error(m)};
const assert=(b,m)=>{if(!b)fail(m)};
const nonempty=x=>typeof x==='string'&&x.trim().length>0;
const url=x=>{try{const u=new URL(x);return u.protocol==='https:'||u.protocol==='http:'}catch{return false}};
function fingerprint(v){let h=2166136261;for(const c of JSON.stringify(v))h=Math.imul(h^c.codePointAt(0),16777619)>>>0;return h.toString(16).padStart(8,'0');}
const raw=html.match(/<script id="chantData" type="application\/json">([\s\S]*?)<\/script>/);
assert(raw,'Missing embedded chantData');
const library=JSON.parse(raw[1]);
const script=html.match(/<script>([\s\S]*?)<\/script>/);
assert(script,'Missing player JavaScript');
const js=script[1];new Function(js);
if(process.argv.includes('--fingerprints')){console.log(JSON.stringify(Object.fromEntries(Object.entries(library).map(([k,v])=>[k,fingerprint(v)])),null,2));}else{
function validate(catalog,evidence,source){
 assert(evidence.schemaVersion===1&&evidence.entries,'Evidence schema version');
 assert(Object.keys(catalog).length>0,'Empty catalog');
 const select=source.match(/<select id="chantSelect">([\s\S]*?)<\/select>/);
 assert(select,'Missing chant selector');
 const options=Array.from(select[1].matchAll(/<option value="([^"]+)">/g),m=>m[1]);
 assert(options.length===new Set(options).size,'Duplicate selector key');
 assert(JSON.stringify([...options].sort())===JSON.stringify(Object.keys(catalog).sort()),'Selector/catalog mismatch');
 assert(JSON.stringify(Object.keys(evidence.entries).sort())===JSON.stringify(Object.keys(catalog).sort()),'Evidence/catalog mismatch');
 for(const [key,c] of Object.entries(catalog)){
  const check=(b,m)=>assert(b,key+': '+m);
  check(/^[a-z][a-z0-9-]*$/.test(key),'invalid stable ID');
  for(const k of ['title','dev','subtitle'])check(nonempty(c[k]),'missing '+k);
  check(Array.isArray(c.refs)&&c.refs.length>=2,'need at least two references');
  check(c.refs.every(r=>Array.isArray(r)&&r.length===3&&nonempty(r[0])&&url(r[1])&&nonempty(r[2])),'invalid references');
  const e=evidence.entries[key];check(e&&['classical','vedic','other'].includes(e.mode),'missing or invalid edition mode');
  check(e.fingerprint===fingerprint(c),'edition changed; refresh evidence after review (fingerprint is a regression checksum, not authentication)');
  check(nonempty(e.edition)&&nonempty(e.limitations),'missing edition/limitations');
  const legacy=e.status==='legacy-unreviewed';
  if(legacy){check(baseline[key]===fingerprint(c),'legacy exemption only for unchanged original editions');}
  else{
   check(e.status==='source-audited','new/changed editions require source-audited evidence');
   check(/^\d{4}-\d{2}-\d{2}$/.test(e.reviewDate||'')&&nonempty(e.reviewedBy),'missing audit date/reviewer (agent or human, no invented credentials)');
   check(Array.isArray(e.sourceChecks)&&e.sourceChecks.length>=2,'need source evidence');
   const claims=['text','transliteration','translation','metre','quantity','phrasing','intonation'];
   for(const r of e.sourceChecks){check(r&&url(r.url)&&c.refs.some(x=>x[1]===r.url)&&nonempty(r.locator)&&nonempty(r.finding)&&Array.isArray(r.claims)&&r.claims.length&&r.claims.every(x=>claims.includes(x)),'incomplete source check or uncited URL');}
   for(const cl of claims)check(e.sourceChecks.some(r=>r.claims.includes(cl)),'missing evidence for '+cl);
   check(new Set(e.sourceChecks.filter(r=>r.claims.includes('text')).map(r=>new URL(r.url).hostname)).size>=2,'text needs independent corroboration (also verify actual independence manually)');
   check(Array.isArray(e.expectedVerses)&&e.expectedVerses.length===c.verses.length,'missing independent metrical audit');
   for(const k of ['text','prosody','intonation','arrangement','listening','device'])check(nonempty(e.review?.[k]),'missing review field '+k);
   check(nonempty(e.prefixPolicy),'missing prefix/suffix and variant policy');
   check(e.mode!=='vedic'||nonempty(c.prefixNote),'Vedic chant must explicitly distinguish liturgical additions');
  }
  check(['editorial-melody','editorial-accent-guide','recording-transcription','documented-notation','unpitched'].includes(e.pitchProvenance),'invalid pitch provenance');
  if(['recording-transcription','documented-notation'].includes(e.pitchProvenance)){
   check(e.pitchSource&&url(e.pitchSource.url)&&c.refs.some(r=>r[1]===e.pitchSource.url)&&nonempty(e.pitchSource.locator)&&nonempty(e.pitchSource.method)&&nonempty(e.pitchSource.rights)&&nonempty(e.pitchSource.verification),'source-derived pitch requires traceable source, method, rights and validation');
  }
  check(Array.isArray(c.verses)&&c.verses.length>0,'missing verses');
  c.verses.forEach((v,vi)=>{
   const vc=(b,m)=>check(b,'verse '+(vi+1)+': '+m);
   for(const k of ['title','description','meter'])vc(nonempty(v[k]),'missing '+k);
   vc(Number.isInteger(v.units)&&v.units>0,'bad loop length');
   vc(Array.isArray(v.lines)&&v.lines.length>0,'empty verse');
   const first=v.lines[0].syllables, breaks=Array.isArray(v.yati)?v.yati:[v.yati];
   vc(Array.isArray(first)&&first.length>0,'missing syllables');
   vc(breaks.every((n,i)=>Number.isInteger(n)&&n>0&&n<first.length&&(i===0||n>breaks[i-1])),'bad or unordered phrase boundaries');
   const signature=first.map(x=>x.weight).join('');
   v.lines.forEach((l,li)=>{
    const lc=(b,m)=>vc(b,'line '+(li+1)+': '+m);
    for(const k of ['sanskrit','roman','english'])lc(nonempty(l[k]),'missing '+k);
    lc(Array.isArray(l.syllables)&&l.syllables.length===first.length,'inconsistent syllable count for shared loop');
    lc(l.syllables.every(x=>nonempty(x.roman)&&nonempty(x.dev)&&[1,2].includes(x.weight)&&Number.isInteger(x.note)&&x.note>=0&&x.note<=2),'invalid syllable, weight or pitch index (current engine supports 0–2)');
    lc(l.syllables.reduce((a,b)=>a+b.weight,0)===v.units,'pulse sum differs from declared units');
    lc(l.syllables.map(x=>x.weight).join('')===signature,'shared loop requires identical weight pattern; extend engine if needed');
    if(e.mode==='vedic')lc(l.syllables.every(x=>['A','U','S','P'].includes(x.accent)&&x.note===(x.accent==='A'?0:x.accent==='S'?2:1)),'invalid Vedic accent-to-guide mapping');
    else lc(l.syllables.every(x=>x.accent===undefined),'do not impose Vedic accent fields on non-Vedic chant');
    if(!legacy){
     const expected=e.expectedVerses[vi]?.lines?.[li];
     lc(expected&&expected.syllables===l.syllables.length&&expected.weights===signature&&expected.units===v.units,'independent metrical record mismatch');
     if(e.mode==='vedic')lc(expected.accents===l.syllables.map(x=>x.accent).join(''),'independent accent record mismatch');
    }
   });
   if(!legacy){const ev=e.expectedVerses[vi];vc(ev&&ev.meter===v.meter&&JSON.stringify(ev.boundaries)===JSON.stringify(breaks)&&ev.lines.length===v.lines.length,'independent phrase/meter audit mismatch');}
  });
 }
}
validate(library,manifest,html);
function negative(label,mutate){
 const c=JSON.parse(JSON.stringify(library)),e=JSON.parse(JSON.stringify(manifest));
 const source=mutate(c,e,html)||html;
 let rejected=false;try{validate(c,e,source)}catch{rejected=true}
 assert(rejected,'Negative fixture not rejected: '+label);
}
const first=Object.keys(library)[0];
negative('missing evidence',(c,e)=>{delete e.entries[first]});
negative('missing references',(c,e)=>{c[first].refs=[];e.entries[first].fingerprint=fingerprint(c[first])});
negative('changed legacy edition',(c,e)=>{c[first].title+=' changed';e.entries[first].fingerprint=fingerprint(c[first])});
negative('bad pulse total',(c,e)=>{c[first].verses[0].units++;e.entries[first].fingerprint=fingerprint(c[first])});
negative('missing selector',(c,e,h)=>h.replace('<select id="chantSelect">','<select id="missing">'));
negative('incomplete new audit',(c,e)=>{e.entries[first].status='source-audited'});
// Isolate actual structural checks from the grandfathering gate with a synthetic reviewed fixture.
const fixture=JSON.parse(JSON.stringify(library)), fm=JSON.parse(JSON.stringify(manifest)), fc=fixture[first], fe=fm.entries[first];
Object.assign(fe,{status:'source-audited',reviewDate:'2026-01-01',reviewedBy:'synthetic test fixture (not a real audit)',prefixPolicy:'test',review:Object.fromEntries(['text','prosody','intonation','arrangement','listening','device'].map(k=>[k,'test fixture'])),sourceChecks:fc.refs.slice(0,2).map(r=>({url:r[1],locator:'fixture',finding:'fixture',claims:['text','transliteration','translation','metre','quantity','phrasing','intonation']})),expectedVerses:fc.verses.map(v=>({meter:v.meter,boundaries:Array.isArray(v.yati)?v.yati:[v.yati],lines:v.lines.map(l=>({syllables:l.syllables.length,weights:l.syllables.map(s=>s.weight).join(''),units:v.units,accents:l.syllables.map(s=>s.accent||'').join('')}))}))});
validate(fixture,fm,html);
fc.verses[0].lines[0].syllables[0].weight=3;fe.fingerprint=fingerprint(fc);
let bad=false;try{validate(fixture,fm,html)}catch{bad=true}assert(bad,'Invalid weight accepted');
// Exercise the actual app's script using a minimal DOM/storage shim (not a real browser/audio test).
function el(tag='div'){return {tagName:tag.toUpperCase(),value:'',checked:false,children:[],style:{},dataset:{},classList:{toggle(){},add(){},remove(){}},append(...x){this.children.push(...x)},replaceChildren(...x){this.children=x},setAttribute(){},addEventListener(){},querySelectorAll(){return []},querySelector(){return null},get options(){return this.children},parentElement:{setAttribute(){}},getBoundingClientRect(){return {top:100,bottom:200}}}}
const ids={};for(const m of html.matchAll(/id="([^"]+)"/g))ids[m[1]]=el();
ids.chantData.textContent=JSON.stringify(library);ids.intro.textContent='Practice edition';
const doc={getElementById:id=>ids[id],createElement:el,createTextNode:t=>({textContent:t}),querySelectorAll:()=>[],addEventListener(){},body:el()};
const win={addEventListener(){}},store={},ls={getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v};
const runtime = [
"const ok=(b,m)=>{if(!b)throw Error(chant+': '+m)};",
"for(const [key,e] of Object.entries(E.entries)){",
"loadChant(key);ok(vedic()===(e.mode==='vedic'),'wrong engine classification; update mode routing');",
"ok($('verseNav').children.length===V.length&&$('editVerse').children.length===V.length,'navigation');",
"ok($('lines').children.length===V[0].lines.length,'lyric rendering');",
"for(let v=0;v<V.length;v++){",
"let pp=pulses(v);ok(pp.length===V[v].units,'pulse grid');ok(pp.filter(p=>p.on).length===V[v].lines[0].syllables.length,'syllable onsets');",
"ok(pp.filter(p=>p.boundary).length===(Array.isArray(V[v].yati)?V[v].yati.length:1),'phrase boundaries');",
"for(const style of ['original','sparse','full','ceremonial']){let rows=preset(v,style);ok(rows.length===5&&rows.every(r=>r.length===pp.length&&r.every(x=>[0,1,2].includes(x))),'preset grid');if(e.mode==='vedic'&&style==='original')ok(rows.every(r=>r.every(x=>x===0)),'unaccompanied Vedic default');}",
"ok(V[v].lines.every(l=>l.syllables.every(s=>Number.isFinite(pitch(s.note))&&!pitchLabel(s).includes('undefined'))),'pitch labels');}",
"if(e.mode==='vedic')ok(!$('drone').checked&&+$('countin').value===0,'Vedic drone/count-in default');",
"const total=V.reduce((n,v)=>n+v.units*v.lines.length,0);repeats=V.map(()=>1);$('loopEnabled').checked=false;let p={v:0,l:0,r:0,p:0};for(let i=0;i<total;i++){ok(p!==null,'premature stop');p=nextPosition(p)}ok(p===null,'did not stop');",
"$('loopEnabled').checked=true;$('repeatMode').value='loop';p={v:0,l:0,r:0,p:0};for(let i=0;i<total;i++)p=nextPosition(p);ok(p.v===0&&p.l===0&&p.p===0,'whole loop');",
"$('repeatMode').value='verse';p={v:0,l:0,r:0,p:0};for(let i=0;i<V[0].units*V[0].lines.length;i++)p=nextPosition(p);ok(p.v===0&&p.l===0&&p.p===0,'verse loop');",
"repeats[0]=2;p={v:0,l:0,r:0,p:V[0].units-1};ok(nextPosition(p).r===1&&nextPosition(p).p===0,'line repetition');",
"patterns[0][0][0]=2;save();const other=Object.keys(library).find(k=>k!==key);if(other){loadChant(other);loadChant(key);ok(patterns[0][0][0]===2,'preset persistence');}delete store[settingsKey];",
"}",
"ok(estimateTap([0,500,1000,1500],'beat')===120,'quarter tap');ok(estimateTap([0,250,500,750],'pulse')===120,'matra tap');",
"ok(Math.abs(retimeBoundary(1.5,1,1.25,.5,.25)-1.375)<1e-8,'phase-preserving tempo adjustment');",
"ok(Math.abs(retimeBoundary(1.375,1,1.25,.25,.5)-(1.25+(.125/.375)*.5))<1e-8,'repeated tempo adjustment');",
"const good=JSON.parse(JSON.stringify(snapshot()));ok(validate(good),'export/import round trip');",
"for(const mutate of [o=>o.version=99,o=>o.chant='invalid',o=>o.tempo=0,o=>o.tempo=72.5,o=>o.master=101,o=>o.tonic=100,o=>o.drone='yes',o=>o.styles=['bogus'],o=>o.countin=999,o=>o.patterns[0][0][0]=3]){const bad=JSON.parse(JSON.stringify(good));mutate(bad);ok(!validate(bad),'invalid preset accepted');}",
"const copy=JSON.parse(JSON.stringify(good));apply(copy);copy.patterns[0][0][0]=9;ok(patterns[0][0][0]!==9,'preset aliasing');",
"const safe=$('refs');const n=safe.children.length;safeReference('bad','javascript:alert(1)','bad',safe);safeReference('bad','https://evil.test/\\\\x','bad',safe);ok(safe.children.length===n,'unsafe URL accepted');",
"return true;"
].join('\n');
assert(new Function('document','window','localStorage','clearInterval','cancelAnimationFrame','E','store',js+'\n'+runtime)(doc,win,ls,()=>{},()=>{},manifest,store),'runtime tests');
console.log('PASS: '+Object.keys(library).length+' editions; catalog, evidence, negative fixtures, actual player transport, rendering shim and persistence.');
console.log('LIMIT: these are deterministic structural tests, not proof of Sanskrit scholarship, recorded pitch fidelity, browser audio or a human review.');
}

if(!process.argv.includes('--fingerprints')){
 // Synthetic audio graph checks, not a real PCM render. Reuse the production functions.
 const audioSource=js.split('\n').filter(x=>/^(const MAX_VOICES|function safetyCurve|function disposeVoice|function retireVoice|function admitVoice|function trackVoice|function partial|function burst|function releaseAudio)/.test(x)).join('\n');
 const audioCheck=[
 "let voices=new Set(),fadingDrones=new Set(),ctx={currentTime:0,sampleRate:48000,createOscillator:node,createGain:node,createBufferSource:node,createBiquadFilter:node},noise={},session=node();",
 "function stopDrone(){};",
 "function node(){const p={value:0,setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){},cancelScheduledValues(){}};return {frequency:{...p},gain:{...p},Q:{value:0},connect(n){return n},disconnect(){this.disconnected=true},start(){},stop(){this.stopped=true}}}",
 "const a=(b,m)=>{if(!b)throw Error(m)};",
 "const curve=safetyCurve();a(curve.every(x=>Number.isFinite(x)&&Math.abs(x)<=.92)&&Math.abs(curve[2048])<1e-6,'output ceiling');",
 "for(let i=0;i<500;i++)partial(0,440,.1,1,session);a(voices.size===MAX_VOICES,'voice cap');",
 "const v=[...voices][0];v.source.onended();a(voices.size===MAX_VOICES-1&&v.nodes.every(n=>n.disconnected),'onended cleanup');",
 "for(let j=0;j<10000;j++){ctx.currentTime+=.2;for(let i=0;i<24;i++)partial(ctx.currentTime,440,.1,.8,session);a(voices.size<=MAX_VOICES,'long-run voice limit');}",
 "const pending=[...voices];releaseAudio();a(voices.size===0&&session===null&&pending.every(v=>v.source.stopped&&v.nodes.every(n=>n.disconnected)),'stop cleanup');",
 "return true;"
 ].join('\n');
 assert(new Function(audioSource+'\n'+audioCheck)(),'audio lifecycle checks');
 console.log('PASS: soft ceiling curve, 10,000 simulated pulses, active voice cap, end/stop cleanup; actual device audio still requires listening.');
}
