import {readFileSync,writeFileSync} from 'node:fs';
import {Portfolio} from '../src/view.js';
import {profile} from '../src/data.js';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const voids=new Set(['img','br','hr','input','meta','link']);
const h=(tag,props,...children)=>{const attrs=Object.entries(props||{}).filter(([k,v])=>k!=='key'&&v!=null&&v!==false).map(([k,v])=>' '+(k==='className'?'class':k)+'="'+esc(v)+'"').join('');return '<'+tag+attrs+'>'+(!voids.has(tag)?children.map(c=>typeof c==='object'&&c?.html?c.html:esc(c)).join('')+'</'+tag+'>':'');};
// Use a wrapper so markup passed as children stays markup, while user strings are escaped.
const wrap=(tag,props,...children)=>({html:h(tag,props,...children)});
const css=readFileSync(new URL('../src/styles.css',import.meta.url),'utf8');
const js=readFileSync(new URL('../src/interactions.js',import.meta.url),'utf8').replace('export function','function');
// Embed the bundled portrait in the standalone HTML so it opens without companion assets.
let markup=Portfolio(wrap).html;
if (profile.photo === './images/profile.webp') {
  const portrait=readFileSync(new URL('../public/images/profile.webp',import.meta.url)).toString('base64');
  markup=markup.replace('src="./images/profile.webp"','src="data:image/webp;base64,'+portrait+'"');
}
markup=markup.replace(/src="(\.\/images\/skills\/[^"]+)"/g,(_,path)=>'src="data:image/svg+xml;base64,'+readFileSync(new URL('../public/'+path.slice(2),import.meta.url)).toString('base64')+'"');
const html='<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="Karthick P — Software Engineer portfolio"><title>Karthick P — Software Engineer</title><style>'+css+'</style></head><body>'+markup+'<script>'+js+'\ninitInteractions();</script></body></html>';
writeFileSync(new URL('../portfolio-preview.html',import.meta.url),html);
