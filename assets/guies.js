// Fons de pantalla: un disseny per frase. Cada imatge (fons/<id>.webp) porta els tentacles amb transparència; el color i la lletra es pinten aquí.
// b: colors del fons, de dalt a baix · f: lletra · c: color del text i color de la segona frase (les línies que comencen per *) · k: caixa [esquerra, dalt, ample, alt] · m: mida màxima
const FONS=[
  {id:'mica',b:['#fbcfca','#f3a9a4'],f:'instrument',c:['#5e1422','#c22f45'],k:[80,740,1020,860],m:290,lh:.94,e:-.04,ca:['Avui','una mica.','*Demà','*una altra.'],es:['Hoy','un poco.','*Mañana','*otro.'],en:['A little','today.','*A little more','*tomorrow.']},
  {id:'llegeixes',b:['#7ad6c5','#48b09c'],f:'sora',w:800,c:['#10201d','#ffffff'],k:[90,760,1000,760],m:215,lh:.98,e:-.05,ca:['Si llegeixes','això,','*no estàs','*estudiant.'],es:['Si lees','esto,','*no estás','*estudiando.'],en:['If you’re','reading this,','*you’re not','*studying.']},
  {id:'deu',b:['#ffd75e','#ffc531'],f:'dela',c:['#0a4f46','#0a4f46'],k:[90,770,1000,520],m:250,lh:1.02,e:-.03,a:'c',ca:['Deu minuts.','*Després ja veurem.'],es:['Diez minutos.','*Luego ya veremos.'],en:['Ten minutes.','*Then we’ll see.']},
  {id:'mobil',b:['#07110f','#12302b'],f:'syne',c:['#ffffff','#4be3d1'],k:[110,960,960,640],m:210,lh:1,e:-.03,ca:['Deixa','el mòbil','*i torna','*als apunts.'],es:['Deja','el móvil','*y vuelve a','*los apuntes.'],en:['Put the','phone down','*and go back','*to your notes.']},
  {id:'sofa',b:['#f6eedd','#efe2c8'],f:'anton',u:1,c:['#14302b','#e8604c'],k:[80,740,1020,900],m:330,lh:1.08,e:-.01,fit:1,ca:['El sofà','no marxa.','*L’examen,','*tampoc.'],es:['El sofá','no se va.','*El examen,','*tampoco.'],en:['The sofa','won’t leave.','*Neither will','*the exam.']},
  {id:'mirant',b:['#020606','#071614'],f:'sora',w:300,c:['#d8fff8','#4be3d1'],k:[100,800,980,560],m:150,lh:1.12,e:-.05,a:'c',ca:['El teu jo de demà','*t’està mirant.'],es:['Tu yo de mañana','*te está mirando.'],en:['Tomorrow’s you','*is watching you.']},
  {id:'ganes',b:['#090d1f','#1b1440'],f:'unbounded',c:['#ffffff','#a9b8ff'],k:[90,760,1000,720],m:170,lh:1.08,e:-.05,ca:['No cal','tenir-ne ganes.','*Cal','*començar.'],es:['No hace falta','tener ganas.','*Hace falta','*empezar.'],en:['You don’t need','to feel like it.','*You need','*to start.']},
  {id:'menys',b:['#bcaafb','#9c86f0'],f:'bagel',c:['#24157a','#ffffff'],k:[90,760,1000,760],m:260,lh:.98,e:-.02,ca:['Un tema','menys','*és un tema','*menys.'],es:['Un tema','menos','*es un tema','*menos.'],en:['One topic','less','*is one topic','*less.']},
  {id:'pagina',b:['#fbf9f2','#f3efe2'],q:'#cfe3ee',f:'caveat',c:['#14302b','#e8604c'],k:[130,770,950,760],m:260,lh:.92,e:-.02,r:-4,ca:['Primer','una pàgina.','*Després,','*la resta.'],es:['Primero','una página.','*Luego,','*el resto.'],en:['First,','one page.','*Then,','*the rest.']},
  {id:'aqui',b:['#0f6657','#0a4a40'],f:'archivo',c:['#ffffff','#ffffff'],k:[90,860,1000,800],m:330,lh:.96,e:-.05,a:'c',ca:['Què','hi fas,','aquí?'],es:['¿Qué','haces','aquí?'],en:['What are','you doing','here?']},
  {id:'juny',b:['#ffd27a','#ff8f5a'],sol:['#ff5f57',590,1620,430],f:'shrikhand',c:['#2a1440','#2a1440'],k:[90,760,1000,560],m:290,lh:1.2,e:.012,a:'c',ca:['El juny','arriba igual.'],es:['Junio','llega igual.'],en:['June is','coming anyway.']},
  {id:'amics',b:['#0c1a1c','#16342e'],f:'bagel',c:['#ffffff','#ffcf5a'],k:[90,740,1000,800],m:250,lh:1,e:-.02,ca:['Els teus','amics','*ja han','*començat.'],es:['Tus','amigos','*ya han','*empezado.'],en:['Your','friends','*have already','*started.']}];
const FW=1179,FH=2556;
// Reparteix una frase pròpia en línies curtes; la segona frase, si n'hi ha, va amb l'altre color
const linies=txt=>{const p=txt.match(/[^.!?…]+[.!?…]*\s*/g)||[txt],o=[];p.forEach((s,i)=>{const mx=Math.max(11,Math.ceil(txt.length/3.4)),a=i&&i===p.length-1?'*':'';let l='';for(const w of s.trim().split(/\s+/)){const n=l?l+' '+w:w;if(l&&n.length>mx){o.push(a+l);l=w}else l=n}if(l)o.push(a+l)});return o};
const pintaFons=(x,D,L,im)=>{
  const g=x.createLinearGradient(0,0,0,FH);g.addColorStop(0,D.b[0]);g.addColorStop(1,D.b[1]);x.setTransform(1,0,0,1,0,0);x.fillStyle=g;x.fillRect(0,0,FW,FH);
  if(D.q){x.strokeStyle=D.q;x.lineWidth=2.5;x.beginPath();for(let i=59;i<FW;i+=84){x.moveTo(i,0);x.lineTo(i,FH)}for(let i=40;i<FH;i+=84){x.moveTo(0,i);x.lineTo(FW,i)}x.stroke()}
  if(D.sol){x.fillStyle=D.sol[0];x.beginPath();x.arc(D.sol[1],D.sol[2],D.sol[3],0,7);x.fill()}
  const [X,Y,A,B]=D.k,T=L.map(l=>{const s=l.replace(/^\*/,'');return D.u?s.toUpperCase():s}),font=s=>{x.font=`${D.w||400} ${s}px "f-${D.f}",Sora,sans-serif`;if('letterSpacing' in x)x.letterSpacing=(s*D.e).toFixed(1)+'px'},ample=(t,s)=>{font(s);return x.measureText(t).width};
  let S=T.map(t=>Math.min(D.m,D.m*A/ample(t,D.m)));if(!D.fit){const no=['deu','mirant','amics','juny','menys'].includes(D.id),mn=Math.min(...S);if(!no)S=S.map(()=>mn)}
  const alt=S.reduce((a,s)=>a+s*D.lh,0);if(alt>B)S=S.map(s=>s*B/alt);
  const text=()=>{x.save();x.textBaseline='alphabetic';x.textAlign=D.a?'center':'left';x.translate(X,Y);if(D.r){x.translate(0,60);x.rotate(D.r*Math.PI/180)}let y=0;T.forEach((t,i)=>{font(S[i]);y+=S[i]*D.lh*(i?1:.86);x.fillStyle=D.c[L[i][0]==='*'?1:0];x.fillText(t,D.a?A/2:0,y)});x.restore()};
  const art=()=>{if(im)x.drawImage(im,0,FH-FW*im.naturalHeight/im.naturalWidth,FW,FW*im.naturalHeight/im.naturalWidth)};
  if(D.id==='aqui'){art();text()}else{text();art()}
};
{
const $=i=>document.getElementById(i),all=(s,r=document)=>[...r.querySelectorAll(s)],LL=document.documentElement.lang,es=LL==='es',en=LL==='en',LOC={ca:'ca-ES',es:'es-ES',en:'en-GB'}[LL],SUF=LL==='ca'?'':'-'+LL,t=(c,e,n)=>en?n:es?e:c;  // t(català, castellano, English)
const el=(n,txt,cls)=>{const e=document.createElement(n);if(txt!=null)e.textContent=txt;if(cls)e.className=cls;return e};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,num=n=>n.toLocaleString(LOC,{maximumFractionDigits:1});
const press=(bs,b)=>bs.forEach(x=>x.setAttribute('aria-pressed',x===b));
const keep=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem('octopus-'+k));localStorage.setItem('octopus-'+k,JSON.stringify(v))}catch{return null}};

// Enllaços i icones d'abans del 28-12-2026: el temporitzador i el compte enrere eren dins de les guies
{const u=location.search+location.hash,v=/[?#]temps=|#crono/.test(u)&&!$('crono')&&$('pla')?t('temporitzador','temporizador','study-timer'):/[?#&](d|pau)=/.test(u)&&!$('pau')&&$('calc')?t('examen','examen','exam'):'';if(v)location.replace(v+'.html'+u)}

// El menú d'idiomes es tanca en tocar fora o amb Escape
{const m=document.querySelector('.lang');if(m){addEventListener('click',e=>{if(!m.contains(e.target))m.open=false});addEventListener('keydown',e=>{if(e.key==='Escape'&&m.open){m.open=false;m.firstElementChild.focus()}})}}

// El pop: saluda, parla i segueix el dit o el ratolí
const to=n=>getComputedStyle(document.body).getPropertyValue('--'+n).trim(),TONS=['t1','t2','t3','t4','t5','t6'].map(to),MIG=to('mid');  // tons de la guia, per als gràfics
const pop=$('pop');let say=()=>{};
if(pop){
  const body=pop.querySelector('.body'),bub=$('bub'),lines=JSON.parse(pop.dataset.say);let n=0,bt;
  say=x=>{bub.textContent=x;bub.classList.add('on');clearTimeout(bt);bt=setTimeout(()=>bub.classList.remove('on'),2800)};
  pop.addEventListener('click',()=>{say(lines[1+n++%(lines.length-1)]);if(!calm)body.animate([{transform:'none'},{transform:'scale(1.07,.92)',offset:.18},{transform:'scale(.95,1.07) translateY(-3%)',offset:.45},{transform:'none'}],{duration:620,easing:'ease-out'})});
  if(!calm&&innerWidth>899)setTimeout(()=>{if(!n)say(lines[0])},900);  // al mòbil taparia el títol
}
const aqui=document.querySelector('.menu [aria-current]');if(aqui)document.fonts.ready.then(()=>{const m=aqui.closest('.in');m.scrollLeft=aqui.offsetLeft-(m.clientWidth-aqui.offsetWidth)/2});
const veu=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('see');veu.unobserve(e.target)}}),{threshold:.08});all('.rv').forEach(e=>veu.observe(e));
all('[data-copy]').forEach(b=>{const o=b.textContent;b.addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText($(b.dataset.copy).dataset.text||$(b.dataset.copy).textContent);b.textContent=t('Copiat','Copiado','Copied')}catch{b.textContent=t("Selecciona el text i copia'l",'Selecciona el texto y cópialo','Select the text and copy it')}
  setTimeout(()=>b.textContent=o,1800)})});


