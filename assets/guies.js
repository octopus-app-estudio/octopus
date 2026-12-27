// Fons de pantalla: un disseny per frase. Cada imatge (fons/<id>.webp) porta els tentacles amb transparència; el color i la lletra es pinten aquí.
// b: colors del fons, de dalt a baix · f: lletra · c: color del text i color de la segona frase (les línies que comencen per *) · k: caixa [esquerra, dalt, ample, alt] · m: mida màxima
const FONS=[
  {id:'mica',b:['#fbcfca','#f3a9a4'],f:'instrument',c:['#5e1422','#c22f45'],k:[80,740,1020,860],m:290,lh:.94,e:-.04,ca:['Avui','una mica.','*Demà','*una altra.'],es:['Hoy','un poco.','*Mañana','*otro.']},
  {id:'llegeixes',b:['#7ad6c5','#48b09c'],f:'sora',w:800,c:['#10201d','#ffffff'],k:[90,760,1000,760],m:215,lh:.98,e:-.05,ca:['Si llegeixes','això,','*no estàs','*estudiant.'],es:['Si lees','esto,','*no estás','*estudiando.']},
  {id:'deu',b:['#ffd75e','#ffc531'],f:'dela',c:['#0a4f46','#0a4f46'],k:[90,770,1000,520],m:250,lh:1.02,e:-.03,a:'c',ca:['Deu minuts.','*Després ja veurem.'],es:['Diez minutos.','*Luego ya veremos.']},
  {id:'mobil',b:['#07110f','#12302b'],f:'syne',c:['#ffffff','#4be3d1'],k:[110,960,960,640],m:210,lh:1,e:-.03,ca:['Deixa','el mòbil','*i torna','*als apunts.'],es:['Deja','el móvil','*y vuelve a','*los apuntes.']},
  {id:'sofa',b:['#f6eedd','#efe2c8'],f:'anton',u:1,c:['#14302b','#e8604c'],k:[80,740,1020,900],m:330,lh:1.08,e:-.01,fit:1,ca:['El sofà','no marxa.','*L’examen,','*tampoc.'],es:['El sofá','no se va.','*El examen,','*tampoco.']},
  {id:'mirant',b:['#020606','#071614'],f:'sora',w:300,c:['#d8fff8','#4be3d1'],k:[100,800,980,560],m:150,lh:1.12,e:-.05,a:'c',ca:['El teu jo de demà','*t’està mirant.'],es:['Tu yo de mañana','*te está mirando.']},
  {id:'ganes',b:['#090d1f','#1b1440'],f:'unbounded',c:['#ffffff','#a9b8ff'],k:[90,760,1000,720],m:170,lh:1.08,e:-.05,ca:['No cal','tenir-ne ganes.','*Cal','*començar.'],es:['No hace falta','tener ganas.','*Hace falta','*empezar.']},
  {id:'menys',b:['#bcaafb','#9c86f0'],f:'bagel',c:['#24157a','#ffffff'],k:[90,760,1000,760],m:260,lh:.98,e:-.02,ca:['Un tema','menys','*és un tema','*menys.'],es:['Un tema','menos','*es un tema','*menos.']},
  {id:'pagina',b:['#fbf9f2','#f3efe2'],q:'#cfe3ee',f:'caveat',c:['#14302b','#e8604c'],k:[130,770,950,760],m:260,lh:.92,e:-.02,r:-4,ca:['Primer','una pàgina.','*Després,','*la resta.'],es:['Primero','una página.','*Luego,','*el resto.']},
  {id:'aqui',b:['#0f6657','#0a4a40'],f:'archivo',c:['#ffffff','#ffffff'],k:[90,860,1000,800],m:330,lh:.96,e:-.05,a:'c',ca:['Què','hi fas,','aquí?'],es:['¿Qué','haces','aquí?']},
  {id:'juny',b:['#ffd27a','#ff8f5a'],sol:['#ff5f57',590,1620,430],f:'shrikhand',c:['#2a1440','#2a1440'],k:[90,760,1000,560],m:290,lh:1.2,e:.012,a:'c',ca:['El juny','arriba igual.'],es:['Junio','llega igual.']},
  {id:'amics',b:['#0c1a1c','#16342e'],f:'bagel',c:['#ffffff','#ffcf5a'],k:[90,740,1000,800],m:250,lh:1,e:-.02,ca:['Els teus','amics','*ja han','*començat.'],es:['Tus','amigos','*ya han','*empezado.']}];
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
const $=i=>document.getElementById(i),all=(s,r=document)=>[...r.querySelectorAll(s)],es=document.documentElement.lang==='es',t=(c,e)=>es?e:c;
const el=(n,txt,cls)=>{const e=document.createElement(n);if(txt!=null)e.textContent=txt;if(cls)e.className=cls;return e};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,num=n=>n.toLocaleString(es?'es-ES':'ca-ES',{maximumFractionDigits:1});
const press=(bs,b)=>bs.forEach(x=>x.setAttribute('aria-pressed',x===b));
const keep=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem('octopus-'+k));localStorage.setItem('octopus-'+k,JSON.stringify(v))}catch{return null}};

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
  try{await navigator.clipboard.writeText($(b.dataset.copy).dataset.text||$(b.dataset.copy).textContent);b.textContent=t('Copiat','Copiado')}catch{b.textContent=t("Selecciona el text i copia'l",'Selecciona el texto y cópialo')}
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
const envia=(b,m,fes)=>{let fitxer=null,torn=0,tm;const pinta=()=>{clearTimeout(tm);fitxer=null;const n=++torn;tm=setTimeout(async()=>{const D=fes();if(!D)return;try{const c=await cartell(D),f=await new Promise(r=>c.toBlob(r,'image/png'));if(f&&n===torn)fitxer=new File([f],`octopus-${D.nom}.png`,{type:'image/png'})}catch{}},350)};
  b.addEventListener('click',async()=>{const D=fes();if(!D)return;const txt=D.txt+'\n'+D.url;m.textContent='';
    if(matchMedia('(pointer:coarse)').matches&&navigator.share){try{await navigator.share(fitxer&&navigator.canShare&&navigator.canShare({files:[fitxer]})?{files:[fitxer],text:txt}:{text:txt});return}catch(e){if(e.name==='AbortError')return}}
    const w=open('https://wa.me/?text='+encodeURIComponent(txt),'_blank');if(w)w.opener=null;else try{await navigator.clipboard.writeText(txt);m.textContent=t('Copiat. Enganxa-ho on vulguis.','Copiado. Pégalo donde quieras.')}catch{}});return pinta};
const aprop=p=>new URL(p,location.href).href;

const wapp=(a,txt)=>{a.href='https://wa.me/?text='+encodeURIComponent(txt+'\n'+document.querySelector('link[rel=canonical]').href)};
all('.stp').forEach(s=>{const i=s.querySelector('input');s.addEventListener('click',e=>{const d=+(e.target.dataset||{}).d;if(!d)return;i.value=Math.min(+i.max,Math.max(+i.min,(+i.value||0)+d));i.dispatchEvent(new Event('input'))});i.addEventListener('blur',()=>{const v=Math.min(+i.max,Math.max(+i.min,Math.round(+i.value)||+i.min));if(String(v)!==i.value){i.value=v;i.dispatchEvent(new Event('input'))}})});

