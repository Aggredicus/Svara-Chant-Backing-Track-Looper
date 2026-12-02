'use strict';
// Dependency-free static security policy and consistency gate.
const fs=require('node:fs'), path=require('node:path'), crypto=require('node:crypto');
const file=path.join(__dirname,'..','index.html');
let html=fs.readFileSync(file,'utf8').replace(/\r\n?/g,'\n');
const assert=(b,m)=>{if(!b)throw Error(m)};
const blocks=[...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)];
assert(blocks.length===2,'Expected exactly one JSON catalog and one application script');
assert(blocks[0][1]===' id="chantData" type="application/json"'&&blocks[1][1]==='','Unexpected script attributes or order');
const [data,js]=blocks.map(b=>b[2]);
const hash=s=>"'sha256-"+crypto.createHash('sha256').update(s,'utf8').digest('base64')+"'";
const policy="default-src 'none'; script-src "+hash(js)+" "+hash(data)+"; style-src 'unsafe-inline'; img-src 'none'; connect-src 'none'; media-src 'none'; font-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-src 'none'; worker-src 'none'";
const meta=/<meta http-equiv="Content-Security-Policy" content="([^"]*)">/g;
const found=[...html.matchAll(meta)];
assert(found.length===1&&found[0].index<blocks[0].index,'Missing, duplicate or late CSP meta');
const markup=html.replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi,'');
assert(!/<(?:iframe|object|embed|base|form|link|audio|video|img)\b/i.test(markup),'Unexpected external or active element');
assert(!/\s(?:on[a-z]+|src|srcset|href|action|poster)\s*=/i.test(markup),'Unexpected inline handler or resource attribute');
assert(!/\b(?:innerHTML|outerHTML|insertAdjacentHTML|eval|Function|fetch|XMLHttpRequest|WebSocket|EventSource|sendBeacon|getUserMedia|RTCPeerConnection|serviceWorker)\b|document\s*\.\s*write\b/.test(js),'New dynamic HTML, code execution, device or network API; requires security review');
assert(!/<style[^>]*>[\s\S]*?(?:@import\b|url\s*\()/i.test(markup),'Unexpected external CSS resource');
assert(/<meta name="referrer" content="no-referrer">/.test(markup),'Missing no-referrer policy');
for(const [key,c] of Object.entries(JSON.parse(data)))for(const ref of c.refs){
 const u=new URL(ref[1]);
 assert(u.protocol==='https:'&&!u.username&&!u.password,key+': unsafe source URL');
}
if(process.argv.includes('--write')){
 html=html.replace(meta,'<meta http-equiv="Content-Security-Policy" content="'+policy+'">');
 fs.writeFileSync(file,html,'utf8');
 console.log('Updated exact CSP hashes; run both quality gates before commit.');
}else{
 assert(found[0][1]===policy,'CSP differs from locked policy or content hashes. Review changes, then run node scripts/check-security.cjs --write');
 console.log('PASS: strict resource policy, SHA-256 script/catalog hashes, HTTPS references and static unsafe-sink checks.');
}