// --- Pantalla completa, pantalla encesa i enviar una imatge ---
const encesa=(()=>{let w=null;const R=new Set(),f=async()=>{try{if(R.size&&!w&&!document.hidden&&navigator.wakeLock){w=await navigator.wakeLock.request('screen');w.addEventListener('release',()=>w=null);if(!R.size)w.release()}else if(!R.size&&w)w.release().catch(()=>{})}catch{w=null}};
  document.addEventListener('visibilitychange',f);return(k,v)=>{v?R.add(k):R.delete(k);f()}})();
// Safari a l'iPhone només omple la pantalla amb vídeos. Allà: la pàgina segueix lliscant a sota (això encongeix la barra) i l'adreça passa a ser
// la de l'eina oberta, perquè en afegir-la a la pantalla d'inici s'obri sola, en gran i sense barres
const ampla=(()=>{const g=$('gran');if(!g)return()=>{};let abans=null,adr=null,Y=0;const sola=navigator.standalone===true||matchMedia('(display-mode:standalone)').matches,mobil=/iPhone|iPod/.test(navigator.userAgent)&&!g.requestFullscreen&&!sola;
  const posa=()=>{if(!g.hidden&&adr){const [u,n]=adr();history.replaceState(null,'',location.pathname+u);$('nomapp').content=n}};const D=document,H=D.documentElement;
  const tanca=()=>{if(g.hidden)return;g.hidden=true;H.classList.remove('ple','llisca');if(adr){history.replaceState(null,'',location.pathname);$('nomapp').content='Octopus'}if(mobil)scrollTo({top:Y,behavior:'instant'});encesa('gran',0);try{screen.orientation.unlock()}catch{}if(D.fullscreenElement)D.exitFullscreen().catch(()=>{});if(abans)abans.focus({preventScroll:true})};
  $('gx').addEventListener('click',tanca);D.addEventListener('fullscreenchange',()=>{if(!D.fullscreenElement)tanca()});
  addEventListener('keydown',e=>{if(g.hidden)return;if(e.key==='Escape')tanca();if(e.key==='Tab'){const b=all('button',g),i=b.indexOf(D.activeElement);e.preventDefault();b[(i+(e.shiftKey?b.length-1:1))%b.length].focus()}});
  const obre=async()=>{abans=D.activeElement;Y=scrollY;g.hidden=false;H.classList.add('ple');if(mobil){H.classList.add('llisca');$('gh').hidden=false}posa();encesa('gran',1);g.querySelector('button').focus({preventScroll:true});
    try{if(g.requestFullscreen){await g.requestFullscreen({navigationUI:'hide'});if(matchMedia('(pointer:coarse)').matches)await screen.orientation.lock('landscape')}}catch{}};obre.adreca=f=>{adr=f;posa()};return obre})();
// Imatge per compartir: títol, xifra (amb rodona o sense), l'adreça i el pop de la guia. També dibuixa les vistes prèvies (og.cjs)
const cartell=async({W=1080,H=1080,tit,rod,num:nu,uni='',k})=>{const im=new Image();im.src=`${document.body.dataset.up}pops/${k}.webp?v=${document.body.dataset.v}`;await Promise.all([im.decode(),document.fonts.load('700 90px Sora'),document.fonts.load('600 40px Sora')]);
  const c=el('canvas'),x=c.getContext('2d'),ample=W>H,ink=to('ink');c.width=W;c.height=H;x.fillStyle=to('p');x.fillRect(0,0,W,H);
  const F=(p,s,e=-.03)=>{x.font=`${p} ${s}px Sora,sans-serif`;if('letterSpacing' in x)x.letterSpacing=e*s+'px'};
  const text=(s,X,Y,am,mida,max)=>{let L;for(;;mida-=4){F(700,mida);L=[''];for(const w of s.split(' ')){const p=(L[L.length-1]+' '+w).trim();if(x.measureText(p).width>am&&L[L.length-1])L.push(w);else L[L.length-1]=p}if((L.length<=max&&L.every(l=>x.measureText(l).width<=am))||mida<34)break}L.forEach((l,i)=>x.fillText(l,X,Y+i*mida*1.1))};
  x.fillStyle=ink;x.textBaseline='top';x.textAlign=ample?'left':'center';
  const cx=ample?W-300:W/2,cy=ample?H/2-10:H*.535,r=ample?215:300;
  if(ample){text(tit,60,64,nu?500:560,76,4);const s=nu?400:600;x.drawImage(im,nu?90:W-s-20,H-s*(nu?.92:.99),s,s)}else text(tit,W/2,70,W-120,78,2);
  if(nu){x.textAlign='center';x.textBaseline='middle';
    if(rod){x.lineWidth=ample?32:44;x.strokeStyle='#fff';x.beginPath();x.arc(cx,cy,r,0,7);x.stroke();x.strokeStyle=to('deep');x.lineCap='round';x.beginPath();x.arc(cx,cy,r,-Math.PI/2,Math.PI*1.2);x.stroke();F(700,ample?116:166,-.05);x.fillText(nu,cx,cy-8);F(600,ample?28:40);x.fillText(uni,cx,cy+(ample?86:120))}
    else{let m=430;do F(700,m-=10,-.06);while(x.measureText(nu).width>W-240);x.fillText(nu,cx,cy-90);F(700,66);x.fillText(uni,cx,cy+150)}}
  if(!ample)x.drawImage(im,W-420,H-400,410,410);x.textAlign='left';x.textBaseline='alphabetic';F(600,ample?25:28,-.01);if(!ample||!nu)x.fillText('octopus-app-estudio.github.io/octopus',ample?60:54,H-46);return c};
// Al mòbil obre el menú de compartir amb la imatge i l'enllaç; a l'ordinador, WhatsApp amb l'enllaç, que ja porta la seva vista prèvia
const envia=(b,m,fes)=>{let fitxer=null,torn=0,tm;const pinta=()=>{clearTimeout(tm);fitxer=null;const n=++torn;tm=setTimeout(async()=>{const D=fes();if(!D)return;try{const c=await(D.fes?D.fes():cartell(D)),f=await new Promise(r=>c.toBlob(r,'image/png'));if(f&&n===torn)fitxer=new File([f],`octopus-${D.nom}.png`,{type:'image/png'})}catch{}},350)};
  b.addEventListener('click',async()=>{const D=fes();if(!D)return;const txt=D.txt+'\n'+D.url;m.textContent='';
    if(matchMedia('(pointer:coarse)').matches&&navigator.share){try{await navigator.share(fitxer&&navigator.canShare&&navigator.canShare({files:[fitxer]})?{files:[fitxer],text:txt}:{text:txt});return}catch(e){if(e.name==='AbortError')return}}
    const w=open('https://wa.me/?text='+encodeURIComponent(txt),'_blank');if(w)w.opener=null;else try{await navigator.clipboard.writeText(txt);m.textContent=t('Copiat. Enganxa-ho on vulguis.','Copiado. Pégalo donde quieras.','Copied. Paste it wherever you like.')}catch{}});return pinta};
const aprop=p=>new URL(p,location.href).href;

const wapp=(a,txt)=>{a.href='https://wa.me/?text='+encodeURIComponent(txt+'\n'+document.querySelector('link[rel=canonical]').href)};
all('.stp').forEach(s=>{const i=s.querySelector('input');s.addEventListener('click',e=>{const d=+(e.target.dataset||{}).d;if(!d)return;i.value=Math.min(+i.max,Math.max(+i.min,(+i.value||0)+d));i.dispatchEvent(new Event('input'))});i.addEventListener('blur',()=>{const v=Math.min(+i.max,Math.max(+i.min,Math.round(+i.value)||+i.min));if(String(v)!==i.value){i.value=v;i.dispatchEvent(new Event('input'))}})});

