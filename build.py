head=open('src/head.html').read();app=open('src/app.js').read()
M=open('assets/mark.d').read();W=open('assets/word.d').read()
defs=f'''<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><path id="p-mark" d="{M}"/><path id="p-word" d="{W}"/>
<symbol id="lg-mark" viewBox="497 4 798 937"><use href="#p-mark" fill="currentColor"/></symbol>
<symbol id="lg-word" viewBox="4 62 1755 380"><use href="#p-word" fill="currentColor"/></symbol>
<symbol id="lg-full" viewBox="0 4 1763 1439"><use href="#p-mark" fill="currentColor"/><use href="#p-word" y="1001" fill="currentColor"/></symbol></defs></svg>'''
t3=open('src/three3d.js').read();app=app.replace('/*__3D__*/',t3)
html=head+defs+'<div id="root"></div>\n<script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>\n<script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>\n<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>\n<script>\n'+app+'\n</script>\n'
open('index.html','w').write(html);print(len(html))
