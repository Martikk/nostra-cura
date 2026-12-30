import test from 'node:test';
import assert from 'node:assert/strict';
import { createContactHandler } from '../netlify/functions/contact.mjs';
const env = { TURNSTILE_SECRET_KEY:'test-secret', RESEND_API_KEY: 'test-only', CONTACT_FROM_EMAIL: 'NCCG <website@forms.nccg.ca>' };
const tested = options => createContactHandler({
 verify: async () => Response.json({success:true,hostname:options.env.CONTACT_DRY_RUN ? 'nccg-preview.netlify.app':'nccg.ca',action:options.action || 'contact-main'}),
 ...options,
});
const request = (fields = {}, origin = 'https://nccg.ca') => new Request('https://nccg.ca/.netlify/functions/contact', {
 method: 'POST', headers: { origin, 'Content-Type': 'application/x-www-form-urlencoded' },
 body: new URLSearchParams({ 'cf-turnstile-response':'token', 'form-name': 'contact-main', name: 'Test Visitor', email: 'visitor@example.com', message: 'A website enquiry.', ...fields }),
});
test('routes each form to its fixed recipient and puts visitor in Reply-To', async () => {
 for (const [form, to] of [['contact-main','info@nccg.ca'],['contact-operations','info@nccg.ca'],['contact-liam','liam@nccg.ca'],['contact-workbooks','info@nccg.ca']]) {
  let payload;
  const handler=tested({action:form, env, send: async (url, options) => {
   assert.equal(url,'https://api.resend.com/emails'); payload=JSON.parse(options.body);
   assert.ok(options.headers['Idempotency-Key']);
   return Response.json({id:'accepted'});
  }});
  assert.equal((await handler(request({'form-name':form,to:'attacker@example.com'}))).status,200);
  assert.deepEqual(payload.to,[to]); assert.equal(payload.reply_to,'visitor@example.com');
  assert.equal(payload.from,env.CONTACT_FROM_EMAIL);
 }
});
test('rejects invalid input, header injection, unknown forms and cross-origin requests before sending', async () => {
 const handler=tested({env,send:()=>assert.fail('must not send')});
 for(const fields of [{email:'invalid'},{email:'victim@example.com\r\nBcc: x@y.ca'},{name:'A\nB'},{message:''},{message:'x'.repeat(5001)},{'form-name':'unknown'},{phone:'letters'}]) assert.equal((await handler(request(fields))).status,400);
 assert.equal((await handler(request({},'https://other.example'))).status,403);
 assert.equal((await handler(new Request('https://nccg.ca/.netlify/functions/contact'))).status,405);
});
test('honeypot does not send email',async()=>{
 const handler=tested({env,send:()=>assert.fail('must not send')});
 assert.equal((await handler(request({'bot-field':'spam'}))).status,200);
});
test('configuration and upstream failures never report a successful send',async()=>{
 assert.equal((await tested({env:{}})(request())).status,503);
 for(const send of [async()=>new Response('',{status:429}),async()=>{throw Error('timeout')},async()=>Response.json({})]) {
  assert.equal((await tested({env,send})(request())).status,502);
 }
});
test('rejects oversized payloads',async()=>{
 assert.equal((await tested({env})(request({message:'x'.repeat(25000)}))).status,413);
});
test('operations enquiries are labelled with their division', async () => {
 let payload;
 const handler=tested({action:'contact-operations',env,send:async(_,options)=>{payload=JSON.parse(options.body);return Response.json({id:'accepted'});}});
 assert.equal((await handler(request({'form-name':'contact-operations'}))).status,200);
 assert.ok(payload.subject.includes('Operations'));
 assert.ok(payload.text.includes('https://nccg.ca/operations/'));
});
test('preview dry run validates same-origin requests and never sends email', async () => {
 const handler=tested({action:'contact-operations',env:{...env,CONTACT_DRY_RUN:'true'},send:()=>assert.fail('must not send')});
 const preview=(fields={},origin='https://nccg-preview.netlify.app')=>new Request('https://nccg-preview.netlify.app/.netlify/functions/contact',{
  method:'POST',headers:{origin,'Content-Type':'application/x-www-form-urlencoded'},
  body:new URLSearchParams({'cf-turnstile-response':'token','form-name':'contact-operations',name:'Test Visitor',email:'visitor@example.com',message:'A preview enquiry.',...fields}),
 });
 assert.equal((await handler(preview())).status,200);
 assert.equal((await handler(preview({email:'invalid'}))).status,400);
 assert.equal((await handler(preview({},'https://other.example'))).status,403);
});

test('workbook enquiry is routed and labelled without accepting a client recipient', async () => {
 let payload;
 const handler=tested({action:'contact-workbooks',env,send:async(_,options)=>{payload=JSON.parse(options.body);return Response.json({id:'accepted'});}});
 assert.equal((await handler(request({'form-name':'contact-workbooks',to:'other@example.com'}))).status,200);
 assert.deepEqual(payload.to,['info@nccg.ca']);
 assert.match(payload.subject,/Workbook/);
 assert.match(payload.text,/https:\/\/nccg.ca\/workbooks\//);
});
test('all forms reject invalid verification before contacting email provider', async()=>{
 let calls=0;
 const send=()=>{calls++;return Response.json({id:'unexpected'})};
 for(const form of ['contact-main','contact-operations','contact-workbooks','contact-liam']){
  for(const check of [{success:false},{success:true,hostname:'other.example',action:form},{success:true,hostname:'nccg.ca',action:'wrong'}]){
   const handler=createContactHandler({env,send,verify:async()=>Response.json(check)});
   assert.equal((await handler(request({'form-name':form}))).status,403);
  }
 }
 for(const token of ['', 'x'.repeat(2049)]) assert.equal((await tested({env,send})(request({'cf-turnstile-response':token}))).status,403);
 for(const verify of [async()=>{throw Error('timeout')},async()=>new Response('',{status:503}),async()=>new Response('bad')])
  assert.equal((await createContactHandler({env,verify,send})(request())).status,503);
 for(const secret of ['', '1x0000000000000000000000000000000AA'])
  assert.equal((await tested({env:{...env,TURNSTILE_SECRET_KEY:secret},send})(request())).status,503);
 assert.equal(calls,0);
});
test('a preview build cannot send through a live endpoint', async()=>{
 const handler=tested({env,send:()=>assert.fail('must not send')});
 assert.equal((await handler(request({'preview-only':'true'}))).status,403);
});