// --- Planificador ---
if($('pla')){
  const COL=TONS,K='pla'+SUF,clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),hm=m=>`${String(Math.floor(m/60)%24).padStart(2,'0')}:${String(Math.round(m)%60).padStart(2,'0')}`;
  const dur=m=>{const h=Math.floor(m/60),r=Math.round(m%60);return h?(r?`${h} h ${r} min`:`${h} h`):`${r} min`};
  const QUICK=t(['Mates','Llengua','Història','Anglès','Física','Química','Biologia','Economia','Filosofia'],['Mates','Lengua','Historia','Inglés','Física','Química','Biología','Economía','Filosofía'],['Maths','Language','History','English','Physics','Chemistry','Biology','Economics','Philosophy']);
  const OPT={
    sprint:t(['Esprints','Blocs curts i molts descansos. Va bé si et costa arrencar o et distreus de seguida.'],['Esprints','Bloques cortos y muchos descansos. Va bien si te cuesta arrancar o te distraes enseguida.'],['Sprints','Short blocks and lots of breaks. Good if you find it hard to start or get distracted easily.']),
    classic:t(['Clàssic','Blocs d’uns 50 minuts, com una classe. Si dubtes, comença per aquest.'],['Clásico','Bloques de unos 50 minutos, como una clase. Si dudas, empieza por este.'],['Classic','Blocks of about 50 minutes, like a class. If in doubt, start with this one.']),
    llarg:t(['Immersió','Pocs blocs llargs i un descans de veritat. Per a problemes, treballs o temes que demanen fil.'],['Inmersión','Pocos bloques largos y un descanso de verdad. Para problemas, trabajos o temas que piden hilo.'],['Deep dive','A few long blocks and a proper break. For problems, essays or topics that need concentration.']),
    baixa:t(['De més a menys','Comences amb el bloc més llarg i cada vegada són més curts. Per quan arribes fresc i acabes mort.'],['De más a menos','Empiezas con el bloque más largo y cada vez son más cortos. Para cuando llegas fresco y acabas muerto.'],['Long to short','You start with the longest block and they get shorter each time. For when you arrive fresh and end up exhausted.']),
    tirada:t(['D’una tirada','Sense descansos: estudies el mateix i acabes abans. Millor només si és poca estona.'],['De un tirón','Sin descansos: estudias lo mismo y acabas antes. Mejor solo si es poco rato.'],['Non-stop','No breaks: you study the same and finish earlier. Best only for a short time.'])};
  const def={i:'17:00',h:3,r:30,o:'classic',s:t([['Mates',3],['Història',2],['Anglès',1]],[['Mates',3],['Historia',2],['Inglés',1]],[['Maths',3],['History',2],['English',1]])};
  const ok=x=>x&&/^\d\d:\d\d$/.test(x.i)&&x.h>=1&&x.h<=8&&x.r>=0&&OPT[x.o]&&Array.isArray(x.s)&&x.s.length&&x.s.length<=6&&x.s.every(y=>Array.isArray(y)&&typeof y[0]==='string'&&[1,2,3].includes(y[1]));
  // Un pla compartit arriba a l'adreça: #pla=17:00;3;30;classic;Mates~3;Història~2
  let shared=null;const mh=location.hash.match(/^#pla=(.+)$/);
  if(mh)try{const q=mh[1].split(';').map(decodeURIComponent),x={i:q[0],h:+q[1],r:+q[2],o:q[3],s:q.slice(4,10).map(y=>[y.slice(0,-2).slice(0,28),+y.slice(-1)])};if(ok(x))shared=x}catch{}
  const old=keep(K),S=shared||(ok(old)?old:def);let segs=[],live=null,iv=null,ac=null,last=-1;
  const hash=()=>'#pla='+[S.i,S.h,S.r,S.o,...S.s.map(x=>(x[0].trim()||t('Estudi','Estudio','Study'))+'~'+x[1])].map(encodeURIComponent).join(';');
  if(shared)$('amic').hidden=false;

  // Construeix un pla: llista de [inici, durada, assignatura o -1 si és descans]
  function make(o){
    const T=S.h*60,rest=Math.min(S.r,Math.floor(T*.4/5)*5),study=T-rest,subs=S.s.map((x,i)=>[i,x[1]]).sort((a,b)=>b[1]-a[1]),W=subs.reduce((a,x)=>a+x[1],0),u=study/5;
    let n={sprint:study/25,classic:study/50,llarg:study/90,baixa:study/42,tirada:1}[o];n=Math.max(1,Math.round(n));
    if(o!=='tirada'&&rest>0)n=clamp(n,2,rest/5+1);if(o==='baixa')n=clamp(n,1,6);
    const share=(tot,ws)=>{const w=ws.reduce((a,b)=>a+b,0),q=ws.map(x=>Math.floor(tot*x/w));let r=tot-q.reduce((a,b)=>a+b,0);ws.map((x,i)=>[tot*x/w%1,i]).sort((a,b)=>b[0]-a[0]||a[1]-b[1]).forEach(x=>{if(r>0){q[x[1]]++;r--}});return q};
    let blocks;
    if(n>=subs.length&&n>1){
      const len=share(u,o==='baixa'?Array.from({length:n},(_,i)=>1.6-i/Math.max(1,n-1)):Array(n).fill(1)),cnt=share(n-subs.length,subs.map(x=>x[1])).map(x=>x+1);let prev=-1;
      blocks=len.map(l=>{let b=-1;cnt.forEach((c,i)=>{if(c>0&&(b<0||((i===prev)-(b===prev)||cnt[b]-c)<0))b=i});cnt[b]--;prev=b;return [[subs[b][0],l*5]]});
    }else{
      // Menys blocs que assignatures: cada bloc en porta més d'una
      const min=share(u-subs.length*2,subs.map(x=>x[1])).map(x=>(x+2)*5);blocks=Array.from({length:n},()=>[]);let acc=0;
      const lim=Array.from({length:n},(_,i)=>o==='baixa'?1.6-i/Math.max(1,n-1):1),sum=lim.reduce((a,b)=>a+b,0);let k=0,cap=study*lim[0]/sum;
      subs.forEach((x,i)=>{if(k<n-1&&blocks[k].length&&(acc+min[i]/2>cap||subs.length-i<=n-1-k)){k++;cap+=study*lim[k]/sum}blocks[k].push([x[0],min[i]]);acc+=min[i]});blocks=blocks.filter(b=>b.length);
    }
    const br=blocks.length>1&&rest?share(rest/5,Array(blocks.length-1).fill(1)):[],out=[];let at=0;
    blocks.forEach((b,i)=>{b.forEach(([s,m])=>{out.push([at,m,s]);at+=m});if(br[i]){out.push([at,br[i]*5,-1]);at+=br[i]*5}});
    return out;
  }
  const end=g=>{const l=g[g.length-1];return l[0]+l[1]},start=()=>{const [h,m]=S.i.split(':').map(Number);return h*60+m},name=i=>S.s[i][0].trim()||t('Estudi','Estudio','Study');
  const NS='http://www.w3.org/2000/svg';
  function ring(){
    const T=end(segs),g=$('ring');g.replaceChildren(...segs.map(([a,m,s],i)=>{const c=document.createElementNS(NS,'circle');for(const [k,v] of Object.entries({cx:200,cy:200,r:s<0?160:160,fill:'none','stroke-width':s<0?14:54,stroke:s<0?MIG:COL[s],pathLength:T,'stroke-dasharray':`${Math.max(.1,m-T*.006)} ${T}`,'stroke-dashoffset':-a}))c.setAttribute(k,v);c.dataset.i=i;return c}));
    if(!calm)g.animate([{transform:'rotate(-140deg) scale(.9)',opacity:.2},{transform:'rotate(-90deg) scale(1)',opacity:1}],{duration:650,easing:'cubic-bezier(.2,1.2,.4,1)'});
  }
  function centre(){
    const T=end(segs),st=segs.filter(x=>x[2]>=0).reduce((a,x)=>a+x[1],0);
    if(!live){$('c1').textContent=t('Acabes a les','Acabas a las','You finish at');$('c2').textContent=hm(start()+T);$('c3').textContent=t(`${dur(st)} d’estudi`,`${dur(st)} de estudio`,`${dur(st)} of study`)+(T>st?t(` i ${dur(T-st)} de descans`,` y ${dur(T-st)} de descanso`,` and ${dur(T-st)} of rest`):'');return}
  }
  function list(){
    const b=live?live.base:start();$('tl').replaceChildren(...segs.map(([a,m,s],i)=>{const li=el('li',null,s<0?'r':''),d=el('div');if(s>=0)d.style.background=COL[s];d.append(el('b',s<0?t('Descans','Descanso','Break'):name(s)),el('span',`${m} min`));li.append(el('time',hm(b+a)),d);return li}));
    const T=end(segs);$('fi').textContent=S.o==='tirada'&&S.r>0?t(`A les ${hm(b+T)} has acabat. Et queden ${dur(Math.min(S.r,S.h*24))} lliures.`,`A las ${hm(b+T)} has acabado. Te quedan ${dur(Math.min(S.r,S.h*24))} libres.`,`You finish at ${hm(b+T)}. You have ${dur(Math.min(S.r,S.h*24))} left over.`):t(`A les ${hm(b+T)}, tanca els apunts. Ja n’hi ha prou per avui.`,`A las ${hm(b+T)}, cierra los apuntes. Ya está bien por hoy.`,`At ${hm(b+T)}, close your notes. That’s enough for today.`);
  }
  function text(){
    const b=start(),L=segs.map(([a,m,s])=>`${hm(b+a)} ${s<0?t('Descans','Descanso','Break'):name(s)} (${m} min)`);
    const url=document.querySelector('link[rel=canonical]').href+hash();
    return t(`Pla per estudiar avui (${OPT[S.o][0]}):`,`Plan para estudiar hoy (${OPT[S.o][0]}):`,`Study plan for today (${OPT[S.o][0]}):`)+'\n'+L.join('\n')+'\n\n'+t('T’hi apuntes? Obre’l aquí i comencem alhora: ','¿Te apuntas? Ábrelo aquí y empezamos a la vez: ','Are you in? Open it here and we’ll start together: ')+url;
  }
  function draw(){
    if(live)stop();keep(K,S);const rmax=Math.floor(S.h*60*.4/5)*5;S.r=Math.min(S.r,rmax);$('ph').value=S.h;$('pr').max=rmax;$('pr').value=S.r;$('hv').textContent=dur(S.h*60);$('rv').textContent=S.r?dur(S.r):t('Sense descans','Sin descanso','No breaks');
    const best=S.h<1.5?'sprint':'classic',seen=[];
    $('opts').replaceChildren(...Object.keys(OPT).filter(o=>S.r||o==='tirada').map(o=>{const g=make(o),b=el('button',null,'opt'),st=el('div',null,'strip');b.type='button';b.dataset.o=o;b.setAttribute('aria-pressed',o===S.o||!S.r);
      g.forEach(([a,m,s])=>{const i=el('i');i.style.flex=m;if(s<0)i.className='r';else i.style.background=COL[s];st.append(i)});
      const nb=g.filter(x=>x[2]<0),bl=nb.length+1;
      b.append(el('strong',OPT[o][0]),...(S.r&&o===best?[el('em',t('Recomanat','Recomendado','Recommended'))]:[]),st,el('span',nb.length?t(`${bl} blocs, ${nb.length} ${nb.length>1?'descansos':'descans'} de ${nb[0][1]===nb[nb.length-1][1]?nb[0][1]:nb[nb.length-1][1]+'-'+nb[0][1]} min`,`${bl} bloques, ${nb.length} ${nb.length>1?'descansos':'descanso'} de ${nb[0][1]===nb[nb.length-1][1]?nb[0][1]:nb[nb.length-1][1]+'-'+nb[0][1]} min`,`${bl} blocks, ${nb.length} ${nb.length>1?'breaks':'break'} of ${nb[0][1]===nb[nb.length-1][1]?nb[0][1]:nb[nb.length-1][1]+'-'+nb[0][1]} min`):t(`${dur(end(g))} seguides`,`${dur(end(g))} seguidas`,`${dur(end(g))} in a row`)));
      b.addEventListener('click',()=>{S.o=o;draw()});return b}));
    const o=S.r?S.o:'tirada';segs=make(o);$('why').textContent=S.r?OPT[o][1]:t('Has triat no descansar, així que només hi ha una manera de fer-ho. Posa-hi 15 minuts de descans i et sortiran cinc plans.','Has elegido no descansar, así que solo hay una manera de hacerlo. Pon 15 minutos de descanso y te saldrán cinco planes.','You’ve chosen no breaks, so there’s only one way to do it. Add 15 minutes of rest and you’ll get five plans.');
    ring();centre();list();$('wa').href='https://wa.me/?text='+encodeURIComponent(text());$('pc').dataset.text=text();
  }
  function subs(){
    $('subs').replaceChildren(...S.s.map((x,i)=>{const li=el('li'),c=el('i'),a=el('input'),s=el('select'),b=el('button','×');c.style.background=COL[i];a.value=x[0];a.maxLength=28;a.placeholder=t('Assignatura','Asignatura','Subject');a.setAttribute('aria-label',t('Assignatura','Asignatura','Subject'));
      t(['Fàcil','Normal','Em costa'],['Fácil','Normal','Me cuesta'],['Easy','Normal','Hard for me']).forEach((n,k)=>{const o=el('option',n);o.value=k+1;s.append(o)});s.value=x[1];s.setAttribute('aria-label',t('Com la portes','Cómo la llevas','How it’s going'));
      b.type='button';b.disabled=S.s.length<2;b.setAttribute('aria-label',t('Treu ','Quitar ','Remove ')+x[0]);a.addEventListener('input',()=>{x[0]=a.value;draw()});s.addEventListener('change',()=>{x[1]=+s.value;draw()});b.addEventListener('click',()=>{S.s.splice(i,1);subs()});li.append(c,a,s,b);return li}));
    const free=S.s.length<6;$('quick').replaceChildren(...(free?QUICK.filter(q=>!S.s.some(x=>x[0]===q)).slice(0,5).concat(t('Una altra','Otra','Another')):[]).map((q,i,A)=>{const b=el('button','+ '+q);b.type='button';b.addEventListener('click',()=>{S.s.push([i===A.length-1?'':q,2]);subs();if(i===A.length-1)all('#subs input').pop().focus()});return b}));draw();
  }
  $('pi').value=S.i;$('pi').addEventListener('input',()=>{if($('pi').value){S.i=$('pi').value;draw()}});
  $('ph').addEventListener('input',()=>{S.h=+$('ph').value;draw()});$('pr').addEventListener('input',()=>{S.r=+$('pr').value;draw()});

  // En directe: el cercle fa de cronòmetre
  const title=document.title,beep=()=>{try{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=660;g.gain.setValueAtTime(.15,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.7);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+.7)}catch{}};
  function stop(){$('c2').classList.remove('ll');clearInterval(iv);live=null;last=-1;document.title=title;$('viu').textContent=t('Comença ara','Empieza ahora','Start now');$('dial').classList.remove('on')}
  function tick(){
    const p=(Date.now()-live.t0)/60000,T=end(segs),k=segs.findIndex(x=>p<x[0]+x[1]);
    if(k<0){beep();stop();$('c1').textContent=t('Fet!','¡Hecho!','Done!');$('c2').textContent='00:00';$('c3').textContent=t('Ja pots tancar els apunts','Ya puedes cerrar los apuntes','You can close your notes now');all('circle',$('ring')).forEach(c=>c.style.opacity=.25);return}
    const x=segs[k],s=Math.ceil((x[0]+x[1]-p)*60),P=v=>String(v).padStart(2,'0'),c=(s>=6000?Math.floor(s/3600)+':'+P(Math.floor(s/60)%60):P(Math.floor(s/60)))+':'+P(s%60);$('c2').classList.toggle('ll',s>=6000);
    $('c1').textContent=x[2]<0?t('Descans','Descanso','Break'):name(x[2]);$('c2').textContent=c;const nx=segs[k+1];$('c3').textContent=nx?t('Després, ','Después, ','Next: ')+(nx[2]<0?t('descans','descanso','break'):name(nx[2])):t('Últim bloc','Último bloque','Last block');document.title=c+' · '+$('c1').textContent;
    if(k!==last){if(last>=0)beep();last=k;all('circle',$('ring')).forEach((e,i)=>e.style.opacity=i<k?.22:1);all('#tl li').forEach((e,i)=>{e.classList.toggle('now',i===k);e.classList.toggle('old',i<k)})}
  }
  $('viu').addEventListener('click',()=>{if(live){stop();draw();return}try{ac=ac||new(window.AudioContext||webkitAudioContext)();ac.resume()}catch{}
    const d=new Date();live={t0:Date.now(),base:d.getHours()*60+d.getMinutes()};list();$('viu').textContent=t('Atura el pla','Parar el plan','Stop the plan');$('dial').classList.add('on');tick();iv=setInterval(tick,500);$('dial').scrollIntoView({block:'center'})});
  subs();
}

