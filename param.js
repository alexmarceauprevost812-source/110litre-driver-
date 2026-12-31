/* ---------- Les paramètres du jeu ----------
   Le son, la caméra qui brasse, les vitesses, pis toutes les touches : tu pèses su' l'action, tu pèses su' la touche que tu veux.
   save.tch[action] : {c: la touche, n: son nom}. On traduit ta touche dans la vraie avant que l'jeu la voie. */
window.PARAM=(()=>{
const A=[['Conduire',[['KeyW','Gaz'],['Space','Frein'],['KeyA','Tourner à gauche'],['KeyD','Tourner à droite'],['KeyS','Clutch'],['KeyU','Cruise']]],
 ['Les vitesses',[['KeyE','Monter une vitesse'],['KeyQ','Baisser une vitesse'],['KeyR','Monter (vite : demi, tenir : saute une)'],['KeyF','La clanche, haute ou basse'],['KeyV','Demi-vitesse'],['KeyT','Auxiliaire, monter'],['KeyG','Auxiliaire, baisser']]],
 ['Le moteur pis les freins',[['KeyX','Jacob'],['KeyZ','Frein à aimants'],['KeyO','Le gros fan, ON ou OFF'],['KeyK','La chaleur']]],
 ['Le reste',[['KeyY','Parler au CB'],['KeyN','Première réponse au CB'],['KeyM','Deuxième réponse au CB'],['KeyH','Criard'],['KeyC','Changer de vue'],['KeyB','Béquilles'],['Enter','L\'ouvrage en cours']]]],
 TOUT=A.flatMap(x=>x[1]),NOMS={Space:'Espace',Enter:'Entrée',ShiftLeft:'Shift gauche',ShiftRight:'Shift droit',ControlLeft:'Ctrl gauche',ControlRight:'Ctrl droit',AltLeft:'Alt gauche',AltRight:'Alt droit',Tab:'Tab',Backspace:'Effacer',CapsLock:'Verr. maj',Insert:'Insert',Delete:'Suppr',Home:'Début',End:'Fin',PageUp:'Page haut',PageDown:'Page bas'};
const T1=()=>save.tch||(save.tch={}),de=a=>(T1()[a]||{}).c||a,nomDe=(c,k)=>NOMS[c]||(/^Key/.test(c)?(k&&k.length===1?k.toUpperCase():c.slice(3)):/^Digit/.test(c)?c.slice(5):/^Numpad/.test(c)?'Pavé '+c.slice(6).replace('Add','+').replace('Subtract','−').replace('Multiply','×').replace('Divide','/').replace('Decimal','.').replace('Enter','Entrée'):k&&k.length===1?k:c),nom=a=>{const t=T1()[a];return t?t.n:nomDe(a)};
let att=null,note='',ret='pick';const faux=new WeakSet(),tenu={};
/* La touche pesée : quelle action ? Rien = laisse passer telle quelle, '' = plus rien là-dessus */
function vraie(c){for(const[a]of TOUT)if(de(a)===c)return a;return TOUT.some(([a])=>a===c)?'':null}
const texte=e=>/^(INPUT|TEXTAREA|SELECT)$/.test(e.target&&e.target.tagName||'');
function passe(e){if(faux.has(e))return;
 if(att&&e.type==='keydown'){e.preventDefault();e.stopImmediatePropagation();prend(e.code,e.key);return}
 if(!e.code||texte(e)||e.type==='keydown'&&mode!=='play')return;if(e.type==='keydown'&&(e.ctrlKey||e.metaKey||e.altKey)&&!/^(Control|Alt|Meta)/.test(e.code))return;
 const a=e.type==='keyup'&&tenu[e.code]!==undefined?tenu[e.code]:vraie(e.code);if(e.type==='keyup')delete tenu[e.code];else tenu[e.code]=a;if(a===null||a===e.code)return;
 e.stopImmediatePropagation();e.preventDefault();if(a==='')return;const n=new KeyboardEvent(e.type,{code:a,key:e.key,repeat:e.repeat,shiftKey:e.shiftKey&&!/^Shift/.test(e.code),bubbles:true,cancelable:true});faux.add(n);(e.target||document.body).dispatchEvent(n)}
addEventListener('keydown',passe,true);addEventListener('keyup',passe,true);
function prend(c,k){const a=att;att=null;if(c==='Escape'){note='';dess();return}
 if(/^(Arrow|F\d|Meta|ContextMenu|PrintScreen)/.test(c)||c==='Unidentified'||!c){note=/^Arrow/.test(c)?'Les flèches servent déjà à conduire, prends-en une autre.':'Cette touche-là, le navigateur la garde pour lui. Prends-en une autre.';dess();return}
 const t=T1(),av=de(a),nv=nom(a),au=TOUT.find(([x])=>x!==a&&de(x)===c);const met=(x,co,n)=>{if(co===x)delete t[x];else t[x]={c:co,n}};met(a,c,nomDe(c,k));if(au){met(au[0],av,nv);note=`${nomDe(c,k)} servait à « ${au[1]} ». J'ai échangé les deux.`}else note=`« ${TOUT.find(x=>x[0]===a)[1]} », c'est rendu ${nomDe(c,k)}.`;keep();snd.clunk();dess()}
/* ---------- L'écran ---------- */
const son=()=>save.son==null?100:save.son,applique=()=>{snd.volume&&snd.volume(son()/100);calm=REDU||!!save.doux};
function dess(){const b=$('parc');const y=$('param').scrollTop;b.innerHTML=`<h2>Paramètres</h2>
 <label class="pr1"><span>Le son du jeu <b id="sonv">${son()} %</b></span><input type="range" id="sonr" min="0" max="100" step="5" value="${son()}"></label>
 <div class="pg"><button class="alt" data-p="voix" aria-pressed="${!save.muet}">Voix à la radio<small>${save.muet?'fermées':'ouvertes'}</small></button><button class="alt" data-p="doux" aria-pressed="${!save.doux}">Caméra qui brasse<small>${save.doux||REDU?'non':'oui'}</small></button>${window.BEAU?`<button class="alt" data-p="beau">Beauté du jeu<small>${BEAU.nom()}</small></button>`:''}<button class="alt" data-p="ez">Les vitesses<small>${save.easy?'boutons faciles':'vrai bras'}</small></button></div>
 <h3>Les touches</h3><p>Pèse su' l'action, pis pèse su' la touche que tu veux. Les flèches marchent toujours pour conduire.</p>${note?`<p class="ga" role="status">${note}</p>`:''}
 ${A.map(([t,l])=>`<h4>${t}</h4><div class="tl">${l.map(([a,n])=>`<button class="tk${att===a?' att':''}" data-p="t" data-a="${a}"><span>${n}</span><kbd>${att===a?'Pèse…':nom(a)}</kbd></button>`).join('')}</div>`).join('')}
 <button class="alt" data-p="defaut" style="width:100%;margin-top:14px;min-height:46px">Remets les touches d'origine</button><button class="go" data-p="fin" style="width:100%;margin-top:8px">C'est beau</button>`;$('param').scrollTop=y}
$('param').addEventListener('input',e=>{if(e.target.id==='sonr'){save.son=+e.target.value;$('sonv').textContent=son()+' %';snd.init();applique();keep()}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(!b){return}const p=b.dataset.p;if(p==='ouvre'){ret=b.dataset.r||'pick';att=null;note='';show('param');dess();$('param').scrollTop=0;return}
 if(p==='t'){att=att===b.dataset.a?null:b.dataset.a;note='';dess();const q=$('param').querySelector('.att');q&&q.focus({preventScroll:true});return}att=null;
 if(p==='voix'){save.muet=save.muet?0:1;if(window.CAR)CAR.VX.stop();keep()}else if(p==='doux'){save.doux=save.doux?0:1;applique();keep()}else if(p==='beau')BEAU.change();else if(p==='ez')$('ez').onclick();else if(p==='defaut'){save.tch={};note='Les touches d\'origine sont revenues.';keep()}
 else if(p==='fin'){if(ret==='carriere'&&window.CAR&&save.car&&save.car.on)CAR.ouvre();else show('pick');return}dess()});
applique();return{nom,de,applique}})();
