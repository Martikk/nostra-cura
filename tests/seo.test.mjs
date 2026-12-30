import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
// Preview builds (VITE_STAGING=true) are deliberately kept out of search engines.
const preview = process.env.VITE_STAGING === 'true';
const entrance = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
// The People page keeps every guarantee the former home page had.
const home = await readFile(new URL('../dist/people/index.html', import.meta.url), 'utf8');
const operations = await readFile(new URL('../dist/operations/index.html', import.meta.url), 'utf8');
const liam = await readFile(new URL('../dist/liam/index.html', import.meta.url), 'utf8');
const notFound = await readFile(new URL('../dist/404.html', import.meta.url), 'utf8');
for (const [name, html, path] of [['people',home,'/people/'],['operations',operations,'/operations/'],['liam',liam,'/liam/']]) {
  test(`${name}: crawlable HTML, unique heading and canonical`, () => {
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
    assert.ok(html.includes(`rel="canonical" href="https://nccg.ca${path}"`));
    assert.ok(html.includes(`property="og:url" content="https://nccg.ca${path}"`));
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
    assert.equal(new Set(ids).size, ids.length);
    assert.ok(html.includes('application/ld+json'));
    assert.ok(html.includes('Founder &amp; Consultant'));
  });
}
test('routes have distinct titles and descriptions before JavaScript runs', () => {
  for (const pattern of [/<title>(.*?)<\/title>/, /name="description" content="([^"]+)"/]) assert.notEqual(home.match(pattern)[1],liam.match(pattern)[1]);
  assert.ok(liam.includes('Lessons Along the Way'));
});
test('404 is excluded from indexing and sitemap has exactly the live routes', async () => {
  assert.ok(notFound.includes(preview ? 'content="noindex,nofollow"' : 'content="noindex,follow"'));
  const sitemap = await readFile(new URL('../dist/sitemap.xml', import.meta.url),'utf8');
  assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]).sort(),['https://nccg.ca/','https://nccg.ca/liam/','https://nccg.ca/operations/','https://nccg.ca/people/','https://nccg.ca/privacy/','https://nccg.ca/workbooks/']);
});
test('service calls to action do not link to missing pages', () => {
  assert.ok(home.includes('href="/people/#contact"'));
  assert.ok(!home.includes('href="/#contact"'));
  assert.ok(operations.includes('href="/operations/#contact"'));
  assert.ok(!operations.includes('href="/people/#'));
  assert.ok(!home.includes('href="/Contact-Us"'));
  assert.ok(home.includes('href="/workbooks/"'));
});
test('only protected forms are rendered, without legacy Netlify registration', async () => {
 const books = await readFile(new URL('../dist/workbooks/index.html', import.meta.url), 'utf8');
 for (const html of [home,operations,liam,books]) {
   assert.equal(html.match(/<form /g)?.length,1);
   assert.doesNotMatch(html,/<form[^>]*netlify/);
   assert.match(html,/name="bot-field"/);
   assert.match(html,/class="visitor-check"/);
 }
});

test('all carousel content is present without waiting for user interaction', () => {
  for (const title of ['Our Mission', 'What We Do', 'Teams', 'Workbooks']) assert.ok(home.includes(title));
  assert.ok(home.includes('Each workbook is organized into eight sessions'));
});

test('structured data matches each route and identifies the company', () => {
 const schema = html => JSON.parse(html.match(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/s)[1]);
 const a=schema(home)['@graph'], b=schema(liam)['@graph'];
 assert.ok(a.some(node=>node['@type']==='Organization' && node.name==='Nostra Cura Consulting Group Inc.'));
 assert.ok(a.some(node=>node['@type']==='WebPage' && node.url==='https://nccg.ca/people/'));
 assert.ok(b.some(node=>node['@type']==='ProfilePage' && node.mainEntity.name==='Liam Dillon'));
});
test('home prioritizes responsive hero images and removes section backgrounds', () => {
 assert.ok(home.includes('rel="preload" as="image"'));
 assert.ok(home.includes('fetchpriority="high"'));
 assert.ok(!home.includes('class="nc-section__background"'));
 assert.ok(home.includes('loading="lazy"'));
 assert.ok(home.includes('Read More'));
});