// --- Calculadora per universitat i carrera ---
if($('calc')){
  const up=$('calc').dataset.up,U=JSON.parse($('unis').textContent),DATA={},COL=['t1','deep','t3','mid','t4','ink','acc','t8'].map(to),clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),half=x=>Math.max(.5,Math.round(x*2)/2),K='calc'+SUF;
  const BAT=t(['Català','Castellà','Anglès','Història','Matemàtiques','Física'],['Catalán','Castellano','Inglés','Historia','Matemáticas','Física'],['Catalan','Spanish','English','History','Maths','Physics']);
  const old=keep(K),S=old&&old.v===3?old:{v:3,m:'uni',u:'',g:'',c:0,p:0,d:5,w:6,h:null,s:null};
  let nul=false,opt0=[],fix0=[];
  const uni=()=>DATA[S.u],deg=()=>uni()&&uni().graus.find(x=>x.n===S.g),cur=()=>deg()&&deg().cursos[S.c],tri=()=>!!deg()&&deg().cursos.some(x=>x.p&&x.p.length===3);
  const get=async id=>{if(!id||id==='x'||DATA[id])return;try{const r=await fetch(up+'dades/'+id+'.json');if(!r.ok)throw 0;const d=await r.json(),old=g=>/pla antic/.test(g.n);d.graus.sort((a,b)=>old(a)-old(b)||a.n.localeCompare(b.n,'ca'));DATA[id]=d}catch{DATA[id]={n:id,graus:[]}}};
  // Sense dada de crèdits a la font oficial: hi posem 6, el valor més habitual, i ho avisem
  const load=()=>{S.h=null;nul=false;const c=cur(),L=c&&c.p&&c.p[S.p]||[];nul=!!c&&[...L,...c.s||[],...c.o||[]].some(x=>x[1]==null);S.s=S.m==='bat'?BAT.map(n=>[n,0,2]):c?L.length||c.s&&c.s.length||c.o&&c.o.length?L.map(([n,k])=>[n,k??6,2]):[['',6,2]]:[['',6,2]]};
  if(!Array.isArray(S.s))load();
  const opt=(sel,L,v)=>{sel.replaceChildren(...L.map(([k,n])=>{const o=el('option',n);o.value=k;return o}));sel.value=v},NO=['x',t('La meva no hi és','La mía no está','Mine isn’t here')],ord=(i,k)=>en?(k==='year'?`Year ${i}`:`${i}${['st','nd','rd'][i-1]||'th'} ${k}`):es?`${i}.º ${k}`:`${i}${['r','n','r','t'][i-1]||'è'} ${k}`;
  const credits=()=>S.s.reduce((a,x)=>a+(+x[1]||0),0),auto=()=>Math.round(credits()*(tri()?.85:.6));
  function sel(){
    press(all('#nivell button'),$('n-'+S.m));$('duni').hidden=S.m!=='uni';$('dies').hidden=S.m!=='uni';
    opt($('cu1'),[['',t('Tria la universitat','Elige la universidad','Choose your university')],...U.map(x=>[x.id,x.nom?`${x.nom} (${x.n})`:x.n]),NO],S.u);
    $('cg').hidden=!uni();if(uni())opt($('cu2'),[['',t('Tria la carrera','Elige la carrera','Choose your degree')],...uni().graus.map(x=>[x.n,x.n]),NO],S.g);
    const d=deg(),c=cur(),chip=(n,on,f)=>{const b=el('button',n);b.type='button';b.setAttribute('aria-pressed',on);b.addEventListener('click',()=>{f();load();sel()});return b};
    $('cursos').hidden=!d||d.cursos.length<2;if(d)$('cursos').replaceChildren(...d.cursos.map((x,i)=>chip(ord(x.c,t('curs','curso','year')),i===S.c,()=>{S.c=i;S.p=0})));
    $('per').hidden=!c||!c.p||c.p.length<2;if(c&&c.p)$('per').replaceChildren(...c.p.map((_,i)=>chip(ord(i+1,c.p.length===3?t('trimestre','trimestre','term'):t('quadrimestre','cuatrimestre','semester')),i===S.p,()=>{S.p=i})));
    const fora=S.m==='uni'&&!d&&(S.u==='x'||S.g==='x');$('fora').hidden=!fora;$('triat').hidden=S.m==='uni'&&!d&&!fora;
    $('font').hidden=S.m!=='uni'||!d;if(d){$('fonta').href=d.f;$('fonta').textContent=`${uni().n}, ${d.n}`;$('nul').hidden=!nul}
    if(fora&&uni()&&!$('fu').value)$('fu').value=uni().n;goog();
    // Optatives i assignatures sense període: s'afegeixen amb un toc
    fix0=S.m==='uni'&&c&&c.s||[];opt0=[];if(S.m==='uni'&&c){const vist=new Set([...(c.p||[]).flat(),...fix0].map(x=>x[0]));for(const x of [...c.o||[],...d.cursos.filter(k=>k!==c).flatMap(k=>[...(k.p||[]).flat(),...k.s||[],...k.o||[]])])if(!vist.has(x[0])){vist.add(x[0]);opt0.push(x)}
      // Les de l'altre quadrimestre del mateix curs també es poden afegir
      for(const x of (c.p||[]).filter((_,i)=>i!==S.p).flat())opt0.push(x)}$('fixa').hidden=!fix0.length;$('fixt').textContent=c&&c.p&&c.p.some(x=>x.length)?t('Fas alguna d’aquestes ara?','¿Haces alguna de estas ahora?','Are you taking any of these now?'):t('Quines fas ara?','¿Cuáles haces ahora?','Which ones are you taking now?');
    $('opta').hidden=!opt0.length;$('optq').value='';$('optf').hidden=opt0.length<13;
    rows();
  }
  // Un toc l'afegeix i un altre la treu
  const xips=(box,L)=>box.replaceChildren(...L.map(([n,k])=>{const i=S.s.findIndex(x=>x[0]===n),b=el('button',(i<0?'+ ':'✓ ')+n);b.type='button';b.setAttribute('aria-pressed',i>=0);b.addEventListener('click',()=>{const y=[...box.children].indexOf(b);if(i>=0)S.s.splice(i,1);else if(S.s.length<14)S.s.push([n,k??6,2]);rows();box.children[y]&&box.children[y].focus({preventScroll:true})});return b}));
  const pla=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  function tria(){const q=pla($('optq').value.trim()),L=q?opt0.filter(x=>pla(x[0]).includes(q)):opt0;xips($('fixl'),fix0);xips($('optl'),L.slice(0,24));$('optn').textContent=!L.length?t('No n’hi ha cap amb aquest nom.','No hay ninguna con ese nombre.','There are none with that name.'):L.length>24?t(`N’hi ha ${L.length}. Escriu el nom per trobar la teva.`,`Hay ${L.length}. Escribe el nombre para encontrar la tuya.`,`There are ${L.length}. Type the name to find yours.`):''}
  $('optq').addEventListener('input',tria);
  function rows(){
    $('asg').replaceChildren(...S.s.map((x,i)=>{const li=el('li'),c=el('i'),a=el('input'),b=el('button','×'),g=el('div',null,'tri');c.style.background=COL[i%8];a.value=x[0];a.maxLength=70;a.placeholder=t('Assignatura','Asignatura','Subject');a.setAttribute('aria-label',t('Assignatura','Asignatura','Subject'));a.addEventListener('input',()=>{x[0]=a.value;calc()});
      const cr=el('input');cr.type='number';cr.min=1;cr.max=30;cr.step=.5;cr.inputMode='decimal';cr.value=x[1];cr.setAttribute('aria-label',t('Crèdits de ','Créditos de ','Credits for ')+x[0]);cr.addEventListener('input',()=>{x[1]=clamp(+cr.value||0,0,30);calc()});
      t(['Poc','Una mica','Molt'],['Poco','Algo','Mucho'],['Easy','So-so','Hard']).forEach((n,k)=>{const o=el('button',n);o.type='button';o.setAttribute('aria-pressed',x[2]===k+1);o.addEventListener('click',()=>{x[2]=k+1;press([...g.children],o);calc()});g.append(o)});g.setAttribute('role','group');g.setAttribute('aria-label',t('Quant et costa ','Cuánto te cuesta ','How hard is ')+x[0]);
      b.type='button';b.className='del';b.setAttribute('aria-label',t('Treu ','Quitar ','Remove ')+x[0]);b.addEventListener('click',()=>{S.s.splice(i,1);rows()});
      li.append(c,a);if(S.m==='uni'){const w=el('label',null,'cr');w.append(cr,el('span','cr.'));li.append(w)}li.append(g,b);return li}));$('mes').hidden=S.s.length>13;tria();calc();
  }
  const week=(box,cls,st)=>{const N=t(['Dl','Dt','Dc','Dj','Dv','Ds','Dg'],['L','M','X','J','V','S','D'],['M','T','W','T','F','S','S']),mx=11;box.replaceChildren(...N.map((n,i)=>{const li=el('li'),c=i<S.d||S.m==='bat'&&i<5?cls:0,s=i<S.w?st:0,b=el('div');for(const [v,k] of [[s,'st'],[c,'cl']])if(v>.2){const e=el('i',v>=1?num(Math.round(v*2)/2):'',k);e.style.height=Math.min(v,mx)/mx*100+'%';b.append(e)}li.append(b,el('b',n));return li}))};
  function calc(){
    const V=S.s.filter(x=>S.m==='bat'||x[1]>0),bat=S.m==='bat',cls=S.h??auto();keep(K,S);
    for(const [i,v] of [['di2',S.d],['di3',S.w],['hc',cls]])if(document.activeElement!==$(i))$(i).value=v;$('hcn').hidden=bat;
    const ok=V.length>0&&!$('triat').hidden;$('res').hidden=!ok;$('buit').hidden=ok;$('pill').hidden=!ok;if(!ok)return;
    let amb,sense,part;
    if(bat){ // 3-4 h al dia preparant la selectivitat (J. Ballester); amb classe, estimació nostra
      const avg=V.reduce((a,x)=>a+x[2],0)/V.length;sense=3+(avg-1)/2;amb=sense*.6;const W=V.reduce((a,x)=>a+x[2]+1,0);part=V.map(x=>(x[2]+1)/W*amb*S.w);
    }else{ // Un crèdit: 25-30 h de feina segons costi. Quadrimestre de 19 setmanes; trimestre, 38/3
      const wk=tri()?38/3:19,L=V.map(x=>x[1]*[25,27.5,30][x[2]-1]/wk),T=L.reduce((a,b)=>a+b,0),st=Math.max(0,T-cls);amb=st/S.w;sense=T/S.w;part=L.map(x=>x/T*st);
    }
    const hh=x=>num(half(x))+' h';$('ra').textContent=hh(amb);$('rs').textContent=hh(sense);
    week($('wa1'),bat?6:cls/S.d,amb);week($('ws1'),0,sense);
    const tot=Math.round(bat?0:V.reduce((a,x)=>a+x[1]*[25,27.5,30][x[2]-1],0)/(tri()?38/3:19)),dd=n=>n===1?t('dia','día','day'):t('dies','días','days'),li=(a,b)=>{const e=el('li');e.append(el('span',a),el('b',b));return e};
    $('rat').textContent=bat?t('A més de les hores d’institut.','Además de las horas de instituto.','On top of your school hours.'):t(`A més de ${num(half(cls/S.d))} h de classe els dies que hi vas.`,`Además de ${num(half(cls/S.d))} h de clase los días que vas.`,`On top of ${num(half(cls/S.d))} h of class on the days you go.`);
    $('rst').textContent=t('Quan prepares exàmens o tens festa.','Cuando preparas exámenes o tienes fiesta.','When you’re preparing for exams or have a holiday.');
    $('eq').replaceChildren(...(bat?[li(t('Referència per preparar la selectivitat, segons quant et costen','Referencia para preparar la selectividad, según cuánto te cuestan','Reference for the entrance exams, depending on how hard your subjects are'),hh(sense)+t(' al dia',' al día',' a day')),li(t('Quan tens classe, en deixem un 60 %','Cuando tienes clase, dejamos un 60 %','When you have classes, we keep 60%'),hh(amb)+t(' al dia',' al día',' a day'))]
      :[li(t('Feina que donen aquests crèdits cada setmana','Trabajo que dan estos créditos cada semana','Work these credits mean each week'),tot+' h'),li(t('Menys les hores que ja fas a classe','Menos las horas que ya haces en clase','Minus the hours you already spend in class'),'− '+cls+' h'),li(t('Queda per estudiar pel teu compte','Queda para estudiar por tu cuenta','Left to study on your own'),Math.max(0,tot-cls)+' h'),li(t(`Repartit entre ${S.w} ${dd(S.w)}`,`Repartido entre ${S.w} ${dd(S.w)}`,`Spread over ${S.w} ${dd(S.w)}`),hh(amb)+t(' al dia',' al día',' a day')),li(t(`Si no tens classe, ${tot} h entre ${S.w} ${dd(S.w)}`,`Si no tienes clase, ${tot} h entre ${S.w} ${dd(S.w)}`,`Without classes, ${tot} h over ${S.w} ${dd(S.w)}`),hh(sense)+t(' al dia',' al día',' a day'))]));
    $('pill').textContent=t(`${hh(amb)} al dia amb classe · ${hh(sense)} sense`,`${hh(amb)} al día con clase · ${hh(sense)} sin`,`${hh(amb)} a day with classes · ${hh(sense)} without`);
    $('avis').textContent=sense>8||amb>6?t('És molta estona. Reparteix-ho en més dies, treu una assignatura o revisa els números.','Es mucho rato. Repártelo en más días, quita una asignatura o revisa los números.','That’s a lot. Spread it over more days, drop a subject or check the numbers.'):bat?t('Són hores a ull. Si avui en fas una, comença per fer-ne una i mitja.','Son horas a ojo. Si hoy haces una, empieza por hacer una y media.','These hours are a rough guide. If you do one today, start by doing one and a half.'):t('Són hores a ull, sobre el paper. Hi compten l’estudi, els treballs i les pràctiques de casa.','Son horas a ojo, sobre el papel. Cuentan el estudio, los trabajos y las prácticas de casa.','These hours are a rough guide, on paper. They include studying, assignments and practicals at home.');
    const mx=Math.max(...part);$('parts').replaceChildren(...V.map((x,i)=>[x,part[i],S.s.indexOf(x)]).sort((a,b)=>b[1]-a[1]).map(([x,p,k])=>{const li=el('li'),d=el('div'),b=el('i');d.append(el('span',x[0]||'…'),el('b',hh(p)));b.style.width=Math.max(4,p/mx*100)+'%';b.style.background=COL[k%8];li.append(d,b);return li}));
    const top=[...V].sort((a,b)=>b[2]-a[2]).slice(0,4).map(x=>[(x[0]||'…').slice(0,28),x[2]]),h=clamp(half(amb),1,8);$('fes').onclick=()=>keep('pla'+SUF,{i:'17:00',h,r:Math.floor(h*60*.17/5)*5,o:'classic',s:top});
  }
  ['uni','bat'].forEach(m=>$('n-'+m).addEventListener('click',()=>{if(S.m!==m){S.m=m;load();sel()}}));
  $('cu1').addEventListener('change',async()=>{S.u=$('cu1').value;S.g='';S.c=S.p=0;await get(S.u);if(S.u!==$('cu1').value)return;load();sel()});$('cu2').addEventListener('change',()=>{S.g=$('cu2').value;S.c=S.p=0;load();sel()});
  $('di2').addEventListener('input',()=>{const v=+$('di2').value;if($('di2').value!==''&&v>=1&&v<=6){S.d=v;calc()}});$('di3').addEventListener('input',()=>{const v=+$('di3').value;if($('di3').value!==''&&v>=1&&v<=7){S.w=v;calc()}});$('hc').addEventListener('input',()=>{const v=+$('hc').value;if($('hc').value!==''&&v>=0&&v<=40){S.h=v;calc()}});
  $('mes').addEventListener('click',()=>{S.s.push(['',6,2]);rows();all('#asg li').pop().querySelector('input').focus()});
  function goog(){$('goog').href='https://www.google.com/search?q='+encodeURIComponent(t('pla d’estudis assignatures crèdits ','plan de estudios asignaturas créditos ','syllabus subjects credits ')+($('fc').value.trim()+' '+$('fu').value.trim()).trim())}
  ['fu','fc'].forEach(i=>$(i).addEventListener('input',goog));
  // Llegeix línies com «Càlcul I 6», «Càlcul I (6 ECTS)» o «Càlcul I, 7,5 crèdits»
  $('llegeix').addEventListener('click',()=>{const L=$('enganxa').value.split(/\n/).map(l=>{const m=l.trim().match(/^(.*?)[\s,;:|(–-]+(\d{1,2}(?:[.,]\d)?)\s*(?:ects|cr[eèé]dit\w*|cr\.?)?\)?\.?$/i);return m&&m[1].trim()?[m[1].trim().slice(0,70),clamp(+m[2].replace(',','.'),1,30),2]:l.trim()?[l.trim().slice(0,70),6,2]:null}).filter(Boolean).slice(0,12);if(L.length){S.s=L;rows();$('asg').scrollIntoView({block:'center'})}});
  get(S.u).then(()=>{if(S.u&&S.u!=='x'&&S.g&&S.g!=='x'&&!deg()){S.g='';S.c=S.p=0}else if(deg()&&!cur()){S.c=S.p=0;load()}sel()});
}