// --- Planificador ---
if($('pla')){
  const COL=TONS,K='pla'+(es?'-es':''),clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),hm=m=>`${String(Math.floor(m/60)%24).padStart(2,'0')}:${String(Math.round(m)%60).padStart(2,'0')}`;
  const dur=m=>{const h=Math.floor(m/60),r=Math.round(m%60);return h?(r?`${h} h ${r} min`:`${h} h`):`${r} min`};
  const QUICK=t(['Mates','Llengua','Història','Anglès','Física','Química','Biologia','Economia','Filosofia'],['Mates','Lengua','Historia','Inglés','Física','Química','Biología','Economía','Filosofía']);
  const OPT={
    sprint:t(['Esprints','Blocs curts i molts descansos. Va bé si et costa arrencar o et distreus de seguida.'],['Esprints','Bloques cortos y muchos descansos. Va bien si te cuesta arrancar o te distraes enseguida.']),
    classic:t(['Clàssic','Blocs d’uns 50 minuts, com una classe. Si dubtes, comença per aquest.'],['Clásico','Bloques de unos 50 minutos, como una clase. Si dudas, empieza por este.']),
    llarg:t(['Immersió','Pocs blocs llargs i un descans de veritat. Per a problemes, treballs o temes que demanen fil.'],['Inmersión','Pocos bloques largos y un descanso de verdad. Para problemas, trabajos o temas que piden hilo.']),
    baixa:t(['De més a menys','Comences amb el bloc més llarg i cada vegada són més curts. Per quan arribes fresc i acabes mort.'],['De más a menos','Empiezas con el bloque más largo y cada vez son más cortos. Para cuando llegas fresco y acabas muerto.']),
    tirada:t(['D’una tirada','Sense descansos: estudies el mateix i acabes abans. Millor només si és poca estona.'],['De un tirón','Sin descansos: estudias lo mismo y acabas antes. Mejor solo si es poco rato.'])};
  const def={i:'17:00',h:3,r:30,o:'classic',s:t([['Mates',3],['Història',2],['Anglès',1]],[['Mates',3],['Historia',2],['Inglés',1]])};
  const ok=x=>x&&/^\d\d:\d\d$/.test(x.i)&&x.h>=1&&x.h<=8&&x.r>=0&&OPT[x.o]&&Array.isArray(x.s)&&x.s.length&&x.s.length<=6&&x.s.every(y=>Array.isArray(y)&&typeof y[0]==='string'&&[1,2,3].includes(y[1]));
  // Un pla compartit arriba a l'adreça: #pla=17:00;3;30;classic;Mates~3;Història~2
  let shared=null;const mh=location.hash.match(/^#pla=(.+)$/);
  if(mh)try{const q=mh[1].split(';').map(decodeURIComponent),x={i:q[0],h:+q[1],r:+q[2],o:q[3],s:q.slice(4,10).map(y=>[y.slice(0,-2).slice(0,28),+y.slice(-1)])};if(ok(x))shared=x}catch{}
  const old=keep(K),S=shared||(ok(old)?old:def);let segs=[],live=null,iv=null,ac=null,last=-1;
  const hash=()=>'#pla='+[S.i,S.h,S.r,S.o,...S.s.map(x=>(x[0].trim()||t('Estudi','Estudio'))+'~'+x[1])].map(encodeURIComponent).join(';');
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
  const end=g=>{const l=g[g.length-1];return l[0]+l[1]},start=()=>{const [h,m]=S.i.split(':').map(Number);return h*60+m},name=i=>S.s[i][0].trim()||t('Estudi','Estudio');
  const NS='http://www.w3.org/2000/svg';
  function ring(){
    const T=end(segs),g=$('ring');g.replaceChildren(...segs.map(([a,m,s],i)=>{const c=document.createElementNS(NS,'circle');for(const [k,v] of Object.entries({cx:200,cy:200,r:s<0?160:160,fill:'none','stroke-width':s<0?14:54,stroke:s<0?MIG:COL[s],pathLength:T,'stroke-dasharray':`${Math.max(.1,m-T*.006)} ${T}`,'stroke-dashoffset':-a}))c.setAttribute(k,v);c.dataset.i=i;return c}));
    if(!calm)g.animate([{transform:'rotate(-140deg) scale(.9)',opacity:.2},{transform:'rotate(-90deg) scale(1)',opacity:1}],{duration:650,easing:'cubic-bezier(.2,1.2,.4,1)'});
  }
  function centre(){
    const T=end(segs),st=segs.filter(x=>x[2]>=0).reduce((a,x)=>a+x[1],0);
    if(!live){$('c1').textContent=t('Acabes a les','Acabas a las');$('c2').textContent=hm(start()+T);$('c3').textContent=t(`${dur(st)} d’estudi`,`${dur(st)} de estudio`)+(T>st?t(` i ${dur(T-st)} de descans`,` y ${dur(T-st)} de descanso`):'');return}
  }
  function list(){
    const b=live?live.base:start();$('tl').replaceChildren(...segs.map(([a,m,s],i)=>{const li=el('li',null,s<0?'r':''),d=el('div');if(s>=0)d.style.background=COL[s];d.append(el('b',s<0?t('Descans','Descanso'):name(s)),el('span',`${m} min`));li.append(el('time',hm(b+a)),d);return li}));
    const T=end(segs);$('fi').textContent=S.o==='tirada'&&S.r>0?t(`A les ${hm(b+T)} has acabat. Et queden ${dur(Math.min(S.r,S.h*24))} lliures.`,`A las ${hm(b+T)} has acabado. Te quedan ${dur(Math.min(S.r,S.h*24))} libres.`):t(`A les ${hm(b+T)}, tanca els apunts. Ja n’hi ha prou per avui.`,`A las ${hm(b+T)}, cierra los apuntes. Ya está bien por hoy.`);
  }
  function text(){
    const b=start(),L=segs.map(([a,m,s])=>`${hm(b+a)} ${s<0?t('Descans','Descanso'):name(s)} (${m} min)`);
    const url=document.querySelector('link[rel=canonical]').href+hash();
    return t(`Pla per estudiar avui (${OPT[S.o][0]}):`,`Plan para estudiar hoy (${OPT[S.o][0]}):`)+'\n'+L.join('\n')+'\n\n'+t('T’hi apuntes? Obre’l aquí i comencem alhora: ','¿Te apuntas? Ábrelo aquí y empezamos a la vez: ')+url;
  }
  function draw(){
    if(live)stop();keep(K,S);const rmax=Math.floor(S.h*60*.4/5)*5;S.r=Math.min(S.r,rmax);$('ph').value=S.h;$('pr').max=rmax;$('pr').value=S.r;$('hv').textContent=dur(S.h*60);$('rv').textContent=S.r?dur(S.r):t('Sense descans','Sin descanso');
    const best=S.h<1.5?'sprint':'classic',seen=[];
    $('opts').replaceChildren(...Object.keys(OPT).filter(o=>S.r||o==='tirada').map(o=>{const g=make(o),b=el('button',null,'opt'),st=el('div',null,'strip');b.type='button';b.dataset.o=o;b.setAttribute('aria-pressed',o===S.o||!S.r);
      g.forEach(([a,m,s])=>{const i=el('i');i.style.flex=m;if(s<0)i.className='r';else i.style.background=COL[s];st.append(i)});
      const nb=g.filter(x=>x[2]<0),bl=nb.length+1;
      b.append(el('strong',OPT[o][0]),...(S.r&&o===best?[el('em',t('Recomanat','Recomendado'))]:[]),st,el('span',nb.length?t(`${bl} blocs, ${nb.length} ${nb.length>1?'descansos':'descans'} de ${nb[0][1]===nb[nb.length-1][1]?nb[0][1]:nb[nb.length-1][1]+'-'+nb[0][1]} min`,`${bl} bloques, ${nb.length} ${nb.length>1?'descansos':'descanso'} de ${nb[0][1]===nb[nb.length-1][1]?nb[0][1]:nb[nb.length-1][1]+'-'+nb[0][1]} min`):t(`${dur(end(g))} seguides`,`${dur(end(g))} seguidas`)));
      b.addEventListener('click',()=>{S.o=o;draw()});return b}));
    const o=S.r?S.o:'tirada';segs=make(o);$('why').textContent=S.r?OPT[o][1]:t('Has triat no descansar, així que només hi ha una manera de fer-ho. Posa-hi 15 minuts de descans i et sortiran cinc plans.','Has elegido no descansar, así que solo hay una manera de hacerlo. Pon 15 minutos de descanso y te saldrán cinco planes.');
    ring();centre();list();$('wa').href='https://wa.me/?text='+encodeURIComponent(text());$('pc').dataset.text=text();
  }
  function subs(){
    $('subs').replaceChildren(...S.s.map((x,i)=>{const li=el('li'),c=el('i'),a=el('input'),s=el('select'),b=el('button','×');c.style.background=COL[i];a.value=x[0];a.maxLength=28;a.placeholder=t('Assignatura','Asignatura');a.setAttribute('aria-label',t('Assignatura','Asignatura'));
      t(['Fàcil','Normal','Em costa'],['Fácil','Normal','Me cuesta']).forEach((n,k)=>{const o=el('option',n);o.value=k+1;s.append(o)});s.value=x[1];s.setAttribute('aria-label',t('Com la portes','Cómo la llevas'));
      b.type='button';b.disabled=S.s.length<2;b.setAttribute('aria-label',t('Treu ','Quitar ')+x[0]);a.addEventListener('input',()=>{x[0]=a.value;draw()});s.addEventListener('change',()=>{x[1]=+s.value;draw()});b.addEventListener('click',()=>{S.s.splice(i,1);subs()});li.append(c,a,s,b);return li}));
    const free=S.s.length<6;$('quick').replaceChildren(...(free?QUICK.filter(q=>!S.s.some(x=>x[0]===q)).slice(0,5).concat(t('Una altra','Otra')):[]).map((q,i,A)=>{const b=el('button','+ '+q);b.type='button';b.addEventListener('click',()=>{S.s.push([i===A.length-1?'':q,2]);subs();if(i===A.length-1)all('#subs input').pop().focus()});return b}));draw();
  }
  $('pi').value=S.i;$('pi').addEventListener('input',()=>{if($('pi').value){S.i=$('pi').value;draw()}});
  $('ph').addEventListener('input',()=>{S.h=+$('ph').value;draw()});$('pr').addEventListener('input',()=>{S.r=+$('pr').value;draw()});

  // En directe: el cercle fa de cronòmetre
  const title=document.title,beep=()=>{try{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=660;g.gain.setValueAtTime(.15,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.7);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+.7)}catch{}};
  function stop(){$('c2').classList.remove('ll');clearInterval(iv);live=null;last=-1;document.title=title;$('viu').textContent=t('Comença ara','Empieza ahora');$('dial').classList.remove('on')}
  function tick(){
    const p=(Date.now()-live.t0)/60000,T=end(segs),k=segs.findIndex(x=>p<x[0]+x[1]);
    if(k<0){beep();stop();$('c1').textContent=t('Fet!','¡Hecho!');$('c2').textContent='00:00';$('c3').textContent=t('Ja pots tancar els apunts','Ya puedes cerrar los apuntes');all('circle',$('ring')).forEach(c=>c.style.opacity=.25);return}
    const x=segs[k],s=Math.ceil((x[0]+x[1]-p)*60),P=v=>String(v).padStart(2,'0'),c=(s>=6000?Math.floor(s/3600)+':'+P(Math.floor(s/60)%60):P(Math.floor(s/60)))+':'+P(s%60);$('c2').classList.toggle('ll',s>=6000);
    $('c1').textContent=x[2]<0?t('Descans','Descanso'):name(x[2]);$('c2').textContent=c;const nx=segs[k+1];$('c3').textContent=nx?t('Després, ','Después, ')+(nx[2]<0?t('descans','descanso'):name(nx[2])):t('Últim bloc','Último bloque');document.title=c+' · '+$('c1').textContent;
    if(k!==last){if(last>=0)beep();last=k;all('circle',$('ring')).forEach((e,i)=>e.style.opacity=i<k?.22:1);all('#tl li').forEach((e,i)=>{e.classList.toggle('now',i===k);e.classList.toggle('old',i<k)})}
  }
  $('viu').addEventListener('click',()=>{if(live){stop();draw();return}try{ac=ac||new(window.AudioContext||webkitAudioContext)();ac.resume()}catch{}
    const d=new Date();live={t0:Date.now(),base:d.getHours()*60+d.getMinutes()};list();$('viu').textContent=t('Atura el pla','Parar el plan');$('dial').classList.add('on');tick();iv=setInterval(tick,500);$('dial').scrollIntoView({block:'center'})});
  subs();
}