test('domain migration precedes local routing and preserves paths', async () => {
 const rules=(await readFile(new URL('../dist/_redirects',import.meta.url),'utf8')).split('\n').filter(line=>line.trim()&&!line.startsWith('#')).map(line=>line.split(/\s+/));
 for(const host of ['nostracura.ca','www.nostracura.ca','www.nccg.ca']) {
  const rule=rules.find(row=>row[0]===`https://${host}/*`);
  assert.deepEqual(rule,[`https://${host}/*`,'https://nccg.ca/:splat','301!']);
  assert.ok(rules.indexOf(rule)<rules.findIndex(row=>row[0]==='/liam'));
 }
 assert.ok(!rules.some(row=>row[0]==='https://nccg.ca/*'));
});

test('privacy policy is prerendered and linked from both forms and footers', async () => {
 const privacy = await readFile(new URL('../dist/privacy/index.html', import.meta.url), 'utf8');
 assert.ok(privacy.includes('<h1>Privacy Policy</h1>'));
 assert.ok(privacy.includes('rel="canonical" href="https://nccg.ca/privacy/"'));
 assert.ok(privacy.includes(preview ? 'name="robots" content="noindex,nofollow' : 'name="robots" content="index,follow'));
 for (const term of ['Netlify','Resend','Microsoft 365','Workbooks','outside Canada','info@nccg.ca']) assert.ok(privacy.includes(term),term);
 for (const html of [home,liam]) assert.ok((html.match(/href="\/privacy\/["?]/g)||[]).length >= 2);
});

test('entrance offers two ordinary links and nothing else to read', () => {
 assert.equal((entrance.match(/<h1[ >]/g) || []).length, 1);
 assert.ok(entrance.includes('rel="canonical" href="https://nccg.ca/"'));
 for (const [href, label] of [['/people/','People'],['/operations/','Operations']]) {
  assert.match(entrance, new RegExp(`<a class="entrance__panel" href="${href}"[^>]*>[\\s\\S]*?${label}`));
 }
 assert.ok(!entrance.includes('class="nav"'), 'the entrance has no section navigation');
 assert.ok(!entrance.includes('nc-section'), 'the entrance does not load either division page');
});

test('legacy People anchors resolve to /people/ before the entrance renders', async () => {
 const script = entrance.match(/<script data-legacy-anchors>([\s\S]*?)<\/script>/)[1];
 assert.ok(entrance.indexOf('data-legacy-anchors') < entrance.indexOf('<div id="root">'));
 const visit = (pathname, hash, search = '') => {
  let target = null;
  new Function('location', script)({ pathname, hash, search, replace: url => { target = url; } });
  return target;
 };
 assert.equal(visit('/', '#contact'), '/people/#contact');
 assert.equal(visit('/', '#stories', '?utm_source=mail'), '/people/?utm_source=mail#stories');
 assert.equal(visit('/', ''), null);
 assert.equal(visit('/', '#work'), null);
 assert.equal(visit('/operations/', '#contact'), null);
});

