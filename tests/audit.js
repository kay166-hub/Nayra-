const {chromium}=require('playwright');
function js(){
  const out={small:[],tap:[],contrast:[],h:[],imgs:[]};
  const lum=c=>{const [r,g,b]=c.map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*r+.7152*g+.0722*b};
  const parse=s=>{const m=s.match(/rgba?\(([^)]+)\)/);if(!m)return null;const p=m[1].split(/[ ,\/]+/).filter(Boolean).map(Number);return {c:p.slice(0,3),a:p[3]===undefined?1:p[3]}};
  const bgOf=el=>{let e=el;while(e){const cs=getComputedStyle(e);const bi=cs.backgroundImage;const p=parse(cs.backgroundColor);if(bi&&bi!=='none'&&e!==document.body)return null;if(p&&p.a>.9)return p.c;e=e.parentElement}return [247,242,231]};
  const vis=el=>{const r=el.getBoundingClientRect();const cs=getComputedStyle(el);return r.width>0&&r.height>0&&cs.visibility!=='hidden'&&cs.opacity!=='0'};
  document.querySelectorAll('body *').forEach(el=>{
    if(el.closest('svg')||el.closest('aside[aria-hidden="true"]'))return;
    if(!vis(el))return;
    const own=[...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim().length>1);
    const cs=getComputedStyle(el);
    if(own){
      const fs=parseFloat(cs.fontSize);if(fs<14)out.small.push([el.textContent.trim().slice(0,30),fs]);
      const fg=parse(cs.color),bg=bgOf(el);
      if(fg&&bg){const a=fg.a;const L1=lum(fg.c),L2=lum(bg);const eff=a<1?null:((Math.max(L1,L2)+.05)/(Math.min(L1,L2)+.05));
        const large=fs>=24||(fs>=18.66&&parseInt(cs.fontWeight)>=700);
        if(eff!==null&&eff<(large?3:4.5))out.contrast.push([el.textContent.trim().slice(0,30),eff.toFixed(2),fs])}
    }
    if(['A','BUTTON','INPUT','SUMMARY'].includes(el.tagName)){const r=el.getBoundingClientRect();if(r.height<44-.5||r.width<44-.5)out.tap.push([(el.textContent||el.id||'').trim().slice(0,24),Math.round(r.width),Math.round(r.height)])}
  });
  out.h=[...document.querySelectorAll('h1,h2,h3')].map(h=>h.tagName);
  out.imgs=[...document.querySelectorAll('svg[role=img]')].filter(s=>!s.getAttribute('aria-label')).length;
  return out;
}
(async()=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--enable-webgl']});
for(const [n,w,h] of [['390',390,844],['1440',1440,900]]){
  const p=await b.newPage({viewport:{width:w,height:h}});await require('./route')(p);
  await p.goto(process.env.NAYRA_URL||('file://'+process.cwd()+'/index.html'));await p.waitForTimeout(2000);
  await p.evaluate(()=>document.querySelectorAll('.rv').forEach(e=>e.classList.add('in')));
  const o=await p.evaluate(js);
  console.log('==',n,'small',JSON.stringify(o.small.slice(0,8)),'\n tap',JSON.stringify(o.tap.slice(0,12)),'\n contrast',JSON.stringify(o.contrast.slice(0,12)),'\n headings',o.h.join(''),'unlabeled svg',o.imgs);
}
await b.close()})();
