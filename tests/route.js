const fs=require('fs');const E='/tmp/claude-0/-home-user/4b0bd5c3-0002-5a81-8cfb-5a547c2d7fe4/scratchpad/env/';
module.exports=async function(page){
  await page.route('**/cdnjs.cloudflare.com/**/react.production.min.js',r=>r.fulfill({contentType:'application/javascript',body:fs.readFileSync(E+'node_modules/react/umd/react.production.min.js')}));
  await page.route('**/cdnjs.cloudflare.com/**/react-dom.production.min.js',r=>r.fulfill({contentType:'application/javascript',body:fs.readFileSync(E+'node_modules/react-dom/umd/react-dom.production.min.js')}));
  await page.route('**/cdnjs.cloudflare.com/**/three.min.js',r=>r.fulfill({contentType:'application/javascript',body:fs.readFileSync(E+'node_modules/three/build/three.min.js')}));
  const css=JSON.stringify(fs.readFileSync(E+'tw.css','utf8'));
  await page.route('**/cdn.tailwindcss.com/**',r=>r.fulfill({contentType:'application/javascript',body:`window.tailwind={};var s=document.createElement('style');s.textContent=${css};document.head.appendChild(s);`}));
};
