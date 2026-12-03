const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1300,height:800}});const errs=[],al=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>{al.push(d.message().slice(0,120));d.accept()});await pg.addInitScript("try{localStorage.setItem('mxabout','0')}catch(e){}");
await pg.addInitScript(`window.__w=[];window.__kv={};const inp={id:'i1',name:'MX61',onmidimessage:null,state:'connected'};
function mk(n){const C=MXCore;const V={hdr:[0x0a,n],blocks:{}};C.VOICE_BLOCKS.forEach(([a,b2,c,s])=>V.blocks[C.vkey(a,b2)]=new Uint8Array(s).fill(n+1&127));C.setVoiceName(V,'KbdVoice'+(n+1));return V}
const out={id:'o1',name:'MX61',state:'connected',send(a){a=Array.from(a);const C=MXCore;window.__va=window.__va||new C.VoiceAssembler();
 if(a[0]===0xf0&&(a[2]&0xf0)===0x20&&a[5]===0x0e&&a[6]===0x0a){const n=a[7];const V=window.__kv[n]||mk(n);C.buildVoice(0,V,[0x0e,0x0a,n]).forEach((x,i)=>setTimeout(()=>inp.onmidimessage({data:Array.from(x)}),2+i));return}
 if(a[0]===0xf0&&(a[2]&0xf0)===0x00){window.__w.push(a.slice(5,8).join(','));window.__va=window.__va||new C.VoiceAssembler();const r=window.__va.feed(new Uint8Array(a));if(r){window.__kv[r.hdr[1]]=r}}}};
navigator.requestMIDIAccess=async()=>({inputs:new Map([['i1',inp]]),outputs:new Map([['o1',out]]),onstatechange:null});`);
await pg.goto('file://'+require('path').resolve(__dirname,'..','them-x-performance-editor.html'));await pg.click('#conn');await pg.waitForTimeout(300);
await pg.evaluate(()=>go({type:'uv'}));await pg.waitForTimeout(200);
await pg.goto('file://'+require('path').resolve(__dirname,'..','them-x-performance-editor.html'));await pg.click('#conn');await pg.waitForTimeout(300);
await pg.evaluate(()=>{localStorage.removeItem('mxuser')});
await pg.click('#rall');await pg.waitForTimeout(200);
console.log('dialog options',await pg.locator('dialog[open] label').allInnerTexts().then(a=>a.map(x=>x.split('\n')[0])));
await pg.uncheck('dialog[open] label:has-text("Performances") input');
await pg.uncheck('dialog[open] label:has-text("User voices") input');
console.log('read disabled when none ticked',await pg.locator('dialog[open] button.pri').isDisabled());
await pg.check('dialog[open] label:has-text("User voices") input');
await pg.click('dialog[open] button.pri');
await pg.waitForFunction(()=>Object.keys(userVoices()).length>=128,null,{timeout:120000});
console.log('user voices read',await pg.evaluate(()=>Object.keys(userVoices()).length),'perfs from keyboard',await pg.evaluate(()=>lib.filter(l=>l.src==='dev').length),'dialogs open',await pg.locator('dialog[open]').count());
console.log(errs);await b.close()})();