test('Rev1 uses the same structure and shared biography for both streams', async () => {
 for(const [html,section,slogan] of [[home,'stories','Live Better.'],[operations,'work','Perform Better.']]){
   const order = [...html.matchAll(/<section[^>]* id="([^"]+)"/g)].map(m=>m[1]);
   assert.deepEqual(order,['home','about','services','team',section,'contact']);
   const about=html.slice(html.indexOf('id="about"'),html.indexOf('id="services"'));
   assert.ok(about.includes('Slow Down. See Clearly. '+slogan));
   assert.equal(html.match(/role="tabpanel"/g).length,6);
   assert.equal(html.match(/role="tablist"/g).length,2);
   assert.equal(html.match(/aria-selected="true"/g).length,2);
   for (const id of ['about', 'services']) {
     assert.match(html,new RegExp('id="'+id+'-tab-0"[^>]*aria-selected="true"'));
     assert.match(html,new RegExp('id="'+id+'-panel-0"[^>]*aria-hidden="false"'));
   }
   assert.ok(!html.includes('nc-section__background'));
 }
 for(const html of [home,operations,liam]) assert.match(html,/<form[^>]*class="contactcard__form"[\s\S]*?name="company"/);
 assert.ok(operations.includes('href="/liam/?from=operations"'));
 assert.ok(operations.includes('Helping construction businesses manage workloads, improve operations and enhance performance.'));
 assert.ok(home.includes('Helping individuals and teams navigate decisions, responsibilities and pressure with confidence.'));
 for(const text of ['Project Management Support','Estimating Support','Operations Support','From quantity takeoffs']) assert.ok(operations.includes(text));
 const rules=await readFile(new URL('../dist/_redirects',import.meta.url),'utf8');
 assert.ok(rules.includes('/operations/liam /liam/?from=operations 301!'));
});

test('permission notices replace story and project cards and link to the matching contact form', () => {
 for (const [html, id, stream, message] of [
   [home, 'stories', 'people', 'We share the experiences of individuals and teams we work with, with their permission. Contact us to learn more about how we can support you.'],
   [operations, 'work', 'operations', 'We share examples of our work with businesses, with their permission. Contact us to discuss how we can support your business.']
 ]) {
   const section = html.split('id="'+id+'"')[1].split('</section>')[0];
   assert.ok(section.includes(message));
   assert.ok(section.includes('href="/'+stream+'/#contact"'));
   assert.ok(!section.includes('nc-carousel'));
 }
});
test('Operations retains two paragraphs for each of the six selections', () => {
 const panels = [...operations.matchAll(/<div [^>]*role="tabpanel"[^>]*>(.*?)<\/div>/gs)];
 assert.equal(panels.length,6);
 for (const panel of panels) assert.equal(panel[1].match(/<p>/g).length,2);
});

test('every page offers both divisions and names the current one', () => {
 for (const [html, current] of [[home,'/people/'],[operations,'/operations/'],[liam,'/people/']]) {
  for (const href of ['/people/','/operations/']) assert.ok(html.includes(`href="${href}"`), href);
  assert.match(html, new RegExp(`<a[^>]*class="switcher__item is-current"[^>]*href="${current}"`));
 }
});

test('routing rules serve each prerendered division route', async () => {
 const rules = await readFile(new URL('../dist/_redirects', import.meta.url), 'utf8');
 for (const path of ['/people','/operations','/liam','/privacy','/workbooks']) assert.ok(rules.includes(`${path} ${path}/index.html 200`), path);
});

test('production builds stay indexable; preview builds opt out', async () => {
 const robots = await readFile(new URL('../dist/robots.txt', import.meta.url), 'utf8');
 if (preview) {
  assert.ok(robots.includes('Disallow: /'));
  for (const html of [entrance, home, operations]) assert.ok(html.includes('name="robots" content="noindex,nofollow"'));
 } else {
  assert.ok(!robots.includes('Disallow: /'));
  for (const html of [entrance, home, operations]) assert.ok(html.includes('name="robots" content="index,follow'));
 }
});

test('Rev2 separates recruitment from profiles and keeps full service headings', () => {
 for (const html of [home,operations]) {
   const team = html.split('id="team"')[1].split('</section>')[0];
   assert.ok(team.includes('Join Our Team'));
   assert.ok(team.includes('aria-controls="team-stage"'));
   assert.ok(!/nc-dots|nc-arrow|team-paging/.test(team));
   assert.ok(team.includes('Read More'));
   assert.ok(html.includes('Explore Services'));
 }
 for(const [i,label] of ['Projects','Estimating','Operations'].entries()) {
   assert.match(operations, new RegExp('id="services-tab-'+i+'"[^>]*>'+label+'</button>'));
 }
 for(const heading of ['Project Management Support','Estimating Support','Operations Support']) {
   assert.ok(operations.includes('<h3>'+heading+'</h3>'));
 }
});

