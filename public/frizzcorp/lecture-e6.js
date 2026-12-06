(()=>{
function fold(label, nodes){
 const box=document.createElement('details'), title=document.createElement('summary');
 box.className='fc-more';title.textContent=label;box.append(title);
 nodes[0].before(box);box.append(...nodes);return box;
}
const gpo=[
 'Sur AD1, crée l’OU TEST-GPO et place dedans le compte utilisateur de test.',
 'Dans gpmc.msc, fais un clic droit sur TEST-GPO, crée une GPO liée puis ouvre Modifier.',
 'Sous Configuration utilisateur → Stratégies → Modèles d’administration → Panneau de configuration, active l’interdiction d’accès au Panneau de configuration et aux Paramètres.',
 'Dans GPMC → TEST-GPO → Objets de stratégie de groupe liés, vérifie que le lien est activé.',
 'Connecte-toi au PC avec le compte de test, actualise la stratégie et essaie d’ouvrir les Paramètres.'
];
function simplify(){
 const article=document.querySelector('article.tutorial-body');
 if(!article||article.dataset.linear)return;
 article.dataset.linear='1';
 const layout=article.parentElement;layout.classList.add('fc-linear');
 article.querySelectorAll('.step-tick').forEach(el=>el.remove());
 article.querySelectorAll('.step').forEach((step,i)=>{
   const p=step.querySelector('p');if(!p)return;
   const custom=location.hash==='#tutorial/gpo-premiere'&&gpo[i];
   if(!custom && p.textContent.trim().length<195)return;
   const extra=fold('Détails de l’étape',[p]);
   const line=document.createElement('p');line.className='fc-action';
   if(custom)line.textContent=custom;
   else{
     const chunks=p.textContent.trim().match(/^(.{12,185}?[.!?])\s+(?=[A-ZÀ-Ü«])/u);
     if(chunks){line.textContent=chunks[1];}
     else{const route=[...p.querySelectorAll('b,strong,code')].find(e=>e.textContent.includes('→')&&e.textContent.length<180);if(route)line.append(route.cloneNode(true));}
   }
   if(line.textContent)extra.before(line);
   const commands=step.querySelector('pre');if(commands){const block=Array.from(step.children).find(e=>e.contains(commands));if(block&&block!==extra)block.after(extra)}
 });
 for(const s of article.querySelectorAll(':scope > section')){const h=s.querySelector('h2');if(h){const label=h.textContent.trim();const box=fold(label,[s]);h.hidden=true;box.classList.add('fc-context')}}
 const back=[...article.children].find(e=>e.tagName==='H2'&&/arrière/.test(e.textContent));if(back&&back.nextElementSibling){const p=back.nextElementSibling;fold(back.textContent,[p]);back.remove()}
 const side=layout.querySelector('.article-side');if(side){const progress=side.querySelector('.progress-bar')?.parentNode;if(progress)for(const e of [...progress.children])if(e.tagName!=='BUTTON')e.remove();fold('Favoris, notes et documentation',[side])}
}
function atelier(){for(const body of document.querySelectorAll('details[data-cat] .body')){if(body.dataset.linear)continue;body.dataset.linear='1';for(const h of [...body.querySelectorAll(':scope > h2')]){if(!/Avant de commencer|Si le test échoue/.test(h.textContent))continue;const p=h.nextElementSibling;if(p){fold(h.textContent,[p]);h.remove()}}}}
simplify();atelier();new MutationObserver(simplify).observe(document.querySelector('main')?.parentNode||document.body,{childList:true,subtree:true})
})();
