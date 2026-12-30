import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const file=path=>readFile(new URL('../dist/'+path,import.meta.url));
const text=async path=>(await file(path)).toString();
test('all sitemap URLs are complete, self-canonical and share the current identity',async()=>{
 const urls=[...(await text('sitemap.xml')).matchAll(/<loc>(.*?)<\/loc>/g)].map(x=>new URL(x[1]));
 const titles=new Set(),descriptions=new Set();
 for(const url of urls){
  const html=await text(url.pathname.slice(1)+'index.html');
  assert.equal((html.match(/<h1[ >]/g)||[]).length,1,url.href);
  assert.equal((html.match(/rel="canonical"/g)||[]).length,1);
  assert.ok(html.includes('rel="canonical" href="'+url.href+'"'));
  assert.ok(html.includes('property="og:url" content="'+url.href+'"'));
  assert.doesNotMatch(html,/Favicon_kquc2i|Logo_32x32|nccg-logo\.webp/);
  assert.ok(html.includes('name="robots" content="'+(process.env.VITE_STAGING==='true'?'noindex,nofollow':'index,follow')));
  const title=html.match(/<title>(.*?)<\/title>/)[1],desc=html.match(/name="description" content="([^"]+)"/)[1];
  titles.add(title);descriptions.add(desc);
  for(const key of ['og','twitter']){
   assert.ok(html.includes(key+':title" content="'+title+'"'));
   assert.ok(html.includes(key+':description" content="'+desc+'"'));
   assert.match(html,new RegExp(key+':image" content="https://[^"]+/images/nccg-social.png"'));
  }
  const graph=JSON.parse(html.match(/data-nccg-schema>(.*?)<\/script>/s)[1])['@graph'];
  assert.equal(graph[0].logo,'https://nccg.ca/icons/nccg-gold-512.png');
  assert.equal(graph.at(-1).url,url.href);
  for(const m of html.matchAll(/<link rel="(?:apple-touch-icon|icon)"[^>]*href="\/([^"]+)"/g))assert.ok((await file(m[1])).length>60);
 }
 assert.equal(titles.size,urls.length);assert.equal(descriptions.size,urls.length);
 assert.doesNotMatch(await text('404.html'),/rel="canonical"|data-nccg-schema/);
});
test('two manifests, shortcut icons and social card have matching formats and dimensions',async()=>{
 const m=JSON.parse(await text('manifest.webmanifest'));
 assert.deepEqual(m,JSON.parse(await text('manifest.json')));
 for(const icon of [...m.icons,{src:'/images/nccg-social.png',sizes:'1200x630'},{src:'/apple-touch-icon.png',sizes:'180x180'}]){
 const data=await file(icon.src.slice(1));assert.equal(data.readUInt32BE(16)+'x'+data.readUInt32BE(20),icon.sizes);
 }
 assert.equal((await file('favicon.ico')).readUInt16LE(4),4);
});