test('workbook guide is a shared People page with three covers and its enquiry form', async () => {
 const html = await readFile(new URL('../dist/workbooks/index.html', import.meta.url), 'utf8');
 assert.equal((html.match(/<h1[ >]/g)||[]).length,1);
 assert.ok(html.includes('rel="canonical" href="https://nccg.ca/workbooks/"'));
 assert.ok(html.includes('The NCCG Workbooks'));
 assert.equal((html.match(/class="workbook-cover"/g)||[]).length,3);
 for(const term of ['The Purpose Plan: For You','Phase 1 – Observation','Phase 2 — Decisions','Better decisions begin with a better understanding.','Tell us a little about your workbook enquiry...','contact-workbooks','info@nccg.ca','href="/privacy/"']) assert.ok(html.includes(term),term);
 assert.ok(home.includes('View Workbooks'));
 assert.ok(home.includes('href="/workbooks/"'));
 assert.ok(!operations.includes('View Workbooks'));
 assert.ok(!html.includes('name="topic"'));
});

test('Rev5 removes duplicate introductions and shares the enquiry template', async () => {
 const books = await readFile(new URL('../dist/workbooks/index.html', import.meta.url),'utf8');
 assert.doesNotMatch(books,/Understanding where we are\.|>Our Workbooks</);
 assert.doesNotMatch(liam,/class="eyebrow">Liam Dillon|I value every conversation/);
 for(const html of [home,operations,books,liam]){
  assert.doesNotMatch(html,/switcher__check|switcher__title|Thank you for reaching out\.|Message Received/);
  assert.match(html,/<button type="submit"[^>]*>Send Message<\/button>/);
  assert.match(html,/Name\*/);
  assert.match(html,/Email Address\*/);
 }
});

test('Rev6 preserves the original notebook proportions and new Phase 1 copy',async()=>{
 const html=await readFile(new URL('../dist/workbooks/index.html',import.meta.url),'utf8');
 assert.match(html,/notebook.webp[^>]+width="1100" height="576"/);
 for (const sentence of ['Understanding your people and organization.', 'Phase 1 is designed for business owners, managers and leaders looking to better understand their organizations.', 'Through eight structured sessions, the workbook explores leadership practices, workplace conditions, relationships and responsibilities.', 'The emphasis is on developing a clear understanding before making decisions or introducing changes.']) assert.ok(html.includes(sentence));
 assert.ok(!html.includes('Through eight structured sessions, the workbook encourages reflection on leadership practices'));
});

test('entrance preloads a single responsive People photo and one Operations photo', () => {
 const hints = entrance.split('</head>')[0].match(/<link rel="preload" as="image"[^>]+>/gi) || [];
 const people = hints.filter(tag => tag.includes('hero_2'));
 assert.equal(people.length, 1);
 assert.match(people[0], /imagesrcset=/i);
 assert.match(people[0], /imagesizes=/i);
 assert.equal(hints.filter(tag => tag.includes('landing.webp')).length, 1);
});

test('workbook schema points to the three visible sections',async()=>{
 const html=await readFile(new URL('../dist/workbooks/index.html',import.meta.url),'utf8');
 const list=JSON.parse(html.match(/data-nccg-schema>(.*?)<\/script>/s)[1])['@graph'].at(-1).mainEntity;
 assert.equal(list.itemListElement.length,3);
 for(const {item} of list.itemListElement) assert.ok(html.includes('<h2 id="'+new URL(item.url).hash.slice(1)+'">'));
});