// --- Compte enrere: el teu examen o la selectivitat, en directe ---
if($('pau')){
  const show=(o,big,txt)=>{o.replaceChildren(...(big?[el('b',big)]:[]),txt)},val=i=>$(i).value===''?NaN:+$(i).value;
  const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,now=new Date(),PAU=new Date(2027,5,1,9),qb=all('#qx button'),KE='examen',se=keep(KE)||{};
  if(PAU<now)qb[1].hidden=true;let sel1=se.v==='s'&&PAU>now?'s':'e';$('en').value=se.n||'';$('eh').value=se.h||'09:00';$('ex').min=iso(now);$('ex').value=se.d&&se.d>=iso(now)?se.d:iso(new Date(now.getFullYear(),now.getMonth(),now.getDate()+14,12));
  const fita=()=>{if(sel1==='s')return PAU;const [y,m,d]=$('ex').value.split('-').map(Number),[h,mi]=($('eh').value||'09:00').split(':').map(Number);return new Date(y,m-1,d,h,mi)};
  // Un enllaç compartit porta l'examen a l'adreça (#d=…&n=…): es mostra sense tocar el que cadascú té desat fins que ho canvia
  let visita=null;try{const q=new URLSearchParams(location.search.slice(1)+'&'+location.hash.slice(1)),d=q.get('d')||'';if(q.get('pau')&&PAU>now)visita='s';else if(/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(d)&&new Date(d)>now){visita='e';$('ex').value=d.slice(0,10);$('eh').value=d.slice(11);$('en').value=(q.get('n')||'').slice(0,40)}if(visita)sel1=visita}catch{}
  const U1=t([['dia','dies'],['hora','hores'],['minut','minuts'],['segon','segons']],[['día','días'],['hora','horas'],['minuto','minutos'],['segundo','segundos']],[['day','days'],['hour','hours'],['minute','minutes'],['second','seconds']]);
  const seg=()=>{const f=fita(),n=new Date(),ok=!isNaN(f)&&f>n;let D=0,r=0;if(ok){const a=new Date(n);D=Math.max(0,Math.round((Date.UTC(f.getFullYear(),f.getMonth(),f.getDate())-Date.UTC(n.getFullYear(),n.getMonth(),n.getDate()))/864e5));a.setDate(a.getDate()+D);if(a>f){D--;a.setDate(a.getDate()-1)}r=Math.floor((f-a)/1000)}
    [D,Math.floor(r/3600),Math.floor(r/60)%60,r%60].forEach((v,i)=>{const s=ok?String(v):'–';for(const q of ['q','g'])if($(q+i).textContent!==s)$(q+i).textContent=s;$('u'+i).textContent=$('v'+i).textContent=U1[i][v===1?0:1]});return ok?(f-n)/864e5:0};
  let EX=null;const exPinta=envia($('exw'),$('exm'),()=>EX);$('exg').addEventListener('click',ampla);
  const pau=()=>{const n=seg(),h=val('hd'),w=val('dw'),s=val('as');if(!visita)keep(KE,{...(keep(KE)||{}),v:sel1,n:$('en').value.trim(),d:$('ex').value,h:$('eh').value});press(qb,qb.find(b=>b.dataset.v===sel1));$('meu').hidden=sel1==='s';$('sele').hidden=sel1!=='s';
    const nom=$('en').value.trim(),D=Math.floor(n),falta=D<1?t('menys d’un dia','menos de un día','less than a day'):D===1?t('1 dia','1 día','1 day'):t(`${D} dies`,`${D} días`,`${D} days`),que=sel1==='s'?t('per a la selectivitat','para la selectividad','until the university entrance exams'):nom?t(`per a l’examen de ${nom}`,`para el examen de ${nom}`,`until the ${nom} exam`):t('per a l’examen','para el examen','until the exam');
    $('exw').hidden=$('exg').hidden=!n;
    const f=fita(),quan=n?f.toLocaleDateString(LOC,{weekday:'long',day:'numeric',month:'long'}):'',maj=x=>x&&x[0].toUpperCase()+x.slice(1),titol=sel1==='s'?t('Selectivitat 2027','Selectividad 2027','Entrance exams 2027'):nom?t(`Examen de ${nom}`,`Examen de ${nom}`,`${nom} exam`):t('El meu examen','Mi examen','My exam');$('gt').textContent=titol;$('gs').textContent=maj(quan);
    EX=n?{k:'hores',nom:t('compte-enrere','cuenta-atras','exam-countdown'),tit:titol,num:String(D<1?Math.max(1,Math.floor(n*24)):D),uni:D<1?t('hores','horas','hours'):D===1?t('dia','día','day'):t('dies','días','days'),txt:t(`${D<=1?'Queda':'Queden'} ${falta} ${que}. Qui s’hi posa avui?`,`${D<=1?'Queda':'Quedan'} ${falta} ${que}. ¿Quién se pone hoy?`,`${falta[0].toUpperCase()+falta.slice(1)} ${que}. Who’s studying today?`),url:sel1==='s'?aprop(t('selectivitat.html','selectividad.html','entrance-exams.html')):aprop(t('compte-enrere.html','cuenta-atras.html','exam-countdown.html'))+`#d=${$('ex').value}T${$('eh').value||'09:00'}`+(nom?'&n='+encodeURIComponent(nom):'')}:null;ampla.adreca(()=>sel1==='s'?['?pau=1',titol]:[`?d=${$('ex').value}T${$('eh').value||'09:00'}`+(nom?'#n='+encodeURIComponent(nom):''),titol]);exPinta();
    if(!n)return show($('outp'),'',t('Posa un dia i una hora que encara no hagin passat.','Pon un día y una hora que aún no hayan pasado.','Choose a day and time that haven’t passed yet.'));if(!(h>0&&w>=1&&w<=7&&s>=1))return;
    const tot=Math.max(1,Math.round(n/7*w*h));show($('outp'),tot.toLocaleString(LOC)+(tot===1?t(' hora d’estudi',' hora de estudio',' hour of study'):t(' hores d’estudi',' horas de estudio',' hours of study')),s>1?t(`Unes ${num(Math.round(tot/s*2)/2)} hores per assignatura.`,`Unas ${num(Math.round(tot/s*2)/2)} horas por asignatura.`,`About ${num(Math.round(tot/s*2)/2)} hours per subject.`):t(`Si estudies ${h} h al dia, ${w} dies per setmana.`,`Si estudias ${h} h al día, ${w} días por semana.`,`If you study ${h} h a day, ${w} days a week.`))};
  qb.forEach(b=>b.addEventListener('click',()=>{sel1=b.dataset.v;visita=null;pau()}));['en','ex','eh'].forEach(i=>$(i).addEventListener('input',()=>visita=null));['en','ex','eh','hd','dw','as'].forEach(i=>$(i).addEventListener('input',pau));pau();setInterval(()=>{if(!document.hidden)seg()},1000);if(visita)ampla();

}