// --- Calculadora per universitat i carrera ---
if($('calc')){
  const show=(o,big,txt)=>{o.replaceChildren(...(big?[el('b',big)]:[]),txt)},val=i=>$(i).value===''?NaN:+$(i).value;
  const up=$('calc').dataset.up,U=JSON.parse($('unis').textContent),DATA={},COL=['t1','deep','t3','mid','t4','ink','acc','t8'].map(to),clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),half=x=>Math.max(.5,Math.round(x*2)/2),K='calc'+(es?'-es':'');
  const BAT=t(['Català','Castellà','Anglès','Història','Matemàtiques','Física'],['Catalán','Castellano','Inglés','Historia','Matemáticas','Física']);
  const old=keep(K),S=old&&old.v===3?old:{v:3,m:'uni',u:'',g:'',c:0,p:0,d:5,w:6,h:null,s:null};
  let nul=false,opt0=[],fix0=[];
  const uni=()=>DATA[S.u],deg=()=>uni()&&uni().graus.find(x=>x.n===S.g),cur=()=>deg()&&deg().cursos[S.c],tri=()=>!!deg()&&deg().cursos.some(x=>x.p&&x.p.length===3);
  const get=async id=>{if(!id||id==='x'||DATA[id])return;try{const r=await fetch(up+'dades/'+id+'.json');if(!r.ok)throw 0;const d=await r.json(),old=g=>/pla antic/.test(g.n);d.graus.sort((a,b)=>old(a)-old(b)||a.n.localeCompare(b.n,'ca'));DATA[id]=d}catch{DATA[id]={n:id,graus:[]}}};
  // Sense dada de crèdits a la font oficial: hi posem 6, el valor més habitual, i ho avisem
  const load=()=>{S.h=null;nul=false;const c=cur(),L=c&&c.p&&c.p[S.p]||[];nul=!!c&&[...L,...c.s||[],...c.o||[]].some(x=>x[1]==null);S.s=S.m==='bat'?BAT.map(n=>[n,0,2]):c?L.length||c.s&&c.s.length||c.o&&c.o.length?L.map(([n,k])=>[n,k??6,2]):[['',6,2]]:[['',6,2]]};
  if(!Array.isArray(S.s))load();
  const opt=(sel,L,v)=>{sel.replaceChildren(...L.map(([k,n])=>{const o=el('option',n);o.value=k;return o}));sel.value=v},NO=['x',t('La meva no hi és','La mía no está')],ord=(i,k)=>es?`${i}.º ${k}`:`${i}${['r','n','r','t'][i-1]||'è'} ${k}`;
  const credits=()=>S.s.reduce((a,x)=>a+(+x[1]||0),0),auto=()=>Math.round(credits()*(tri()?.85:.6));
  function sel(){
    press(all('#nivell button'),$('n-'+S.m));$('duni').hidden=S.m!=='uni';$('dies').hidden=S.m!=='uni';
    opt($('cu1'),[['',t('Tria la universitat','Elige la universidad')],...U.map(x=>[x.id,x.nom?`${x.nom} (${x.n})`:x.n]),NO],S.u);
    $('cg').hidden=!uni();if(uni())opt($('cu2'),[['',t('Tria la carrera','Elige la carrera')],...uni().graus.map(x=>[x.n,x.n]),NO],S.g);
    const d=deg(),c=cur(),chip=(n,on,f)=>{const b=el('button',n);b.type='button';b.setAttribute('aria-pressed',on);b.addEventListener('click',()=>{f();load();sel()});return b};
    $('cursos').hidden=!d||d.cursos.length<2;if(d)$('cursos').replaceChildren(...d.cursos.map((x,i)=>chip(ord(x.c,t('curs','curso')),i===S.c,()=>{S.c=i;S.p=0})));
    $('per').hidden=!c||!c.p||c.p.length<2;if(c&&c.p)$('per').replaceChildren(...c.p.map((_,i)=>chip(ord(i+1,c.p.length===3?t('trimestre','trimestre'):t('quadrimestre','cuatrimestre')),i===S.p,()=>{S.p=i})));
    const fora=S.m==='uni'&&!d&&(S.u==='x'||S.g==='x');$('fora').hidden=!fora;$('triat').hidden=S.m==='uni'&&!d&&!fora;
    $('font').hidden=S.m!=='uni'||!d;if(d){$('fonta').href=d.f;$('fonta').textContent=`${uni().n}, ${d.n}`;$('nul').hidden=!nul}
    if(fora&&uni()&&!$('fu').value)$('fu').value=uni().n;goog();
    // Optatives i assignatures sense període: s'afegeixen amb un toc
    fix0=S.m==='uni'&&c&&c.s||[];opt0=[];if(S.m==='uni'&&c){const vist=new Set([...(c.p||[]).flat(),...fix0].map(x=>x[0]));for(const x of [...c.o||[],...d.cursos.filter(k=>k!==c).flatMap(k=>[...(k.p||[]).flat(),...k.s||[],...k.o||[]])])if(!vist.has(x[0])){vist.add(x[0]);opt0.push(x)}
      // Les de l'altre quadrimestre del mateix curs també es poden afegir
      for(const x of (c.p||[]).filter((_,i)=>i!==S.p).flat())opt0.push(x)}$('fixa').hidden=!fix0.length;$('fixt').textContent=c&&c.p&&c.p.some(x=>x.length)?t('Fas alguna d’aquestes ara?','¿Haces alguna de estas ahora?'):t('Quines fas ara?','¿Cuáles haces ahora?');
    $('opta').hidden=!opt0.length;$('optq').value='';$('optf').hidden=opt0.length<13;
    rows();
  }
  // Un toc l'afegeix i un altre la treu
  const xips=(box,L)=>box.replaceChildren(...L.map(([n,k])=>{const i=S.s.findIndex(x=>x[0]===n),b=el('button',(i<0?'+ ':'✓ ')+n);b.type='button';b.setAttribute('aria-pressed',i>=0);b.addEventListener('click',()=>{const y=[...box.children].indexOf(b);if(i>=0)S.s.splice(i,1);else if(S.s.length<14)S.s.push([n,k??6,2]);rows();box.children[y]&&box.children[y].focus({preventScroll:true})});return b}));
  const pla=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  function tria(){const q=pla($('optq').value.trim()),L=q?opt0.filter(x=>pla(x[0]).includes(q)):opt0;xips($('fixl'),fix0);xips($('optl'),L.slice(0,24));$('optn').textContent=!L.length?t('No n’hi ha cap amb aquest nom.','No hay ninguna con ese nombre.'):L.length>24?t(`N’hi ha ${L.length}. Escriu el nom per trobar la teva.`,`Hay ${L.length}. Escribe el nombre para encontrar la tuya.`):''}
  $('optq').addEventListener('input',tria);
  function rows(){
    $('asg').replaceChildren(...S.s.map((x,i)=>{const li=el('li'),c=el('i'),a=el('input'),b=el('button','×'),g=el('div',null,'tri');c.style.background=COL[i%8];a.value=x[0];a.maxLength=70;a.placeholder=t('Assignatura','Asignatura');a.setAttribute('aria-label',t('Assignatura','Asignatura'));a.addEventListener('input',()=>{x[0]=a.value;calc()});
      const cr=el('input');cr.type='number';cr.min=1;cr.max=30;cr.step=.5;cr.inputMode='decimal';cr.value=x[1];cr.setAttribute('aria-label',t('Crèdits de ','Créditos de ')+x[0]);cr.addEventListener('input',()=>{x[1]=clamp(+cr.value||0,0,30);calc()});
      t(['Poc','Una mica','Molt'],['Poco','Algo','Mucho']).forEach((n,k)=>{const o=el('button',n);o.type='button';o.setAttribute('aria-pressed',x[2]===k+1);o.addEventListener('click',()=>{x[2]=k+1;press([...g.children],o);calc()});g.append(o)});g.setAttribute('role','group');g.setAttribute('aria-label',t('Quant et costa ','Cuánto te cuesta ')+x[0]);
      b.type='button';b.className='del';b.setAttribute('aria-label',t('Treu ','Quitar ')+x[0]);b.addEventListener('click',()=>{S.s.splice(i,1);rows()});
      li.append(c,a);if(S.m==='uni'){const w=el('label',null,'cr');w.append(cr,el('span','cr.'));li.append(w)}li.append(g,b);return li}));$('mes').hidden=S.s.length>13;tria();calc();
  }
  const week=(box,cls,st)=>{const N=t(['Dl','Dt','Dc','Dj','Dv','Ds','Dg'],['L','M','X','J','V','S','D']),mx=11;box.replaceChildren(...N.map((n,i)=>{const li=el('li'),c=i<S.d||S.m==='bat'&&i<5?cls:0,s=i<S.w?st:0,b=el('div');for(const [v,k] of [[s,'st'],[c,'cl']])if(v>.2){const e=el('i',v>=1?num(Math.round(v*2)/2):'',k);e.style.height=Math.min(v,mx)/mx*100+'%';b.append(e)}li.append(b,el('b',n));return li}))};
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
    const tot=Math.round(bat?0:V.reduce((a,x)=>a+x[1]*[25,27.5,30][x[2]-1],0)/(tri()?38/3:19)),dd=n=>n===1?t('dia','día'):t('dies','días'),li=(a,b)=>{const e=el('li');e.append(el('span',a),el('b',b));return e};
    $('rat').textContent=bat?t('A més de les hores d’institut.','Además de las horas de instituto.'):t(`A més de ${num(half(cls/S.d))} h de classe els dies que hi vas.`,`Además de ${num(half(cls/S.d))} h de clase los días que vas.`);
    $('rst').textContent=t('Quan prepares exàmens o tens festa.','Cuando preparas exámenes o tienes fiesta.');
    $('eq').replaceChildren(...(bat?[li(t('Referència per preparar la selectivitat, segons quant et costen','Referencia para preparar la selectividad, según cuánto te cuestan'),hh(sense)+t(' al dia',' al día')),li(t('Quan tens classe, en deixem un 60 %','Cuando tienes clase, dejamos un 60 %'),hh(amb)+t(' al dia',' al día'))]
      :[li(t('Feina que donen aquests crèdits cada setmana','Trabajo que dan estos créditos cada semana'),tot+' h'),li(t('Menys les hores que ja fas a classe','Menos las horas que ya haces en clase'),'− '+cls+' h'),li(t('Queda per estudiar pel teu compte','Queda para estudiar por tu cuenta'),Math.max(0,tot-cls)+' h'),li(t(`Repartit entre ${S.w} ${dd(S.w)}`,`Repartido entre ${S.w} ${dd(S.w)}`),hh(amb)+t(' al dia',' al día')),li(t(`Si no tens classe, ${tot} h entre ${S.w} ${dd(S.w)}`,`Si no tienes clase, ${tot} h entre ${S.w} ${dd(S.w)}`),hh(sense)+t(' al dia',' al día'))]));
    $('pill').textContent=t(`${hh(amb)} al dia amb classe · ${hh(sense)} sense`,`${hh(amb)} al día con clase · ${hh(sense)} sin`);
    $('avis').textContent=sense>8||amb>6?t('És molta estona. Reparteix-ho en més dies, treu una assignatura o revisa els números.','Es mucho rato. Repártelo en más días, quita una asignatura o revisa los números.'):bat?t('Són hores a ull. Si avui en fas una, comença per fer-ne una i mitja.','Son horas a ojo. Si hoy haces una, empieza por hacer una y media.'):t('Són hores a ull, sobre el paper. Hi compten l’estudi, els treballs i les pràctiques de casa.','Son horas a ojo, sobre el papel. Cuentan el estudio, los trabajos y las prácticas de casa.');
    const mx=Math.max(...part);$('parts').replaceChildren(...V.map((x,i)=>[x,part[i],S.s.indexOf(x)]).sort((a,b)=>b[1]-a[1]).map(([x,p,k])=>{const li=el('li'),d=el('div'),b=el('i');d.append(el('span',x[0]||'…'),el('b',hh(p)));b.style.width=Math.max(4,p/mx*100)+'%';b.style.background=COL[k%8];li.append(d,b);return li}));
    const top=[...V].sort((a,b)=>b[2]-a[2]).slice(0,4).map(x=>[(x[0]||'…').slice(0,28),x[2]]),h=clamp(half(amb),1,8);$('fes').onclick=()=>keep('pla'+(es?'-es':''),{i:'17:00',h,r:Math.floor(h*60*.17/5)*5,o:'classic',s:top});
  }
  ['uni','bat'].forEach(m=>$('n-'+m).addEventListener('click',()=>{if(S.m!==m){S.m=m;load();sel()}}));
  $('cu1').addEventListener('change',async()=>{S.u=$('cu1').value;S.g='';S.c=S.p=0;await get(S.u);if(S.u!==$('cu1').value)return;load();sel()});$('cu2').addEventListener('change',()=>{S.g=$('cu2').value;S.c=S.p=0;load();sel()});
  $('di2').addEventListener('input',()=>{const v=+$('di2').value;if($('di2').value!==''&&v>=1&&v<=6){S.d=v;calc()}});$('di3').addEventListener('input',()=>{const v=+$('di3').value;if($('di3').value!==''&&v>=1&&v<=7){S.w=v;calc()}});$('hc').addEventListener('input',()=>{const v=+$('hc').value;if($('hc').value!==''&&v>=0&&v<=40){S.h=v;calc()}});
  $('mes').addEventListener('click',()=>{S.s.push(['',6,2]);rows();all('#asg li').pop().querySelector('input').focus()});
  function goog(){$('goog').href='https://www.google.com/search?q='+encodeURIComponent(t('pla d’estudis assignatures crèdits ','plan de estudios asignaturas créditos ')+($('fc').value.trim()+' '+$('fu').value.trim()).trim())}
  ['fu','fc'].forEach(i=>$(i).addEventListener('input',goog));
  // Llegeix línies com «Càlcul I 6», «Càlcul I (6 ECTS)» o «Càlcul I, 7,5 crèdits»
  $('llegeix').addEventListener('click',()=>{const L=$('enganxa').value.split(/\n/).map(l=>{const m=l.trim().match(/^(.*?)[\s,;:|(–-]+(\d{1,2}(?:[.,]\d)?)\s*(?:ects|cr[eèé]dit\w*|cr\.?)?\)?\.?$/i);return m&&m[1].trim()?[m[1].trim().slice(0,70),clamp(+m[2].replace(',','.'),1,30),2]:l.trim()?[l.trim().slice(0,70),6,2]:null}).filter(Boolean).slice(0,12);if(L.length){S.s=L;rows();$('asg').scrollIntoView({block:'center'})}});
  get(S.u).then(()=>{if(S.u&&S.u!=='x'&&S.g&&S.g!=='x'&&!deg()){S.g='';S.c=S.p=0}else if(deg()&&!cur()){S.c=S.p=0;load()}sel()});
  // Compte enrere: el teu examen o la selectivitat, en directe
  const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,now=new Date(),PAU=new Date(2027,5,1,9),qb=all('#qx button'),KE='examen',se=keep(KE)||{};
  if(PAU<now)qb[1].hidden=true;let sel1=se.v==='s'&&PAU>now?'s':'e';$('en').value=se.n||'';$('eh').value=se.h||'09:00';$('ex').min=iso(now);$('ex').value=se.d&&se.d>=iso(now)?se.d:iso(new Date(now.getFullYear(),now.getMonth(),now.getDate()+14,12));
  const fita=()=>{if(sel1==='s')return PAU;const [y,m,d]=$('ex').value.split('-').map(Number),[h,mi]=($('eh').value||'09:00').split(':').map(Number);return new Date(y,m-1,d,h,mi)};
  // Un enllaç compartit porta l'examen a l'adreça (#d=…&n=…): es mostra sense tocar el que cadascú té desat fins que ho canvia
  let visita=null;try{const q=new URLSearchParams(location.search.slice(1)+'&'+location.hash.slice(1)),d=q.get('d')||'';if(q.get('pau')&&PAU>now)visita='s';else if(/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(d)&&new Date(d)>now){visita='e';$('ex').value=d.slice(0,10);$('eh').value=d.slice(11);$('en').value=(q.get('n')||'').slice(0,40)}if(visita)sel1=visita}catch{}
  const U1=t([['dia','dies'],['hora','hores'],['minut','minuts'],['segon','segons']],[['día','días'],['hora','horas'],['minuto','minutos'],['segundo','segundos']]);
  const seg=()=>{const f=fita(),n=new Date(),ok=!isNaN(f)&&f>n;let D=0,r=0;if(ok){const a=new Date(n);D=Math.max(0,Math.round((Date.UTC(f.getFullYear(),f.getMonth(),f.getDate())-Date.UTC(n.getFullYear(),n.getMonth(),n.getDate()))/864e5));a.setDate(a.getDate()+D);if(a>f){D--;a.setDate(a.getDate()-1)}r=Math.floor((f-a)/1000)}
    [D,Math.floor(r/3600),Math.floor(r/60)%60,r%60].forEach((v,i)=>{const s=ok?String(v):'–';for(const q of ['q','g'])if($(q+i).textContent!==s)$(q+i).textContent=s;$('u'+i).textContent=$('v'+i).textContent=U1[i][v===1?0:1]});return ok?(f-n)/864e5:0};
  let EX=null;const exPinta=envia($('exw'),$('exm'),()=>EX);$('exg').addEventListener('click',ampla);
  const pau=()=>{const n=seg(),h=val('hd'),w=val('dw'),s=val('as');if(!visita)keep(KE,{...(keep(KE)||{}),v:sel1,n:$('en').value.trim(),d:$('ex').value,h:$('eh').value});press(qb,qb.find(b=>b.dataset.v===sel1));$('meu').hidden=sel1==='s';$('sele').hidden=sel1!=='s';
    const nom=$('en').value.trim(),D=Math.floor(n),falta=D<1?t('menys d’un dia','menos de un día'):D===1?t('1 dia','1 día'):t(`${D} dies`,`${D} días`),que=sel1==='s'?t('per a la selectivitat','para la selectividad'):nom?t(`per a l’examen de ${nom}`,`para el examen de ${nom}`):t('per a l’examen','para el examen');
    $('exw').hidden=$('exg').hidden=!n;
    const f=fita(),quan=n?f.toLocaleDateString(es?'es-ES':'ca-ES',{weekday:'long',day:'numeric',month:'long'}):'',maj=x=>x&&x[0].toUpperCase()+x.slice(1),titol=sel1==='s'?t('Selectivitat 2027','Selectividad 2027'):nom?`Examen de ${nom}`:t('El meu examen','Mi examen');$('gt').textContent=titol;$('gs').textContent=maj(quan);
    EX=n?{k:'hores',nom:t('compte-enrere','cuenta-atras'),tit:titol,num:String(D<1?Math.max(1,Math.floor(n*24)):D),uni:D<1?t('hores','horas'):D===1?t('dia','día'):t('dies','días'),txt:t(`${D<=1?'Queda':'Queden'} ${falta} ${que}. Qui s’hi posa avui?`,`${D<=1?'Queda':'Quedan'} ${falta} ${que}. ¿Quién se pone hoy?`),url:sel1==='s'?aprop(t('selectivitat.html','selectividad.html')):aprop(t('compte-enrere.html','cuenta-atras.html'))+`#d=${$('ex').value}T${$('eh').value||'09:00'}`+(nom?'&n='+encodeURIComponent(nom):'')}:null;ampla.adreca(()=>sel1==='s'?['?pau=1',titol]:[`?d=${$('ex').value}T${$('eh').value||'09:00'}`+(nom?'#n='+encodeURIComponent(nom):''),titol]);exPinta();
    if(!n)return show($('outp'),'',t('Posa un dia i una hora que encara no hagin passat.','Pon un día y una hora que aún no hayan pasado.'));if(!(h>0&&w>=1&&w<=7&&s>=1))return;
    const tot=Math.max(1,Math.round(n/7*w*h));show($('outp'),tot.toLocaleString(es?'es-ES':'ca-ES')+(tot===1?t(' hora d’estudi',' hora de estudio'):t(' hores d’estudi',' horas de estudio')),s>1?t(`Unes ${num(Math.round(tot/s*2)/2)} hores per assignatura.`,`Unas ${num(Math.round(tot/s*2)/2)} horas por asignatura.`):t(`Si estudies ${h} h al dia, ${w} dies per setmana.`,`Si estudias ${h} h al día, ${w} días por semana.`))};
  qb.forEach(b=>b.addEventListener('click',()=>{sel1=b.dataset.v;visita=null;pau()}));['en','ex','eh'].forEach(i=>$(i).addEventListener('input',()=>visita=null));['en','ex','eh','hd','dw','as'].forEach(i=>$(i).addEventListener('input',pau));pau();setInterval(()=>{if(!document.hidden)seg()},1000);if(visita)ampla();

  // Repàs (Cepeda 2008): esperar un 20-40 % del que falta del repàs a l'examen a una setmana, 5-10 % a un any; entremig, interpolat
  const DAY=864e5,num1=s=>{const [y,m,d]=s.split('-').map(Number);return s?Date.UTC(y,m-1,d)/DAY:NaN},fd=(n,o)=>new Intl.DateTimeFormat(es?'es-ES':'ca-ES',{timeZone:'UTC',...o}).format(new Date(n*DAY)).replace(',',''),llarg=n=>fd(n,{weekday:'long',day:'numeric',month:'long'}),curt=n=>fd(n,{weekday:'short',day:'numeric',month:'short'});
  let nou=!!se.nou;$('ult').max=iso(now);$('ult').value=se.u&&se.u<=iso(now)?se.u:iso(now);$('rx').min=iso(now);$('rx').value=$('ex').value;
  const rep=()=>{const avui=num1(iso(new Date())),S=nou?avui:num1($('ult').value),E=num1($('rx').value),fi=E-1,rel=n=>n===avui?t('avui','hoy'):n===avui+1?t('demà','mañana'):llarg(n);
    keep(KE,{...(keep(KE)||{}),u:$('ult').value,nou});$('nou').setAttribute('aria-pressed',nou);$('ult').disabled=nou;
    const no=isNaN(E)||E<avui?t('Posa el dia de l’examen: ha de ser avui o més endavant.','Pon el día del examen: tiene que ser hoy o más adelante.'):!nou&&(isNaN(S)||S>avui)?t('Posa un dia que ja hagi passat. Si encara no has estudiat el tema, toca «Encara no l’he estudiat».','Pon un día que ya haya pasado. Si aún no has estudiado el tema, toca «Aún no lo he estudiado».'):E===avui?t('L’examen és avui. Fes una ullada curta al que més et costa i ves-hi tranquil·lament. Molta sort!','El examen es hoy. Échale un vistazo corto a lo que más te cuesta y ve con calma. ¡Mucha suerte!'):'';
    $('rno').textContent=no;$('rno').hidden=!no;$('rsi').hidden=!!no;if(no)return;
    const n=E-S,k=Math.min(1,Math.max(0,Math.log(n/7)/Math.log(365/7))),g=f=>{f*=Math.pow(.25,k);return Math.max(1,Math.round(n*f/(1+f)))},dins=x=>Math.min(fi,Math.max(avui,x)),tard=S+g(.4)<avui,A=dins(S+g(.2)),B=dins(S+g(.4)),just=fi===avui;
    $('r1').textContent=rel(A);$('r2').textContent=rel(fi);
    $('r1t').textContent=just?(nou?t('L’examen és demà: estudia primer el més important.','El examen es mañana: estudia primero lo más importante.'):t('L’examen és demà: ves directe al que no et surt.','El examen es mañana: ve directo a lo que no te sale.')):tard?t('Ja fa dies que el vas estudiar. Com més aviat t’hi posis, millor.','Hace días que lo estudiaste. Cuanto antes te pongas, mejor.'):B>A?t(`Com a molt tard, ${rel(B)}.`,`Como muy tarde, ${rel(B)}.`):t('És el millor moment: ni massa aviat ni massa tard.','Es el mejor momento: ni demasiado pronto ni demasiado tarde.');
    $('r2t').textContent=t('El dia abans de l’examen. I a dormir d’hora.','El día antes del examen. Y a dormir pronto.');
    const L=[],nom=$('en').value.trim(),M=Math.min(3,Math.floor((fi-B)/14)),posa=(d,a,b,r)=>L.push([d,a,b,r]);
    if(nou)posa(avui,t('Estudia el tema','Estudia el tema'),just?t('Només el més important.','Solo lo más importante.'):t('Per primera vegada, amb calma.','Por primera vez, con calma.'),1);else posa(S,t('Vas estudiar el tema','Estudiaste el tema'),'',1);
    if(A<fi)posa(A,t('Mira-te’l','Míratelo'),t('Tanca els apunts i escriu el que recordis. Després mira què t’has deixat.','Cierra los apuntes y escribe lo que recuerdes. Después mira qué te has dejado.'));
    for(let i=1;i<=M;i++)posa(Math.round(B+(fi-B)*i/(M+1)),t('Torna-hi un moment','Vuelve un momento'),t('Només el que l’última vegada no et va sortir.','Solo lo que la última vez no te salió.'));
    posa(fi,t('Acaba de repassar','Acaba de repasar'),t('Fes-te preguntes com si fos l’examen.','Hazte preguntas como si fuera el examen.'));posa(E,nom?`Examen de ${nom}`:t('Examen','Examen'),'',1);
    $('rtl').replaceChildren(...L.map(([d,a,b,r])=>{const l=el('li'),x=el('div');if(r)l.className='r';const m=el('time',d===avui?t('Avui','Hoy'):curt(d));m.dateTime=new Date(d*DAY).toISOString().slice(0,10);x.append(el('b',a));if(b)x.append(el('p',b));l.append(m,x);return l}))};
  $('ult').addEventListener('input',rep);$('nou').addEventListener('click',()=>{nou=!nou;rep()});$('en').addEventListener('input',rep);
  $('ex').addEventListener('input',()=>{$('rx').value=$('ex').value;rep()});$('rx').addEventListener('input',()=>{$('ex').value=$('rx').value;pau();rep()});rep();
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
  });
  const ms=all('#mins button'),mini=$('mini'),title=document.title,fmt=s=>`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;let left=600,end=0,iv=null,goal=600;
  const paint=()=>{$('clock').textContent=fmt(left);$('fill').style.transform=`scaleX(${1-left/goal})`;document.title=iv?fmt(left)+' · Octopus':title;$('run').textContent=iv?t('Pausa','Pausa'):left===0?t('10 minuts més','10 minutos más'):left<goal?t('Continua','Sigue'):t('Comença','Empieza')};
  const talk=()=>{const p=1-left/goal;$('say').textContent=left===0?t('Fet. El més difícil ja ho has passat. Pares aquí o en fem deu més?','Hecho. Lo más difícil ya ha pasado. ¿Paras aquí o hacemos diez más?'):!iv?(p?t('En pausa. T’espero, però no gaire.','En pausa. Te espero, pero no mucho.'):t('Quan el posis en marxa, no toquis res més que els apunts.','Cuando lo pongas en marcha, no toques nada más que los apuntes.')):p<.25?t('Ja hi ets. Ara no miris el rellotge.','Ya estás. Ahora no mires el reloj.'):p<.6?t('Vas bé. Si et ve al cap una altra cosa, apunta-la i segueix.','Vas bien. Si te viene otra cosa a la cabeza, apúntala y sigue.'):t('Queda poc. Acaba el que tens a mitges.','Queda poco. Acaba lo que tienes a medias.')};
  const stop=()=>{clearInterval(iv);iv=null},tick=()=>{left=Math.max(0,Math.round((end-Date.now())/1000));if(!left){stop()}paint();talk()};
  const start=()=>{end=Date.now()+left*1000;clearInterval(iv);iv=setInterval(tick,250);tick()};
  const set=m=>{stop();goal=left=m*60;press(ms,ms.find(b=>+b.dataset.m===m)||null);paint();talk()};
  ms.forEach(b=>b.addEventListener('click',()=>set(+b.dataset.m)));$('run').addEventListener('click',()=>{if(iv){stop();paint();talk()}else{if(left===0)set(10);start()}});set(10);
  if($('mood')){
    const bs=all('#mood button'),idle=on=>{mini.hidden=on;$('run').hidden=on;$('ago').hidden=!on};
    const pick=b=>{press(bs,b);const [a,w,d,m]=M[b.dataset.v];$('ah').textContent=a;$('aw').textContent=w;$('ad').textContent=d;$('ago').textContent=t(`Posa ${m} minuts i comença`,`Pon ${m} minutos y empieza`);$('ago').dataset.m=m;stop();paint();idle(true)};
    bs.forEach(b=>b.addEventListener('click',()=>pick(b)));pick(bs[0]);$('ago').addEventListener('click',()=>{set(+$('ago').dataset.m);start();idle(false);$('run').focus({preventScroll:true})});
  }
}
all('.flip button').forEach(b=>b.addEventListener('click',()=>{const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);b.querySelector('.f').setAttribute('aria-hidden',on);b.querySelector('.b').setAttribute('aria-hidden',!on)}));
{const ck=all('.ticks input'),cnt=()=>{const n=ck.filter(c=>c.checked).length;$('tk').textContent=n===ck.length?t('Tot a punt. Ja no tens excusa.','Todo listo. Ya no tienes excusa.'):t(`${n} de ${ck.length} fets`,`${n} de ${ck.length} hechos`)};ck.forEach(c=>c.addEventListener('change',cnt));if(ck.length)cnt();}

// --- Temporitzador d'estudi: compta amb l'hora real, així no s'atura amb la pantalla bloquejada ni en una altra pestanya ---
if($('roda')){
  const bs=all('#tria button'),K='temp',T=document.title,sec=$('crono'),fmt=s=>`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`,hora=ms=>new Date(ms).toLocaleTimeString(es?'es-ES':'ca-ES',{hour:'2-digit',minute:'2-digit'});
  let min=10,left=600,end=0,iv=null,ac=null,fi=0;
  const SAY=t([['Ja hi ets. Ara no miris el rellotge.','Mòbil a la taula, ulls als apunts.'],['Vas bé. Si et ve una altra cosa al cap, apunta-la i segueix.','No toquis res. Això ja rutlla.'],['Ja has passat la meitat.','Més de la meitat. El pop està orgullós.'],['Queda poc. Acaba el que tens a mitges.','Última empenta.']],[['Ya estás. Ahora no mires el reloj.','Móvil en la mesa, ojos en los apuntes.'],['Vas bien. Si te viene otra cosa a la cabeza, apúntala y sigue.','No toques nada. Esto ya funciona.'],['Ya has pasado la mitad.','Más de la mitad. El pulpo está orgulloso.'],['Queda poco. Acaba lo que tienes a medias.','Último empujón.']]);
  const lock=()=>encesa('temp',1),free=()=>encesa('temp',0);
  const so=()=>{try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume()}catch{}},toca=()=>{try{[0,.35,.7,1.4,1.75,2.1].forEach((d,i)=>{const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+d;o.frequency.value=[660,784,988][i%3];o.connect(g).connect(ac.destination);g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(.35,s+.02);g.gain.exponentialRampToValueAtTime(.0001,s+.32);o.start(s);o.stop(s+.34)})}catch{}if(navigator.vibrate)navigator.vibrate([300,150,300])};
  const paint=()=>{const g=min*60,p=1-left/g,mig=left<g&&left>0;$('th0').textContent=fmt(left);$('tv').style.strokeDashoffset=100*p;$('tf').textContent=fi?t('Temps!','¡Tiempo!'):iv?t('Acabes a les ','Acabas a las ')+hora(end):mig?t('En pausa','En pausa'):t('minuts','minutos');
    sec.classList.toggle('on',!!iv);sec.classList.toggle('fi',!!fi);$('tgo').textContent=iv?t('Pausa','Pausa'):fi?t('Una altra ronda','Otra ronda'):mig?t('Continua','Sigue'):t('Comença','Empieza');$('tno').hidden=!mig;$('gn').textContent=fmt(left);$('gl').style.width=100*left/g+'%';$('gt').textContent=$('tf').textContent;$('ggo').textContent=$('tgo').textContent;document.title=iv?fmt(left)+' · Octopus':fi?t('Temps! · Octopus','¡Tiempo! · Octopus'):T;
    const s=fi?(Date.now()-fi>9e4?t(`Fet! Has acabat a les ${hora(fi)}.`,`¡Hecho! Has acabado a las ${hora(fi)}.`):t(`Fet! ${min} minuts d’estudi. Aixeca’t, beu aigua i decideix si en vols més.`,`¡Hecho! ${min} minutos de estudio. Levántate, bebe agua y decide si quieres más.`)):iv?SAY[Math.min(3,Math.floor(p*4))][min>10&&Math.floor(p*8)%2]:mig?t('En pausa. T’espero, però no gaire.','En pausa. Te espero, pero no mucho.'):'';if($('tsay').textContent!==s)$('tsay').textContent=$('gs').textContent=s;
    $('tmh').textContent=fi?t('En vols més? Ara, amb els teus amics','¿Quieres más? Ahora, con tus amigos'):t('Vols estudiar més estona?','¿Quieres estudiar más rato?')};
  const desa=()=>keep(K,iv?{m:min,e:end}:left<min*60&&left>0?{m:min,l:left}:null),stop=()=>{clearInterval(iv);iv=null;free()};
  const tick=()=>{left=Math.max(0,Math.ceil((end-Date.now())/1000));if(!left&&iv){stop();fi=end;desa();if(Date.now()-end<6e4)toca();say(t('Temps!','¡Tiempo!'))}paint()};
  const go=()=>{fi=0;end=Date.now()+left*1000;clearInterval(iv);iv=setInterval(tick,250);lock();desa();tick()},set=m=>{stop();fi=0;min=m;left=m*60;press(bs,bs.find(b=>+b.dataset.m===m));desa();paint();tPinta()};
  const tPinta=envia($('tsd'),$('tsm'),()=>({k:'ganes',nom:t(`temporitzador-${min}`,`temporizador-${min}`),rod:1,tit:t(`Estudiem ${min} minuts?`,`¿Estudiamos ${min} minutos?`),num:fmt(min*60),uni:t('minuts','minutos'),txt:t(`Estudiem ${min} minuts? Jo m’hi poso. Obre el temporitzador i comença:`,`¿Estudiamos ${min} minutos? Yo me pongo. Abre el temporizador y empieza:`),url:aprop(t(`temporitzador-${min}.html`,`temporizador-${min}.html`))}));
  $('tgr').addEventListener('click',ampla);$('ggo').addEventListener('click',()=>$('tgo').click());
  bs.forEach(b=>b.addEventListener('click',()=>set(+b.dataset.m)));$('tno').addEventListener('click',()=>set(min));
  $('tgo').addEventListener('click',()=>{so();if(iv){tick();if(iv){stop();desa();paint()}}else{if(!left)left=min*60;go()}});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&iv){tick();lock()}});
  const v=keep(K);set(v&&[10,30,60].includes(v.m)?v.m:10);if(v&&v.e){end=v.e;if(end>Date.now()){left=Math.ceil((end-Date.now())/1000);if(left<=min*60)go();else set(min)}else if(Date.now()-end<36e5){left=0;fi=end;paint()}}else if(v&&v.l>0&&v.l<min*60){left=v.l;desa();paint()}
  ampla.adreca(()=>['?temps='+min,t('Temporitzador','Temporizador')]);
  const q=+((location.search+location.hash).match(/[?#]temps=(10|30|60)\b/)||[])[1];if(q){if(!iv&&!(left<min*60&&min===q))set(q);$('crono').scrollIntoView({behavior:'instant'});ampla()}  // enllaç compartit
}

// --- Motivació ---
if($('tela')){
  const cv=$('tela'),x=cv.getContext('2d'),gb=all('#galeria button'),up=document.body.dataset.up,lletra={},imatge={};let q=0,file=null,job=0;
  const pic=u=>new Promise((r,e)=>{const i=new Image();i.onload=()=>r(i);i.onerror=e;i.src=u});
  const mostra=()=>{const me=++job,D=FONS[q],txt=$('fr').value.trim(),L=txt?linies(txt):D[es?'es':'ca'];file=null;
    lletra[D.f]??=new FontFace('f-'+D.f,`url(${up}${D.f==='sora'?'assets/sora':'fons/'+D.f}.woff2)`,D.f==='sora'?{weight:'100 800'}:{}).load().then(f=>document.fonts.add(f)).catch(()=>{delete lletra[D.f]});
    imatge[D.id]??=pic(`${up}fons/${D.id}.webp`).catch(()=>{delete imatge[D.id]});
    return Promise.all([imatge[D.id],lletra[D.f]]).then(([im])=>{if(me!==job)return;pintaFons(x,D,L,im);document.querySelector('.tela span').style.color=D.c[0];if(!im)return $('desat').textContent=t('No s’ha pogut carregar. Mira la connexió i torna a triar el fons.','No se ha podido cargar. Mira la conexión y vuelve a elegir el fondo.');
      setTimeout(()=>me===job&&cv.toBlob(b=>{if(b&&me===job)file=new File([b],`octopus-${D.id}.png`,{type:'image/png'})},'image/png'),250)})};
  gb.forEach((b,i)=>b.addEventListener('click',()=>{q=i;press(gb,b);mostra();const r=$('mostra').getBoundingClientRect();if(r.top<0||r.bottom>innerHeight+120)$('mostra').scrollIntoView({behavior:calm?'auto':'smooth',block:'center'})}));
  $('fr').addEventListener('input',mostra);
  new IntersectionObserver((e,o)=>{if(e.some(v=>v.isIntersecting)){o.disconnect();mostra()}},{rootMargin:'700px'}).observe($('mostra'));
  $('desa').addEventListener('click',async()=>{const msg=s=>$('desat').textContent=s;if(!file)return msg(t('Un segon, que l’estic pintant. Torna-ho a prémer.','Un segundo, que lo estoy pintando. Vuelve a pulsar.'));
    if(matchMedia('(pointer:coarse)').matches&&navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file]});msg(t('Si l’has desat, posa’l des de les fotos: Compartir, Fons de pantalla.','Si lo has guardado, ponlo desde las fotos: Compartir, Fondo de pantalla.'));return}catch(e){if(e.name==='AbortError')return}}
    const a=el('a'),u=URL.createObjectURL(file);a.href=u;a.download=file.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),9e3);msg(t('Desat a les descàrregues.','Guardado en las descargas.'))});

  const g1=all('#ap1 button'),g2=all('#ap2 button'),on=g=>g.find(b=>b.getAttribute('aria-pressed')==='true').textContent,bet=()=>{const r=on(g1),s=t(`T’hi apostes alguna cosa?\nRepte: ${r[0].toLowerCase()+r.slice(1)}.\nQui perd, ${on(g2)}.\nEns instal·lem Octopus i publiquem cada sessió: així hi ha proves. T’hi atreveixes?`,`¿Te apuestas algo?\nReto: ${r[0].toLowerCase()+r.slice(1)}.\nQuien pierde, ${on(g2)}.\nNos instalamos Octopus y publicamos cada sesión: así hay pruebas. ¿Te atreves?`);$('apm').textContent=s;$('apw').href='https://wa.me/?text='+encodeURIComponent(s+'\n'+$('apm').dataset.app)};
  [g1,g2].forEach(g=>g.forEach(b=>b.addEventListener('click',()=>{press(g,b);bet()})));bet();

  // Cadena: les tres últimes setmanes, de dilluns a diumenge
  const key=d=>`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`,plus=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n,12),S=new Set(keep('cadena')||[]);
  const cad=()=>{const now=plus(new Date(),0),ini=plus(now,-((now.getDay()+6)%7)-14),N=t(['Dl','Dt','Dc','Dj','Dv','Ds','Dg'],['L','M','X','J','V','S','D']);
    let r=0;for(let i=S.has(key(now))?0:1;S.has(key(plus(now,-i)));i++)r++;
    $('ratxa').textContent=!r?t('Encara no en portes cap. Marca avui.','Aún no llevas ninguno. Marca hoy.'):S.has(key(now))?t(`Portes ${r} ${r>1?'dies seguits':'dia'}. ${r>6?'Això ja és un costum.':'Fins demà.'}`,`Llevas ${r} ${r>1?'días seguidos':'día'}. ${r>6?'Esto ya es una costumbre.':'Hasta mañana.'}`):t(`Portes ${r} ${r>1?'dies seguits':'dia'}. Avui encara no l’has marcat.`,`Llevas ${r} ${r>1?'días seguidos':'día'}. Hoy aún no lo has marcado.`);
    $('dgrid').replaceChildren(...N.map(n=>el('b',n)),...Array.from({length:21},(_,i)=>{const d=plus(ini,i),k=key(d),b=el('button',d.getDate()),fut=d>now;b.type='button';b.disabled=fut;b.setAttribute('aria-pressed',S.has(k));b.setAttribute('aria-label',d.toLocaleDateString(es?'es-ES':'ca-ES',{weekday:'long',day:'numeric',month:'long'}));if(k===key(now))b.className='avui';
      b.addEventListener('click',()=>{S.has(k)?S.delete(k):S.add(k);keep('cadena',[...S].slice(-400));cad();$('dgrid').children[7+i].focus({preventScroll:true})});return b}))};cad();
}

// --- Excuses ---
if($('torre')){
  const ct=$('ct'),cd=$('cd'),cw=$('cw'),per=(n,d)=>{const v=n/d;return v>=1?`${num(v)} ${v===1?t('tema al dia','tema al día'):t('temes al dia','temas al día')}`:t(`1 tema cada ${num(d/n)} dies`,`1 tema cada ${num(d/n)} días`)};
  const cost=()=>{const n=+ct.value,d=+cd.value;cw.max=d-1;const w=Math.min(+cw.value,d-1),a=n/d,b=n/(d-w);$('ctv').textContent=n;$('cdv').textContent=d;$('cwv').textContent=w;
    $('c0').textContent=per(n,d);$('c1').textContent=per(n,d-w);$('c1l').textContent=w?t(`Si esperes ${w} ${w>1?'dies':'dia'}`,`Si esperas ${w} ${w>1?'días':'día'}`):t('Si esperes…','Si esperas…');
    $('torre').replaceChildren(...Array.from({length:d},(_,i)=>{const e=el('i');if(i<w)e.className='z';e.style.height=i<w?'6%':Math.max(6,Math.min(1,b/a/5)*100)+'%';return e}));
    const x=b/a;$('cs').textContent=!w?t('Són els temes de cada dia. Ara prova d’esperar una mica.','Son los temas de cada día. Ahora prueba a esperar un poco.'):x<1.35?t('De moment ho pots salvar. Comença demà com a molt tard.','De momento lo puedes salvar. Empieza mañana como muy tarde.'):x<2?t(`Cada dia et tocarà un ${Math.round((x-1)*100)} % més.`,`Cada día te tocará un ${Math.round((x-1)*100)} % más.`):x<4?t(`Cada dia et tocarà ${num(x)} vegades més feina que si comencessis avui.`,`Cada día te tocará ${num(x)} veces la tarea de empezar hoy.`):t(`${num(x)} vegades la feina d’avui, cada dia. Millor obre la llibreta ara.`,`${num(x)} veces la tarea de hoy, cada día. Mejor abre la libreta ahora.`)};
  [ct,cd,cw].forEach(e=>e.addEventListener('input',cost));cost();

  // Test: quin pop ets. El resultat es pot compartir com a imatge
  const PO=[['perfecte','#f58d49','#4a2000'],['espantat','#7a3509','#ffffff'],['distret','#ffe3cb','#4a2000'],['minut','#ffc08f','#4a2000']],
    T=t([['el pop perfeccionista','No comences perquè vols que surti rodó, i mentre no comences no pot sortir malament.','Fes una versió lletja en vint minuts. Lletja a posta. Demà l’arregles: corregir costa menys que començar.'],['el pop espantat','No és que no vulguis: és que et fa por no saber-ne. I com més ho evites, més gran es fa.','Comença per l’exercici més fàcil del tema, amb els apunts oberts. Avui no toca demostrar res.'],['el pop distret','Tens ganes de fer-ho, però sempre hi ha una cosa que brilla més.','Mòbil a una altra habitació, una sola pestanya i blocs de 25 minuts. Ara, abans de seguir llegint.'],['el pop d’última hora','La pressió t’ha salvat algun cop, i per això hi confies. El dia que dos exàmens caiguin junts, no et salvarà.','Posa’t una data falsa tres dies abans i digues a un amic que aquell dia l’hi ensenyaràs acabat.']],
    [['el pulpo perfeccionista','No empiezas porque quieres que salga redondo, y mientras no empiezas no puede salir mal.','Haz una versión fea en veinte minutos. Fea a propósito. Mañana la arreglas: corregir cuesta menos que empezar.'],['el pulpo asustado','No es que no quieras: es que te da miedo no saber. Y cuanto más lo evitas, más grande se hace.','Empieza por el ejercicio más fácil del tema, con los apuntes abiertos. Hoy no toca demostrar nada.'],['el pulpo distraído','Tienes ganas de hacerlo, pero siempre hay algo que brilla más.','Móvil en otra habitación, una sola pestaña y bloques de 25 minutos. Ahora, antes de seguir leyendo.'],['el pulpo de última hora','La presión te ha salvado alguna vez, y por eso confías en ella. El día que dos exámenes caigan juntos, no te salvará.','Ponte una fecha falsa tres días antes y dile a un amigo que ese día se lo enseñarás terminado.']]),
    lloc=document.body.dataset.up+'fons/',web=document.querySelector('link[rel=canonical]').href;let meu=-1,carta=null;
  // Imatge de 1080 x 1350 amb el pop, el tipus i l'adreça
  const pinta=async k=>{carta=null;const [id,bg,fg]=PO[k],im=new Image();im.src=`${lloc}pop-${id}.webp?v=${document.body.dataset.v}`;await Promise.all([im.decode(),document.fonts.load('700 90px Sora')]);const c=el('canvas'),x=c.getContext('2d'),W=1080,H=1350;c.width=W;c.height=H;x.fillStyle=bg;x.fillRect(0,0,W,H);x.fillStyle=fg;x.textAlign='center';if('letterSpacing' in x)x.letterSpacing='-3px';
    x.font='600 50px Sora,sans-serif';x.fillText(t('Soc','Soy'),W/2,130);const n=T[k][0];let s=110;do x.font=`700 ${s-=4}px Sora,sans-serif`;while(x.measureText(n).width>W-110);x.fillText(n,W/2,240);x.drawImage(im,115,280,850,850);if('letterSpacing' in x)x.letterSpacing='-1px';
    x.font='600 42px Sora,sans-serif';x.fillText(t('I tu, quin pop ets?','¿Y tú, qué pulpo eres?'),W/2,1215);x.font='400 27px Sora,sans-serif';x.fillText('octopus-app-estudio.github.io/octopus',W/2,1275);const b=await new Promise(r=>c.toBlob(r,'image/png'));if(b&&meu===k)carta=new File([b],`octopus-${id}.png`,{type:'image/png'})};
  const test=()=>{const v=all('#qs input:checked').map(i=>+i.value),n=all('#qs fieldset').length,ok=v.length===n;$('tr').hidden=!ok;$('tp').textContent=ok?'':t(`${v.length} de ${n} contestades`,`${v.length} de ${n} contestadas`);if(!ok)return;
    const c=[0,0,0,0];v.forEach((k,i)=>c[k]+=1+(i===2?.5:0));const k=c.indexOf(Math.max(...c)),nou=meu<0;if(k===meu)return;meu=k;const [a,b,d]=T[k];$('tr').style.background=PO[k][1];$('tr').style.color=PO[k][2];$('ti').src=`${lloc}pop-${PO[k][0]}.webp?v=${document.body.dataset.v}`;$('th').textContent=t('Ets ','Eres ')+a;$('tw').textContent=b;$('td').textContent=d;$('tms').textContent='';
    $('twa').href='https://wa.me/?text='+encodeURIComponent(t(`Soc ${a}. I tu, quin pop ets?`,`Soy ${a}. ¿Y tú, qué pulpo eres?`)+'\n'+web+'#test');pinta(k).catch(()=>{});
    if(!calm)$('ti').animate([{transform:'scale(.7) rotate(-8deg)',opacity:0},{transform:'none',opacity:1}],{duration:560,easing:'cubic-bezier(.3,1.5,.5,1)'});if(nou)$('tr').scrollIntoView({behavior:calm?'auto':'smooth',block:'nearest'})};
  all('#qs input').forEach(i=>{i.checked=false;i.addEventListener('change',test)});test();
  $('tsh').addEventListener('click',async()=>{const msg=s=>$('tms').textContent=s;if(!carta)return msg(t('Un segon, que l’estic dibuixant. Torna-ho a prémer.','Un segundo, que lo estoy dibujando. Vuelve a pulsar.'));
    if(matchMedia('(pointer:coarse)').matches&&navigator.canShare&&navigator.canShare({files:[carta]})){try{await navigator.share({files:[carta],text:web+'#test'});return}catch(e){if(e.name==='AbortError')return}}
    const a=el('a'),u=URL.createObjectURL(carta);a.href=u;a.download=carta.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),9e3);msg(t('Desat a les descàrregues.','Guardado en las descargas.'))});

  const pac=()=>{const v=i=>$(i).value.trim()||'…',s=t(`Quan ${v('p1')}, aniré a ${v('p2')} i faré ${v('p3')}.`,`Cuando ${v('p1')}, iré a ${v('p2')} y haré ${v('p3')}.`);$('pm').textContent=s;wapp($('pw'),s+t('\nSi no ho faig, tens permís per riure’t de mi.','\nSi no lo hago, tienes permiso para reírte de mí.'))};['p1','p2','p3'].forEach(i=>$(i).addEventListener('input',pac));pac();

  // Bingo d'un mes: cada fila sencera suma 30 min i les 16 caselles, 90 min més. Compta 30 dies des de la primera casella
  const bb=all('#bg button'),FI=[0,1,2,3].map(f=>[0,1,2,3].map(k=>f*4+k)),MES=30*864e5,durada=m=>m>=60?`${Math.floor(m/60)} h${m%60?` ${m%60} min`:''}`:`${m} min`,dia=d=>new Date(d).toLocaleDateString(es?'es-ES':'ca-ES',{day:'numeric',month:'long'});
  let B=keep('bingo-mes');if(!B||!Array.isArray(B.c)||B.c.length!==16)B={i:0,c:Array(16).fill(0),f:0};
  const bin=u=>{const n=B.c.filter(Boolean).length,W=FI.filter(l=>l.every(i=>B.c[i])),tot=W.length*30+(n===16?90:0),fi=B.i&&Date.now()>B.i+MES;B.f=Math.min(B.f,tot);const falta=tot-B.f;keep('bingo-mes',B);
    bb.forEach((b,i)=>{b.setAttribute('aria-pressed',!!B.c[i]);b.disabled=!!fi;b.classList.toggle('win',W.some(l=>l.includes(i)))});
    $('bd').textContent=!B.i?t('El mes comença amb la primera casella','El mes empieza con la primera casilla'):fi?t('S’ha acabat el mes','Se ha acabado el mes'):t(`Fins al ${dia(B.i+MES)}`,`Hasta el ${dia(B.i+MES)}`);
    $('bt').textContent=falta?t(`Et toquen ${durada(falta)} extra`,`Te tocan ${durada(falta)} extra`):tot?t('Tot pagat!','¡Todo pagado!'):t('0 min extra','0 min extra');
    $('bn').textContent=t(`${n} de 16 excuses, ${W.length} ${W.length===1?'línia':'línies'}${n===16?' i bingo':''}.`,`${n} de 16 excusas, ${W.length} ${W.length===1?'línea':'líneas'}${n===16?' y bingo':''}.`)+(B.f?t(` Ja n’has fet ${durada(B.f)}.`,` Ya has hecho ${durada(B.f)}.`):'');$('bf').hidden=!falta;
    if(u&&tot>u.tot){say(n===16?'Bingo!':t('Línia! 30 minuts més.','¡Línea! 30 minutos más.'));if(!calm)bb.filter(b=>b.classList.contains('win')).forEach((b,i)=>b.animate([{transform:'none'},{transform:'scale(1.12) rotate(-3deg)'},{transform:'none'}],{duration:420,delay:i*50}))}
    wapp($('bw'),t(`Repte d’un mes: bingo d’excuses per no estudiar. Una línia són 30 minuts més d’estudi, i el bingo, 1 h 30 min. ${n?`Jo ja en porto ${n} de 16. `:''}T’hi apuntes?`,`Reto de un mes: bingo de excusas para no estudiar. Una línea son 30 minutos más de estudio, y el bingo, 1 h 30 min. ${n?`Yo ya llevo ${n} de 16. `:''}¿Te apuntas?`));return {tot}};
  let ult=bin();bb.forEach((b,i)=>b.addEventListener('click',()=>{B.c[i]=B.c[i]?0:1;if(!B.i)B.i=Date.now();ult=bin(ult)}));$('bf').addEventListener('click',()=>{B.f+=30;ult=bin(ult)});$('bx').addEventListener('click',()=>{B={i:0,c:Array(16).fill(0),f:0};ult=bin()});
}

// --- Amb amics ---
if($('deck')){
  const hm=m=>`${String(Math.floor(m/60)%24).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`,bb=all('#blk button'),nb=all('#num button');let blk=50,n=2;
  const plan=()=>{const [h,m]=($('hi').value||'17:00').split(':').map(Number);let x=h*60+m;const rest=blk>=40?10:5,L=[];
    for(let i=0;i<n;i++){L.push([x,x+blk,t(`Bloc ${i+1}, en silenci`,`Bloque ${i+1}, en silencio`),0,blk]);x+=blk;L.push([x,x+rest,t('Descans','Descanso'),1,rest]);x+=rest}
    L.push([x,x+30,t('Preguntes, sense apunts','Preguntas, sin apuntes'),0,30]);x+=30;
    $('ses').replaceChildren(...L.map(([a,b,s,r,w])=>{const li=el('li',null,r?'r':''),d=el('div');li.style.setProperty('--w',w);d.append(el('b',s));li.append(el('time',hm(a)+' – '+hm(b)),d);return li}));
    const l=$('ll').value.trim()||'…',q=$('ta').value.trim();
    $('msg').textContent=t(`Quedem a les ${hm(h*60+m)}. Lloc: ${l}.\n${n} blocs de ${blk} minuts en silenci, descansos junts i al final ens fem preguntes. A les ${hm(x)}, fora.\nDigueu què acabareu cadascú.${q?` Jo: ${q}.`:''}`,`Quedamos a las ${hm(h*60+m)}. Sitio: ${l}.\n${n} bloques de ${blk} minutos en silencio, descansos juntos y al final nos preguntamos. A las ${hm(x)}, fuera.\nDecid qué vais a terminar cada uno.${q?` Yo: ${q}.`:''}`)};
  const wag=()=>$('wag').href='https://wa.me/?text='+encodeURIComponent($('msg').textContent+'\n'+document.querySelector('link[rel=canonical]').href);new MutationObserver(wag).observe($('msg'),{childList:true,characterData:true,subtree:true});
  bb.forEach(b=>b.addEventListener('click',()=>{blk=+b.dataset.m;press(bb,b);plan()}));nb.forEach(b=>b.addEventListener('click',()=>{n=+b.dataset.m;press(nb,b);plan()}));['hi','ll','ta'].forEach(i=>$(i).addEventListener('input',plan));plan();
  const Q=t(['Explica-m’ho com si tingués deu anys.','Posa’m un exemple que no surti als apunts.','Digues-me tres idees del tema. Tens trenta segons.','Quina pregunta posaries tu a l’examen?','En què s’assemblen els dos últims conceptes? I en què no?','Dibuixa-ho sense escriure cap paraula.','Què és el que menys entens d’aquest tema?','Defineix-ho en una sola frase.','Per què és així i no a l’inrevés?','Digues una cosa falsa del tema i que l’altre trobi l’error.','Resumeix la pàgina que vulguis en deu paraules.','Què passaria si traiéssim aquesta part del tema?'],
   ['Explícamelo como si tuviera diez años.','Ponme un ejemplo que no salga en los apuntes.','Dime tres ideas del tema. Tienes treinta segundos.','¿Qué pregunta pondrías tú en el examen?','¿En qué se parecen los dos últimos conceptos? ¿Y en qué no?','Dibújalo sin escribir ninguna palabra.','¿Qué es lo que menos entiendes de este tema?','Defínelo en una sola frase.','¿Por qué es así y no al revés?','Di algo falso del tema y que el otro encuentre el error.','Resume la página que quieras en diez palabras.','¿Qué pasaría si quitáramos esta parte del tema?']);
  let bag=[],c=0;const deck=$('deck'),draw=()=>{if(!bag.length)bag=Q.map((_,i)=>i).sort(()=>Math.random()-.5);const i=bag.pop();$('qt').textContent=Q[i];$('qn').textContent=t(`Pregunta ${++c}`,`Pregunta ${++c}`).replace(/\d+/,c);deck.classList.remove('new');void deck.offsetWidth;deck.classList.add('new')};
  $('draw').addEventListener('click',draw);
  const wb=all('#when button'),D={a:[81,75],b:[40,61]},bars=k=>D[k].forEach((v,i)=>{$('b'+i).style.width=v+'%';$('v'+i).textContent=v+' %'});wb.forEach(b=>b.addEventListener('click',()=>{press(wb,b);bars(b.dataset.v);$('vs').textContent=b.dataset.v==='a'?t('Acabats d’estudiar, sembla que rellegir funciona millor.','Recién estudiado, parece que releer funciona mejor.'):t('Una setmana després, els que es van fer preguntes recorden molt més.','Una semana después, los que se hicieron preguntas recuerdan mucho más.')}));bars('a');
}
}
