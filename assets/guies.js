{
const $=i=>document.getElementById(i),es=document.documentElement.lang==='es';
const out=$('out'),plan=$('plan'),copy=$('copy');
if(out){
  const f=n=>n.toLocaleString(es?'es-ES':'ca-ES',{maximumFractionDigits:1}),r=x=>Math.round(x*2)/2;
  const range=(a,b)=>r(a)===r(b)?f(r(a)):f(r(a))+' a '+f(r(b));
  const calc=()=>{
    const [c,k,d]=['cr','cl','di'].map(i=>$(i).value===''?NaN:+$(i).value);
    if(!(c>0&&k>=0&&d>=1&&d<=7)){out.textContent=es?'Rellena los tres números para ver el resultado.':'Omple els tres números per veure el resultat.';return}
    // Un quadrimestre són entre 18 i 20 setmanes; un crèdit, entre 25 i 30 hores.
    const a=Math.max(0,c*25/20-k),b=Math.max(0,c*30/18-k);
    if(b===0){out.textContent=es?'Tus horas de clase ya cubren la referencia. Revisa los números.':'Les teves hores de classe ja cobreixen la referència. Revisa els números.';return}
    const big=document.createElement('b');big.textContent=range(a/d,b/d)+(es?' horas al día':' hores al dia');
    out.replaceChildren(big,(es?'Son ':'Són ')+range(a,b)+(es?' horas a la semana, aparte de las clases.':' hores a la setmana, a part de les classes.')+(b/d>8?(es?' Es mucho para mantenerlo: reparte en más días.':' És molt per mantenir-ho: reparteix-ho en més dies.'):''));
  };
  ['cr','cl','di'].forEach(i=>$(i).addEventListener('input',calc));calc();
}
if(plan){
  const v=i=>$(i).value.trim()||'…';
  const draw=()=>{const am=$('am').value.trim();plan.textContent=(es?`Cuando ${v('cu')}, haré ${v('ta')} en ${v('do')}.`:`Quan ${v('cu')}, faré ${v('ta')} a ${v('do')}.`)+(am?(es?` Y se lo contaré a ${am}.`:` I ho explicaré a ${am}.`):'')};
  ['cu','ta','do','am'].forEach(i=>$(i).addEventListener('input',draw));draw();
}
if(copy){const t=copy.textContent;copy.addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText($(copy.dataset.from).textContent);copy.textContent=es?'Copiado':'Copiat'}
  catch{copy.textContent=es?'Selecciona el texto y cópialo':'Selecciona el text i copia\'l'}
  setTimeout(()=>copy.textContent=t,1800)})}
}