// --- Compte enrere de la selectivitat. Cada any cal canviar SELE: l'inici de la convocatòria ordinària i de l'extraordinària ---
if($('fins')){
  const SELE=[new Date(2027,5,1,9),new Date(2027,6,6,9)],U=t([['setmana','setmanes'],['dia','dies'],['hora','hores'],['minut','minuts'],['segon','segons']],[['semana','semanas'],['día','días'],['hora','horas'],['minuto','minutos'],['segundo','segundos']],[['week','weeks'],['day','days'],['hour','hours'],['minute','minutes'],['second','seconds']]);
  const dia=(d,o)=>d.toLocaleDateString(LOC,{day:'numeric',month:'long',...o}),DM=d=>Date.UTC(d.getFullYear(),d.getMonth(),d.getDate());let fi,D=-1,EX=null;
  const pinta=envia($('exw'),$('exm'),()=>EX),tit=()=>fi>SELE[0]?t('Selectivitat extraordinària 2027','Selectividad extraordinaria 2027','2027 entrance exam resits'):t('Selectivitat 2027','Selectividad 2027','Entrance exams 2027');
  const text=()=>{const q=dia(fi,{weekday:'long'}).replace(',',''),ex=fi>SELE[0];
    if(ex)$('fq').textContent=t(`La convocatòria extraordinària comença el ${q}.`,`La convocatoria extraordinaria empieza el ${q}.`,`The resits start on ${q}.`);
    $('ft').hidden=D<7;$('ft').textContent=t(`En total, ${D} dies.`,`En total, ${D} días.`,`${D} days in total.`);
    $('gt').textContent=tit();$('gs').textContent=q[0].toUpperCase()+q.slice(1);
    const h=D<1?Math.max(1,Math.floor((fi-new Date())/36e5)):0,n=h||D,u=U[h?2:1][n===1?0:1];
    EX={k:'selectivitat',nom:t('selectivitat','selectividad','entrance-exams'),tit:t('Queden per a la selectivitat','Quedan para la selectividad','Until the entrance exams'),num:String(n),uni:u,txt:t(`${n===1?'Queda':'Queden'} ${n} ${u} per a la selectivitat. Qui s’hi posa avui?`,`${n===1?'Queda':'Quedan'} ${n} ${u} para la selectividad. ¿Quién se pone hoy?`,`${n} ${u} until the entrance exams. Who’s studying today?`),url:document.querySelector('link[rel=canonical]').href};pinta()};
  const seg=()=>{const n=new Date(),f=SELE.find(d=>d>n);
    if(!f){$('fins').querySelector('.enrere').hidden=$('ft').hidden=$('fh').hidden=$('exg').parentNode.hidden=true;$('fq').textContent=t('La selectivitat 2027 ja ha passat. Quan surtin les dates del 2028, les posarem aquí.','La selectividad 2027 ya ha pasado. Cuando salgan las fechas de 2028, las pondremos aquí.','The 2027 entrance exams are over. We’ll add the 2028 dates here once they’re out.');return}
    // dies sencers de calendari, perquè el canvi d'hora del març no hi compti
    let d=Math.round((DM(f)-DM(n))/864e5);const a=new Date(n);a.setDate(a.getDate()+d);if(a>f){d--;a.setDate(a.getDate()-1)}const r=Math.floor((f-a)/1000);
    [Math.floor(d/7),d%7,Math.floor(r/3600),Math.floor(r/60)%60,r%60].forEach((v,i)=>{const s=String(v);for(const q of 'qg')if($(q+i).textContent!==s)$(q+i).textContent=s;$('u'+i).textContent=$('v'+i).textContent=U[i][v===1?0:1]});
    if(f!==fi||d!==D){fi=f;D=d;text();all('[data-abans]').forEach(e=>{const x=new Date(f);x.setDate(x.getDate()-e.dataset.abans);e.textContent=dia(x)})}};
  seg();setInterval(()=>{if(!document.hidden)seg()},1000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)seg()});
  if(fi){$('exg').addEventListener('click',ampla);ampla.adreca(()=>['?gran=1',tit()]);if(/[?&]gran=1/.test(location.search))ampla()}
}

