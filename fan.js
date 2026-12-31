/* ---------- Le gros fan, la poulie pis le moteur qui saute ----------
   Le fan prend à peu près 50 forces quand y décolle. Su'l auto, y décolle tout seul quand ça chauffe : en pleine côte, chargé, ça fait toquer le moteur.
   Mets-lé ON avant la côte, y décollera pas dedans. save.fanO : 1 ON, 0 auto. P.fanO : y vire. P.fanH : la chaleur, 0 à 1. P.strap : la strap est pétée.
   L'huile négligée : le moteur cogne, pis si t'arrêtes pas, y saute. */
window.FAN=(()=>{
const b=$('bfan'),HP=50/600;let tx='';
const force=()=>P&&P.fanO&&!P.strap?1-HP:1;
/* Degrés de plus ou de moins dans l'eau */
const eau=()=>P.strap?105:P.fanO?-12:0;
function met(){if(!P||V!==CAMION)return;if(P.strap){say('La strap est pétée, ton fan vire pus',2);return}save.fanO=save.fanO?0:1;keep();snd.clunk();say(save.fanO?'Fan ON : y vire tout l\'temps, ça prend 50 forces':'Fan OFF : y va décoller tout seul quand ça va chauffer',2)}
function tick(dt){const ok=P&&V===CAMION&&mode==='play'&&!P.over&&!P.clos&&!P.ch&&!P.vire;if(b.hidden===!!ok)b.hidden=!ok;if(!P||V!==CAMION||mode!=='play'){snd.vent&&snd.vent(0,0);return}
 const on=P.fanO&&!P.strap,t=P.strap?'Fan : strap pétée':save.fanO?'Fan ON':on?'Fan OFF (y a décollé)':'Fan OFF';if(t!==tx){tx=t;b.textContent=t;b.setAttribute('aria-pressed',!!save.fanO)}
 const ld=P.logs>LOGS*.45,cote=P.pitch>.03&&inp.gaz&&P.gear>0&&!P.mort,fr=W.c.snow?.55:1;P.fanH=clamp((P.fanH||0)+dt*(cote?(ld?.075:.03)*fr*(1+(save.tune|0)*.25):inp.gaz&&ld?-.012:-.045)-(on?dt*.035:0),0,1);
 if(P.strap||P.mort)P.fanO=0;else if(save.fanO){if(!P.fanO){P.fanO=1;P.fanA=0}}
 else if(!P.fanO&&(P.fanH>.55||P.degF>212)){P.fanO=1;P.fanA=1;
  if(cote&&ld&&P.v>1){P.v=Math.max(.6,P.v-.35);P.bump=Math.max(P.bump,.3);shake=Math.max(shake,.22);snd.thud(.9);setTimeout(()=>snd.thud(.6),130);P.cc=(P.cc||0)+.12;P.fanK=(P.fanK||0)+1;if(P.fanK<3)say('Ton fan a décollé dans côte ! 50 forces de moins, ça fait toquer l\'moteur. La prochaine fois, mets-lé ON avant',4)}}
 else if(P.fanO&&!save.fanO&&P.fanH<.12&&P.degF<206)P.fanO=0;
 // un bon truc, une fois par voyage
 if(!save.fanO&&!P.fanT&&ld&&P.v>5&&msgT<=0&&P.pitch<.02&&at(W,Math.min(W.c.L-1,P.s+90),0).p>.055&&(save.fanV|0)<4){P.fanT=1;save.fanV=(save.fanV|0)+1;say('Côte en avant. Mets ton fan ON tout d\'suite, y va pas décoller dedans',3)}
 const cri=P.altK===1&&P.job==='poulie'&&!P.strap&&!P.mort?.35+Math.min(1,P.altT/60)*.65:0;snd.vent&&snd.vent(P.fanO&&!P.mort&&P.stall<=0?.35+P.rpm*.65:0,cri*(P.rpm>.2?1:0));cogne(dt)}
/* ---------- L'huile ---------- */
const mal=()=>window.PROP&&PROP.on()?Math.max(0,PROP.ratio0('huile')-1.15,(18-save.pr.e.moteur[0])/18):window.HOOD?Math.max(0,(HOOD.age('huile')-14)/8):0;
const risque=()=>window.BOUM!=null?BOUM:Math.min(.55,mal()*.5);
function cogne(dt){if(P.altK!==1||P.job!=='huile'||P.mort)return;if((P.coT=(P.coT||0)-dt)<=0){P.coT=Math.max(.14,.6-P.rpm*.4);snd.clunk();P.vib=Math.max(P.vib,.22)}}
function saute(){P.boum=1;P.mort=1;P.gear=0;P.vm=0;P.etp=null;P.altK=4;snd.boum();shake=1;for(let i=0;i<14;i++)setTimeout(()=>{if(P&&P.boum)for(const s of[-1,1])boucane(P.x+Math.sin(P.H)*5+(Math.random()-.5)*1.6,P.y+1.4+Math.random(),P.z-Math.cos(P.H)*5+s*.5,.75)},i*130);
 say('BOUM ! Une bielle est passée dans l\'side du block. Ton moteur a sauté',5);cb('Mon moteur vient d\'sauter, les gars. Chus su\'l bord du chemin',1);window.PROP&&PROP.boum&&PROP.boum();if(window.HOOD)HOOD.neuf('huile');const o=P;setTimeout(()=>{if(P!==o||mode!=='play')return;finish('bris');if(mode==='fin'&&!$('fin').hidden){$('ft').textContent='Moteur sauté';$('fp').textContent='L\'huile a pas été changée pis l\'moteur a lâché. Le towing s\'en vient. Fais ton entretien l\'vendredi, ça coûte pas mal moins cher.'}},5200)}
b.onclick=met;addEventListener('keydown',e=>{if(e.code==='KeyO'&&!e.repeat&&mode==='play'&&!/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))met()});return{force,eau,met,tick,mal,risque,saute}})();
