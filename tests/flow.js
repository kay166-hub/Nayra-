const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--enable-webgl']});
for(const [n,w,h] of [['390',390,844],['1440',1440,900]]){
  const p=await b.newPage({viewport:{width:w,height:h}});await require('./route')(p);
  const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await p.goto(process.env.NAYRA_URL||('file://'+process.cwd()+'/index.html'));await p.waitForTimeout(1500);
  await p.evaluate(()=>document.querySelectorAll('.rv').forEach(e=>e.classList.add('in')));
  const ok=(c,m)=>console.log(n,c?'PASS':'FAIL',m);
  // filtre
  await p.click('button:has-text("Lèvres")');await p.waitForTimeout(300);
  ok(await p.locator('#gamme article').count()===1,'filtre Lèvres = 1 carte');
  await p.click('button:has-text("Tous")');
  // modale
  await p.click('#gamme button[aria-label="Voir Sérum Aura"]');await p.waitForTimeout(500);
  ok(await p.locator('[role=dialog]').isVisible(),'modale produit ouverte');
  await p.click('[role=tab]:has-text("Utilisation")');await p.waitForTimeout(200);
  await p.click('button[role=radio]:has-text("50 ml")');
  ok(await p.locator('[role=dialog]').innerText().then(t=>t.includes('429')),'variante 50 ml = 429 MAD');
  await p.screenshot({path:`shots/modal-${n}.png`});
  await p.keyboard.press('Escape');await p.waitForTimeout(300);
  ok(await p.locator('[role=dialog]').count()===0,'Échap ferme la modale');
  // quiz
  await p.click('#diagnostic button:has-text("Sèche")');await p.click('#diagnostic button:has-text("Illuminer")');await p.click('#diagnostic button:has-text("Matin et soir")');await p.waitForTimeout(400);
  ok(await p.locator('#diagnostic').innerText().then(t=>t.includes('Sérum Aura')&&t.includes('807')),'quiz recommande le Sérum Aura + coffret');
  await p.locator('#diagnostic').screenshot({path:`shots/quiz-${n}.png`});
  await p.click('#diagnostic button:has-text("Ajouter, 289")');await p.waitForTimeout(300);
  ok((await p.locator('header button[aria-label^="Ouvrir le panier"]').innerText()).includes('1'),'panier = 1 après ajout via quiz');
  // coffret
  await p.click('#gamme button:has-text("Ajouter le coffret")');
  // panier
  await p.click('header button[aria-label^="Ouvrir le panier"]');await p.waitForTimeout(700);
  ok(await p.locator('aside[aria-label=Panier]').innerText().then(t=>t.includes('938')),'total 289+649 = 938 MAD');
  await p.click('aside button:has-text("Commander")');await p.waitForTimeout(300);
  const er=await p.locator('aside').innerText();ok(er.includes('numéro marocain valide')&&er.includes('votre ville'),'erreurs de formulaire explicites');
  await p.screenshot({path:`shots/cart-errors-${n}.png`});
  await p.fill('#f-name','Salma Benali');await p.fill('#f-phone','06 12 34 56 78');await p.fill('#f-city','Casablanca');
  await p.click('aside button:has-text("Commander")');await p.waitForTimeout(400);
  ok(await p.locator('aside').innerText().then(t=>t.includes('Merci Salma')),'confirmation de commande');
  await p.screenshot({path:`shots/cart-done-${n}.png`});
  ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'pas de défilement horizontal');
  console.log(n,'erreurs console:',errs);
}
await b.close()})();