// --- Cronòmetre curt, estat d'ànim, excuses i llistes ---
if($('clock')){
  const M=t({
    inici:['No saps per on començar','La tasca és massa vaga. «Estudiar història» no es pot fer; «llegir la pàgina 40 i escriure tres idees» sí.','Escriu en un paper el primer pas, tan petit que faci riure. Obre la llibreta per aquella pàgina.',2],
    molt:['Se’t fa una muntanya','Mires tot el temari de cop i el cap et diu que fugis. És normal: ningú no estudia un temari, s’estudia una pàgina.','Tapa la resta. Tria un sol apartat i oblida’t de tots els altres fins que soni el temps.',10],
    cansat:['Estàs cansat','Si has dormit poc, forçar tres hores no surt a compte. Fes el mínim i ves a dormir d’hora.','Aixeca’t, beu aigua i fes només una cosa mecànica: passar apunts en net, fer targetes o repassar vocabulari.',10],
    avorrit:['T’avorreix','Llegir i rellegir fa venir son a qualsevol. Canvia la manera, no el tema.','Tanca els apunts i escriu tot el que recordis del tema. Després obre’ls i mira què t’has deixat.',10],
    mobil:['El mòbil et guanya','No és que tinguis poca voluntat: està fet per guanyar-te. No hi lluitis, allunya’l.','Porta’l a una altra habitació ara mateix. Si no pots, notificacions fora i al fons de la motxilla.',25],
    por:['Tens por de no aprovar','Quan una cosa espanta, el cap busca qualsevol excusa per no mirar-la. Mirar-la una estona la fa més petita.','Fes un exercici d’un examen antic, amb els apunts al costat. No compta per a nota: només és per veure com és.',10]
  },{
    inici:['No sabes por dónde empezar','La tarea es demasiado vaga. «Estudiar historia» no se puede hacer; «leer la página 40 y escribir tres ideas» sí.','Escribe en un papel el primer paso, tan pequeño que dé risa. Abre la libreta por esa página.',2],
    molt:['Se te hace una montaña','Miras todo el temario de golpe y la cabeza te dice que huyas. Es normal: nadie estudia un temario, se estudia una página.','Tapa el resto. Elige un solo apartado y olvídate de los demás hasta que suene el tiempo.',10],
    cansat:['Estás cansado','Si has dormido poco, forzar tres horas no sale a cuenta. Haz lo mínimo y vete a dormir pronto.','Levántate, bebe agua y haz solo algo mecánico: pasar apuntes a limpio, hacer tarjetas o repasar vocabulario.',10],
    avorrit:['Te aburre','Leer y releer da sueño a cualquiera. Cambia la manera, no el tema.','Cierra los apuntes y escribe todo lo que recuerdes del tema. Luego ábrelos y mira qué te has dejado.',10],
    mobil:['El móvil te gana','No es que tengas poca voluntad: está hecho para ganarte. No luches, aléjalo.','Llévalo a otra habitación ahora mismo. Si no puedes, notificaciones fuera y al fondo de la mochila.',25],
    por:['Tienes miedo de no aprobar','Cuando algo asusta, la cabeza busca cualquier excusa para no mirarlo. Mirarlo un rato lo hace más pequeño.','Haz un ejercicio de un examen antiguo, con los apuntes al lado. No cuenta para nota: solo es para ver cómo es.',10]
  },{inici:['You don’t know where to start','The task is too vague. You can’t do “study history”; you can do “read page 40 and write three ideas”.','Write the first step on paper, so small it’s almost funny. Open your notebook at that page.',2],molt:['It feels like a mountain','You’re looking at the whole syllabus at once and your head tells you to run. That’s normal: nobody studies a syllabus, you study a page.','Cover the rest. Choose just one section and forget the others until the time is up.',10],cansat:['You’re tired','If you’ve slept badly, forcing three hours isn’t worth it. Do the minimum and go to bed early.','Stand up, drink some water and do just one mechanical thing: write up notes, make flashcards or review vocabulary.',10],avorrit:['You’re bored','Reading and rereading makes anyone sleepy. Change the method, not the topic.','Close your notes and write down everything you remember. Then open them and see what you missed.',10],mobil:['Your phone is winning','It’s not that you lack willpower: it’s built to beat you. Don’t fight it, move it away.','Take it to another room right now. If you can’t, turn off notifications and put it at the bottom of your bag.',25],por:['You’re scared of failing','When something is scary, your head looks for any excuse not to face it. Looking at it for a while makes it smaller.','Do one exercise from an old exam, with your notes beside you. It doesn’t count: it’s just to see what it’s like.',10]});
  const ms=all('#mins button'),mini=$('mini'),title=document.title,fmt=s=>`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;let left=600,end=0,iv=null,goal=600;
  const paint=()=>{$('clock').textContent=fmt(left);$('fill').style.transform=`scaleX(${1-left/goal})`;document.title=iv?fmt(left)+' · Octopus':title;$('run').textContent=iv?t('Pausa','Pausa','Pause'):left===0?t('10 minuts més','10 minutos más','10 more minutes'):left<goal?t('Continua','Sigue','Continue'):t('Comença','Empieza','Start')};
  const talk=()=>{const p=1-left/goal;$('say').textContent=left===0?t('Fet. El més difícil ja ho has passat. Pares aquí o en fem deu més?','Hecho. Lo más difícil ya ha pasado. ¿Paras aquí o hacemos diez más?','Done. The hardest part is over. Stop here, or ten more?'):!iv?(p?t('En pausa. T’espero, però no gaire.','En pausa. Te espero, pero no mucho.','Paused. I’ll wait, but not for long.'):t('Quan el posis en marxa, no toquis res més que els apunts.','Cuando lo pongas en marcha, no toques nada más que los apuntes.','Once you start it, don’t touch anything but your notes.')):p<.25?t('Ja hi ets. Ara no miris el rellotge.','Ya estás. Ahora no mires el reloj.','You’re in. Now don’t look at the clock.'):p<.6?t('Vas bé. Si et ve al cap una altra cosa, apunta-la i segueix.','Vas bien. Si te viene otra cosa a la cabeza, apúntala y sigue.','You’re doing well. If something else comes to mind, write it down and carry on.'):t('Queda poc. Acaba el que tens a mitges.','Queda poco. Acaba lo que tienes a medias.','Not long now. Finish what you’re halfway through.')};
  const stop=()=>{clearInterval(iv);iv=null},tick=()=>{left=Math.max(0,Math.round((end-Date.now())/1000));if(!left){stop()}paint();talk()};
  const start=()=>{end=Date.now()+left*1000;clearInterval(iv);iv=setInterval(tick,250);tick()};
  const set=m=>{stop();goal=left=m*60;press(ms,ms.find(b=>+b.dataset.m===m)||null);paint();talk()};
  ms.forEach(b=>b.addEventListener('click',()=>set(+b.dataset.m)));$('run').addEventListener('click',()=>{if(iv){stop();paint();talk()}else{if(left===0)set(10);start()}});set(10);
  if($('mood')){
    const bs=all('#mood button'),idle=on=>{mini.hidden=on;$('run').hidden=on;$('ago').hidden=!on};
    const pick=b=>{press(bs,b);const [a,w,d,m]=M[b.dataset.v];$('ah').textContent=a;$('aw').textContent=w;$('ad').textContent=d;$('ago').textContent=t(`Posa ${m} minuts i comença`,`Pon ${m} minutos y empieza`,`Set ${m} minutes and start`);$('ago').dataset.m=m;stop();paint();idle(true)};
    bs.forEach(b=>b.addEventListener('click',()=>pick(b)));pick(bs[0]);$('ago').addEventListener('click',()=>{set(+$('ago').dataset.m);start();idle(false);$('run').focus({preventScroll:true})});
  }
}
// --- Temporitzador d'estudi: compta amb l'hora real, així no s'atura amb la pantalla bloquejada ni en una altra pestanya ---
if($('roda')){
  const bs=all('#tria button'),K='temp',T=document.title,sec=$('crono'),fmt=s=>`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`,hora=ms=>new Date(ms).toLocaleTimeString(LOC,{hour:'2-digit',minute:'2-digit'});
  let min=10,left=600,end=0,iv=null,ac=null,fi=0;
  const SAY=t([['Ja hi ets. Ara no miris el rellotge.','Mòbil a la taula, ulls als apunts.'],['Vas bé. Si et ve una altra cosa al cap, apunta-la i segueix.','No toquis res. Això ja rutlla.'],['Ja has passat la meitat.','Més de la meitat. El pop està orgullós.'],['Queda poc. Acaba el que tens a mitges.','Última empenta.']],[['Ya estás. Ahora no mires el reloj.','Móvil en la mesa, ojos en los apuntes.'],['Vas bien. Si te viene otra cosa a la cabeza, apúntala y sigue.','No toques nada. Esto ya funciona.'],['Ya has pasado la mitad.','Más de la mitad. El pulpo está orgulloso.'],['Queda poco. Acaba lo que tienes a medias.','Último empujón.']],[['You’re in. Now don’t look at the clock.','Phone on the table, eyes on your notes.'],['You’re doing well. If something else comes to mind, write it down and carry on.','Don’t touch anything. It’s working.'],['You’re past halfway.','More than half. The octopus is proud.'],['Not long now. Finish what you’re halfway through.','One last push.']]);
  const lock=()=>encesa('temp',1),free=()=>encesa('temp',0);
  const so=()=>{try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume()}catch{}},toca=()=>{try{[0,.35,.7,1.4,1.75,2.1].forEach((d,i)=>{const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+d;o.frequency.value=[660,784,988][i%3];o.connect(g).connect(ac.destination);g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(.35,s+.02);g.gain.exponentialRampToValueAtTime(.0001,s+.32);o.start(s);o.stop(s+.34)})}catch{}if(navigator.vibrate)navigator.vibrate([300,150,300])};
  const paint=()=>{const g=min*60,p=1-left/g,mig=left<g&&left>0;$('th0').textContent=fmt(left);$('tv').style.strokeDashoffset=100*p;$('tf').textContent=fi?t('Temps!','¡Tiempo!','Time’s up!'):iv?t('Acabes a les ','Acabas a las ','You finish at ')+hora(end):mig?t('En pausa','En pausa','Paused'):t('minuts','minutos','minutes');
    sec.classList.toggle('on',!!iv);sec.classList.toggle('fi',!!fi);$('tgo').textContent=iv?t('Pausa','Pausa','Pause'):fi?t('Una altra ronda','Otra ronda','Another round'):mig?t('Continua','Sigue','Continue'):t('Comença','Empieza','Start');$('tno').hidden=!mig;$('gn').textContent=fmt(left);$('gl').style.width=100*left/g+'%';$('gt').textContent=$('tf').textContent;$('ggo').textContent=$('tgo').textContent;document.title=iv?fmt(left)+' · Octopus':fi?t('Temps! · Octopus','¡Tiempo! · Octopus','Time’s up! · Octopus'):T;
    const s=fi?(Date.now()-fi>9e4?t(`Fet! Has acabat a les ${hora(fi)}.`,`¡Hecho! Has acabado a las ${hora(fi)}.`,`Done! You finished at ${hora(fi)}.`):t(`Fet! ${min} minuts d’estudi. Aixeca’t, beu aigua i decideix si en vols més.`,`¡Hecho! ${min} minutos de estudio. Levántate, bebe agua y decide si quieres más.`,`Done! ${min} minutes of study. Stand up, drink some water and decide if you want more.`)):iv?SAY[Math.min(3,Math.floor(p*4))][min>10&&Math.floor(p*8)%2]:mig?t('En pausa. T’espero, però no gaire.','En pausa. Te espero, pero no mucho.','Paused. I’ll wait, but not for long.'):'';if($('tsay').textContent!==s)$('tsay').textContent=$('gs').textContent=s;
    $('tmh').textContent=fi?t('En vols més? Ara, amb els teus amics','¿Quieres más? Ahora, con tus amigos','Want more? Now, with your friends'):t('Vols estudiar més estona?','¿Quieres estudiar más rato?','Want to study for longer?')};
  const desa=()=>keep(K,iv?{m:min,e:end}:left<min*60&&left>0?{m:min,l:left}:null),stop=()=>{clearInterval(iv);iv=null;free()};
  const tick=()=>{left=Math.max(0,Math.ceil((end-Date.now())/1000));if(!left&&iv){stop();fi=end;desa();if(Date.now()-end<6e4)toca();say(t('Temps!','¡Tiempo!','Time’s up!'))}paint()};
  const go=()=>{fi=0;end=Date.now()+left*1000;clearInterval(iv);iv=setInterval(tick,250);lock();desa();tick()},set=m=>{stop();fi=0;min=m;left=m*60;press(bs,bs.find(b=>+b.dataset.m===m));desa();paint();tPinta()};
  const tPinta=envia($('tsd'),$('tsm'),()=>({k:'ganes',nom:t(`temporitzador-${min}`,`temporizador-${min}`,`study-timer-${min}`),rod:1,tit:t(`Estudiem ${min} minuts?`,`¿Estudiamos ${min} minutos?`,`Shall we study for ${min} minutes?`),num:fmt(min*60),uni:t('minuts','minutos','minutes'),txt:t(`Estudiem ${min} minuts? Jo m’hi poso. Obre el temporitzador i comença:`,`¿Estudiamos ${min} minutos? Yo me pongo. Abre el temporizador y empieza:`,`Shall we study for ${min} minutes? I’m starting. Open the timer and go:`),url:aprop(t(`temporitzador-${min}.html`,`temporizador-${min}.html`,`study-timer-${min}.html`))}));
  $('tgr').addEventListener('click',ampla);$('ggo').addEventListener('click',()=>$('tgo').click());
  bs.forEach(b=>b.addEventListener('click',()=>set(+b.dataset.m)));$('tno').addEventListener('click',()=>set(min));
  $('tgo').addEventListener('click',()=>{so();if(iv){tick();if(iv){stop();desa();paint()}}else{if(!left)left=min*60;go()}});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&iv){tick();lock()}});
  const v=keep(K);set(v&&[10,30,60].includes(v.m)?v.m:10);if(v&&v.e){end=v.e;if(end>Date.now()){left=Math.ceil((end-Date.now())/1000);if(left<=min*60)go();else set(min)}else if(Date.now()-end<36e5){left=0;fi=end;paint()}}else if(v&&v.l>0&&v.l<min*60){left=v.l;desa();paint()}
  ampla.adreca(()=>['?temps='+min,t('Temporitzador','Temporizador','Timer')]);
  const q=+((location.search+location.hash).match(/[?#]temps=(10|30|60)\b/)||[])[1];if(q){if(!iv&&!(left<min*60&&min===q))set(q);$('crono').scrollIntoView({behavior:'instant'});ampla()}  // enllaç compartit
}

// --- Motivació ---
if($('tela')){
  const cv=$('tela'),x=cv.getContext('2d'),gb=all('#galeria button'),up=document.body.dataset.up,lletra={},imatge={};let q=0,file=null,job=0;
  const pic=u=>new Promise((r,e)=>{const i=new Image();i.onload=()=>r(i);i.onerror=e;i.src=u});
  const mostra=()=>{const me=++job,D=FONS[q],txt=$('fr').value.trim(),L=txt?linies(txt):D[LL];file=null;
    lletra[D.f]??=new FontFace('f-'+D.f,`url(${up}${D.f==='sora'?'assets/sora':'fons/'+D.f}.woff2)`,D.f==='sora'?{weight:'100 800'}:{}).load().then(f=>document.fonts.add(f)).catch(()=>{delete lletra[D.f]});
    imatge[D.id]??=pic(`${up}fons/${D.id}.webp`).catch(()=>{delete imatge[D.id]});
    return Promise.all([imatge[D.id],lletra[D.f]]).then(([im])=>{if(me!==job)return;pintaFons(x,D,L,im);document.querySelector('.tela span').style.color=D.c[0];if(!im)return $('desat').textContent=t('No s’ha pogut carregar. Mira la connexió i torna a triar el fons.','No se ha podido cargar. Mira la conexión y vuelve a elegir el fondo.','It couldn’t load. Check your connection and choose the wallpaper again.');
      setTimeout(()=>me===job&&cv.toBlob(b=>{if(b&&me===job)file=new File([b],`octopus-${D.id}.png`,{type:'image/png'})},'image/png'),250)})};
  gb.forEach((b,i)=>b.addEventListener('click',()=>{q=i;press(gb,b);mostra();const r=$('mostra').getBoundingClientRect();if(r.top<0||r.bottom>innerHeight+120)$('mostra').scrollIntoView({behavior:calm?'auto':'smooth',block:'center'})}));
  $('fr').addEventListener('input',mostra);
  new IntersectionObserver((e,o)=>{if(e.some(v=>v.isIntersecting)){o.disconnect();mostra()}},{rootMargin:'700px'}).observe($('mostra'));
  $('desa').addEventListener('click',async()=>{const msg=s=>$('desat').textContent=s;if(!file)return msg(t('Un segon, que l’estic pintant. Torna-ho a prémer.','Un segundo, que lo estoy pintando. Vuelve a pulsar.','One second, I’m still painting it. Tap again.'));
    if(matchMedia('(pointer:coarse)').matches&&navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file]});msg(t('Si l’has desat, posa’l des de les fotos: Compartir, Fons de pantalla.','Si lo has guardado, ponlo desde las fotos: Compartir, Fondo de pantalla.','If you saved it, set it from Photos: Share, Use as Wallpaper.'));return}catch(e){if(e.name==='AbortError')return}}
    const a=el('a'),u=URL.createObjectURL(file);a.href=u;a.download=file.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),9e3);msg(t('Desat a les descàrregues.','Guardado en las descargas.','Saved to your downloads.'))});

}
}
