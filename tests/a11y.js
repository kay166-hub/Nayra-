const {chromium}=require('playwright');const route=require('./route');
(async()=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--enable-webgl']});
const p=await b.newPage({viewport:{width:1440,height:900}});await route(p);await p.goto(process.env.NAYRA_URL||('file://'+process.cwd()+'/index.html'));await p.waitForTimeout(1800);
const ok=(c,m)=>console.log(c?'PASS':'FAIL',m);
ok(await p.evaluate(()=>document.querySelector('aside').hasAttribute('inert')),'panier fermé : inert');
await p.keyboard.press('Tab');ok(await p.evaluate(()=>document.activeElement.classList.contains('skip')),'lien d’évitement en premier focus');
await p.click('#gamme button[aria-label="Voir Sérum Aura"]');await p.waitForTimeout(700);
const seq=[];for(let i=0;i<30;i++){await p.keyboard.press('Tab');seq.push(await p.evaluate(()=>!!document.activeElement.closest('[role=dialog]')))}
ok(seq.every(Boolean),'Tab reste dans la fenêtre produit');
await p.keyboard.press('Escape');await p.waitForTimeout(300);
ok(await p.evaluate(()=>!!document.activeElement.closest('#gamme')),'focus rendu à la carte après fermeture');
await p.click('header button[aria-label^="Ouvrir le panier"]');await p.waitForTimeout(600);
ok(await p.evaluate(()=>!document.querySelector('aside').hasAttribute('inert')),'panier ouvert : plus inert');
await b.close()})();
