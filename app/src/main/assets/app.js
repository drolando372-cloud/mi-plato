'use strict';
const KEY='miplato.v1';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const pad=n=>String(n).padStart(2,'0');
const iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const parse=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const addDays=(s,n)=>{const d=parse(s);d.setDate(d.getDate()+n);return iso(d)};
const diff=(a,b)=>{const u=s=>{const d=parse(s);return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())};return Math.round((u(b)-u(a))/864e5)};
const today=()=>iso(new Date());
const fmt=(s,o)=>parse(s).toLocaleDateString('es-CO',o);
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const nf=(n,d=0)=>Number(n).toLocaleString('es-CO',{maximumFractionDigits:d});
const r0=Math.round;
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const DOW=['D','L','M','X','J','V','S'];

const MEALS=[['des','Desayuno'],['mm','Media mañana'],['alm','Almuerzo'],['mer','Merienda'],['cen','Cena'],['dor','Antes de dormir']];
const GROUP6=[['cer','Cereales, raíces y plátanos'],['fv','Frutas y verduras'],['lac','Lácteos'],['pro','Carnes, huevos y leguminosas'],['gra','Grasas'],['azu','Azúcares']];
const GROUPS=GROUP6.concat([['beb','Bebidas'],['sup','Suplementos']]);
const FAMN={rec:'Recipiente personal (500 ml)',vas:'Vaso personal (250 ml)',pal:'Palma de la mano',pun:'Puño o puñado',cda:'Cucharada sopera (15 ml)',cdta:'Cucharadita (5 ml)',ud:'Unidades y porciones',old:'Otras porciones'};
const ACT={sed:['Sedentario (casi sin ejercicio)',1.2],lig:['Ligero (1–3 días por semana)',1.375],mod:['Moderado (3–5 días por semana)',1.55],alto:['Alto (6–7 días por semana)',1.725],muy:['Muy alto (doble jornada o trabajo físico)',1.9]};

/* ---------- datos ---------- */
const DEF={profile:{done:false,sex:'m',age:25,height:175,weight:70,activity:'mod',surplus:300,prot:1.8},
  rem:{on:true,times:{des:'07:30',mm:'10:30',alm:'13:00',mer:'16:30',cen:'19:30',dor:'21:30'}}};
const isDate=s=>/^\d{4}-\d\d-\d\d$/.test(s), isTime=s=>/^([01]\d|2[0-3]):[0-5]\d$/.test(s);
const num=(v,d,a,b)=>(v===''||v===null||v===undefined||!Number.isFinite(+v))?d:Math.max(a,Math.min(b,+v));
const obj=o=>o&&typeof o==='object'&&!Array.isArray(o)?o:{};
const list=a=>Array.isArray(a)?a.filter(x=>x&&typeof x==='object'):[];
const sid=x=>typeof x==='string'&&/^[a-z0-9]+$/.test(x)?x:uid();
const grpOk=a=>Array.isArray(a)?a.filter(x=>GROUPS.some(g=>g[0]===x)):[];
function clean(raw){
  raw=obj(raw);const pr=obj(raw.profile),rm=obj(raw.rem),tm=obj(rm.times),D=DEF.profile;
  return{
    profile:{done:!!pr.done,sex:pr.sex==='f'?'f':'m',age:num(pr.age,D.age,18,90),height:num(pr.height,D.height,120,230),weight:num(pr.weight,D.weight,35,250),
      activity:ACT[pr.activity]?pr.activity:D.activity,surplus:num(pr.surplus,D.surplus,0,600),prot:num(pr.prot,D.prot,1.4,2)},
    log:list(raw.log).map(e=>({id:sid(e.id),date:isDate(e.date)?e.date:today(),meal:MEALS.some(m=>m[0]===e.meal)?e.meal:'des',
      name:String(e.name||'Alimento').slice(0,80),fid:String(e.fid||'').slice(0,40),g:num(e.g,0,0,10000),u:e.u==='ml'?'ml':'g',m:String(e.m||'').slice(0,70),
      k:num(e.k,0,0,10000),p:num(e.p,0,0,1000),f:num(e.f,0,0,1000),c:num(e.c,0,0,2000),grp:grpOk(e.grp)})),
    customs:list(raw.customs).map(x=>({id:sid(x.id),name:String(x.name||'Alimento').slice(0,60),grp:grpOk(x.grp),
      k:num(x.k,0,0,900),p:num(x.p,0,0,100),f:num(x.f,0,0,100),c:num(x.c,0,0,100),por:[[String((x.por&&x.por[0]&&x.por[0][0])||'1 porción').slice(0,30),num(x.por&&x.por[0]&&x.por[0][1],100,1,2000)]],u:x.u==='ml'?'ml':'g',s:x.s==='L'?'L':'U'})),
    fav:Array.isArray(raw.fav)?raw.fav.map(String).slice(0,300):[],
    weights:list(raw.weights).map(w=>({date:isDate(w.date)?w.date:today(),kg:num(w.kg,70,35,250)})).sort((a,b)=>a.date.localeCompare(b.date)),
    water:Object.fromEntries(Object.entries(obj(raw.water)).filter(([d])=>isDate(d)).map(([d,v])=>[d,num(v,0,0,10000)])),
    rem:{on:rm.on!==false,times:Object.fromEntries(MEALS.map(([k])=>[k,isTime(tm[k])?tm[k]:DEF.rem.times[k]]))}
  };
}
let db;try{db=clean(JSON.parse(localStorage.getItem(KEY)))}catch(e){db=clean({})}
function save(){try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){}schedule();render()}

const FMAP=Object.fromEntries(FOODS.map(f=>[f.id,f]));
const allFoods=()=>FOODS.concat(db.customs);
const findFood=id=>FMAP[id]||db.customs.find(c=>c.id===id);

/* ---------- metas (Mifflin-St Jeor + ISSN) ---------- */
function targets(p){
  const bmr=10*p.weight+6.25*p.height-5*p.age+(p.sex==='m'?5:-161);
  const tdee=bmr*ACT[p.activity][1];
  const kcal=r0((tdee+p.surplus)/10)*10;
  const prot=r0(p.prot*p.weight), fat=r0(kcal*.25/9), carb=Math.max(0,r0((kcal-prot*4-fat*9)/4));
  return{bmr:r0(bmr),tdee:r0(tdee),kcal,prot,fat,carb,perMeal:Math.min(40,Math.max(20,r0(.25*p.weight))),water:r0(p.weight*35/100)*100};
}
const entriesOn=d=>db.log.filter(e=>e.date===d);
const sum=es=>es.reduce((a,e)=>({k:a.k+e.k,p:a.p+e.p,f:a.f+e.f,c:a.c+e.c}),{k:0,p:0,f:0,c:0});
const scale=(f,g)=>({k:f.k*g/100,p:f.p*g/100,f:f.f*g/100,c:f.c*g/100});

/* ---------- avisos de comida ---------- */
function reminders(){
  if(!db.rem.on)return[];
  const out=[],now=Date.now(),t=today(),need=targets(db.profile).perMeal;
  for(let i=0;i<14;i++){
    const date=addDays(t,i);
    for(const[k,name]of MEALS){
      if(i===0&&entriesOn(date).some(e=>e.meal===k))continue;
      const[h,m]=db.rem.times[k].split(':').map(Number),d=parse(date);d.setHours(h,m,0,0);
      if(d.getTime()<=now)continue;
      out.push({when:d.getTime(),title:k==='dor'?'Antes de dormir':'Hora de '+name.toLowerCase(),
        text:k==='dor'?'30–40 g de proteína (leche, yogur o queso) apoyan la recuperación.':`Apunta a ${need} g de proteína o más en esta comida.`,alarm:false});
    }
  }
  return out;
}
function schedule(){if(window.Android)window.Android.schedule(JSON.stringify(reminders()))}

/* ---------- componentes ---------- */
const ICON={
 hoy:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.4"/>',
 dia:'<rect x="3.5" y="5" width="17" height="15.5" rx="3.5"/><path d="M8 3v4M16 3v4M3.5 10.2h17"/>',
 prog:'<path d="M5.5 20v-7M12 20V5M18.5 20v-10" stroke-width="2.8"/>',
 perfil:'<circle cx="12" cy="8.2" r="3.8"/><path d="M4.6 20c.8-4 3.8-6 7.4-6s6.6 2 7.4 6"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 des:'<path d="M3 18.5h18M6.2 18.5a5.8 5.8 0 0 1 11.6 0M12 4.5v3M4.8 9l1.9 1.9M19.2 9l-1.9 1.9"/>',
 mm:'<path d="M12 8.2C10 6.6 6 7.2 6 11.8 6 16.2 8.5 20 10.5 20c.8 0 1-.5 1.5-.5s.7.5 1.5.5c2 0 4.5-3.8 4.5-8.2C18 7.2 14 6.6 12 8.2z"/><path d="M12 8.2c0-2 1-3.6 2.6-4.4"/>',
 alm:'<path d="M5.5 3v6a3 3 0 0 0 6 0V3M8.5 12v9M17.5 21V3c-2.7 1.4-4 4.6-4 8h4"/>',
 mer:'<path d="M5 9.5h11V14a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5V9.5zM16 10.5h1.4a2.4 2.4 0 0 1 0 4.8H16M8.4 3.6c0 1 .8 1.2.8 2.3M12.2 3.6c0 1 .8 1.2.8 2.3"/>',
 cen:'<path d="M3.5 12.5h17a8.5 8.5 0 0 1-17 0zM8 8.8c0-1 .7-1.4.7-2.6M12 8.8c0-1 .7-1.4.7-2.6M16 8.8c0-1 .7-1.4.7-2.6"/>',
 dor:'<path d="M20 14.6A8.5 8.5 0 1 1 9.4 4a7 7 0 0 0 10.6 10.6z"/>'};
const ico=(k,cls)=>`<svg viewBox="0 0 24 24" aria-hidden="true"${cls?` class="${cls}"`:''}>${ICON[k]}</svg>`;
const GCOL={cer:'#f6c25b',fv:'#7ee0a0',lac:'#8ec5ff',pro:'#ff8a78',gra:'#ffd98a',azu:'#ff9ecb',beb:'#6db8ff',sup:'#b79cff'};
const MCOL={p:'#4ed6c1',c:'#f6c25b',f:'#ff8a78'};
const BRAND='<svg class="mark" viewBox="0 0 108 108" aria-label="Mi Plato"><defs><clipPath id="mk"><rect width="108" height="108" rx="30"/></clipPath></defs><g clip-path="url(#mk)"><rect width="108" height="108" fill="#F58A4B"/><circle cx="26" cy="20" r="64" fill="#FFB36B" fill-opacity=".6"/><circle cx="104" cy="108" r="58" fill="#D9552C" fill-opacity=".5"/><circle cx="54" cy="57" r="30" fill="#6B2209" fill-opacity=".28"/><circle cx="54" cy="54" r="30" fill="#FFF4E6"/><circle cx="54" cy="54" r="24" fill="#FFFAF3" stroke="#FFD7AE" stroke-width="2"/><g transform="rotate(-34 54 66) translate(54 66) scale(.88) translate(-54 -66)"><path d="M54 66C46.5 58.5 46.5 45 54 35C61.5 45 61.5 58.5 54 66Z" fill="#17A398"/></g><g transform="rotate(34 54 66) translate(54 66) scale(.88) translate(-54 -66)"><path d="M54 66C46.5 58.5 46.5 45 54 35C61.5 45 61.5 58.5 54 66Z" fill="#F0614F"/></g><path d="M54 66C46.5 58.5 46.5 45 54 35C61.5 45 61.5 58.5 54 66Z" fill="#F5A623"/></g></svg>';
function ring(k,t){const r=70,C=2*Math.PI*r,p=Math.min(1,k/Math.max(t,1));
  return`<svg class="ring" viewBox="0 0 180 180" role="img" aria-label="${r0(k)} de ${t} kcal"><circle class="rt" cx="90" cy="90" r="${r}"/><circle class="rp${k>t*1.05?' over':''}" cx="90" cy="90" r="${r}" stroke-dasharray="${(C*p).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 90 90)"/></svg>`}
const macro=(n,v,t,cls)=>{const r=24,C=2*Math.PI*r,p=Math.min(1,v/Math.max(t,1));
  return`<div class="card mc"><div class="mring"><svg viewBox="0 0 60 60"><circle class="t" cx="30" cy="30" r="${r}"/><circle class="v" cx="30" cy="30" r="${r}" stroke="${MCOL[cls]}" stroke-dasharray="${(C*p).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 30 30)"/></svg><span>${r0(v/Math.max(t,1)*100)}%</span></div><div class="nm"><span class="dot ${cls}"></span>${n}</div><div><b>${r0(v)}</b> <span class="of">/ ${t} g</span></div></div>`};
let gid=0;
function bars(vals,target,color,labels){
  const W=320,H=140,pt=12,pb=20,n=vals.length,sl=W/n,bw=Math.min(sl*.6,22),max=Math.max(target*1.2,...vals,1),y=v=>pt+(H-pt-pb)*(1-v/max),id='bg'+(++gid);
  let s=`<svg class="ch" viewBox="0 0 ${W} ${H}" role="img" aria-label="Últimos ${n} días"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${color}"/><stop offset="1" stop-color="${color}" stop-opacity=".45"/></linearGradient></defs>`;
  s+=`<line x1="0" x2="${W}" y1="${H-pb}" y2="${H-pb}" stroke="#ffffff1f"/>`;
  vals.forEach((v,i)=>{const x=sl*i+(sl-bw)/2,h=Math.max(0,H-pb-y(v));s+=(h>0?`<rect x="${x.toFixed(1)}" y="${y(v).toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="${Math.min(6,bw/2).toFixed(1)}" fill="url(#${id})"/>`:`<rect x="${x.toFixed(1)}" y="${H-pb-3}" width="${bw.toFixed(1)}" height="3" rx="1.5" fill="#ffffff1c"/>`)+`<text x="${(x+bw/2).toFixed(1)}" y="${H-5}" text-anchor="middle">${labels[i]}</text>`});
  const ty=y(target).toFixed(1),lb='meta '+nf(r0(target));
  return s+`<line x1="0" x2="${W}" y1="${ty}" y2="${ty}" stroke="${color}" stroke-opacity=".75" stroke-dasharray="3 5" stroke-linecap="round"/><rect x="${W-lb.length*5.6-12}" y="${(ty-17).toFixed(1)}" width="${lb.length*5.6+10}" height="15" rx="7.5" fill="#15110f" stroke="${color}" stroke-opacity=".5"/><text x="${W-7}" y="${(ty-6.5).toFixed(1)}" text-anchor="end" style="fill:${color};font-weight:700">${lb}</text></svg>`;
}
function line(pts){
  if(pts.length<2)return'';
  const W=320,H=140,p=16,t0=parse(pts[0].date).getTime(),span=Math.max(parse(pts[pts.length-1].date).getTime()-t0,6*864e5),id='lg'+(++gid);
  const ks=pts.map(q=>q.kg),mn=Math.min(...ks)-.5,mx=Math.max(...ks)+.5,X=q=>p+(W-2*p)*(parse(q.date).getTime()-t0)/span,Y=q=>p+(H-2*p-8)*(1-(q.kg-mn)/(mx-mn));
  const pl=pts.map(q=>X(q).toFixed(1)+','+Y(q).toFixed(1)).join(' ');
  return`<svg class="ch" viewBox="0 0 ${W} ${H}" role="img" aria-label="Evolución del peso"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb36b" stop-opacity=".35"/><stop offset="1" stop-color="#ffb36b" stop-opacity="0"/></linearGradient></defs><polygon points="${X(pts[0]).toFixed(1)},${H-14} ${pl} ${X(pts[pts.length-1]).toFixed(1)},${H-14}" fill="url(#${id})"/><polyline fill="none" stroke="#ffb36b" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round" points="${pl}"/>${pts.map(q=>`<circle cx="${X(q).toFixed(1)}" cy="${Y(q).toFixed(1)}" r="4" fill="#15110f" stroke="#ffb36b" stroke-width="2.4"/>`).join('')}<text x="${p}" y="${H-2}">${nf(mn+.5,1)} kg</text><text x="${W-p}" y="${H-2}" text-anchor="end">${nf(mx-.5,1)} kg</text></svg>`;
}

/* ---------- vistas ---------- */
let tab=db.profile.done?'hoy':'perfil', day=today(), month=today().slice(0,7);
const viewDate=()=>tab==='hoy'?today():day;
let lastTab=null;
function render(){
  $('#nav').innerHTML=[['hoy','Hoy'],['dia','Diario'],null,['prog','Progreso'],['perfil','Perfil']].map(t=>t?`<button data-tab="${t[0]}" class="${t[0]===tab?'on':''}">${ico(t[0])}${t[1]}</button>`:'<div class="gap"></div>').join('');
  const v=$('#view');v.className=tab!==lastTab?'enter':'';lastTab=tab;
  v.innerHTML={hoy:vHoy,dia:vDia,prog:vProg,perfil:vPerfil}[tab]();
}
function vHoy(){
  const p=db.profile;
  const hr=new Date().getHours(),hi=hr<12?'Buenos días':hr<19?'Buenas tardes':'Buenas noches';
  return`<header class="top"><div class="brand">${BRAND}<div><div class="hi">${hi} · ${esc(cap(fmt(today(),{weekday:'short',day:'numeric',month:'short'}).replace('.','')))}</div><h1>Mi Plato</h1></div></div><div class="goal">Ganar músculo<small>${p.surplus?'+'+p.surplus+' kcal al día':'mantenimiento'}</small></div></header>`+
  (p.done?'':'<div class="note" data-tab="perfil">Completa tu perfil para calcular tus metas →</div>')+dayView(today());
}
function dayView(date){
  const t=targets(db.profile),es=entriesOn(date),tot=sum(es),rem=t.kcal-tot.k,water=db.water[date]||0;
  let h=`<section class="card kc"><div class="ringbox">${ring(tot.k,t.kcal)}<div class="rc"><b>${nf(Math.abs(rem))}</b><span>${rem>=0?'kcal por comer':'kcal sobre la meta'}</span></div></div><div class="kst"><div><b>${nf(tot.k)}</b><span>consumidas</span></div><div><b>${nf(t.kcal)}</b><span>meta del día</span></div></div></section>`;
  h+=`<div class="macros">${macro('Proteína',tot.p,t.prot,'p')}${macro('Carbo.',tot.c,t.carb,'c')}${macro('Grasas',tot.f,t.fat,'f')}</div>`;
  const dp=water/Math.max(t.water/8,1),drops=[...Array(8)].map((_,i)=>`<svg viewBox="0 0 24 24" class="${dp>=i+1?'on':dp>=i+.5?'half':''}"><path d="M12 3C9 7.2 6.4 10.2 6.4 13.9a5.6 5.6 0 0 0 11.2 0C17.6 10.2 15 7.2 12 3z"/></svg>`).join('');
  h+=`<div class="card wat"><div><b>Agua</b><div class="drops">${drops}</div><span class="mut">${nf(water)} / ${nf(t.water)} ml (meta aprox.)</span></div><div class="row"><button class="sm" data-water="-250" aria-label="Quitar 250 ml">−</button><button class="sm pri" data-water="250">+250 ml</button></div></div>`;
  h+='<h2>Comidas</h2>';
  const yest=entriesOn(addDays(date,-1));
  for(const[k,name]of MEALS){
    const me=es.filter(e=>e.meal===k),s=sum(me),need=k==='dor'?30:t.perMeal,time=db.rem.times[k];
    h+=`<section class="meal"><div class="mh"><div><span class="mi">${ico(k)}</span><div><b>${name}</b><span class="mut">${time} · ${nf(s.k)} kcal</span></div></div><div class="mr">${me.length?`<span class="pill ${s.p>=need?'ok':'low'}">${r0(s.p)} g prot.</span>`:`<span class="pill">meta ≥ ${need} g prot.</span>`}<button class="add" data-add="${k}" aria-label="Agregar a ${name}">${ico('plus')}</button></div></div>`;
    h+=me.map(e=>`<div class="ent" data-ent="${e.id}"><div><b>${esc(e.name)}</b><div class="mut">${e.m?esc(e.m)+' · ':''}${e.g?nf(e.g)+(e.u==='ml'?' ml':' g')+' · ':''}P ${r0(e.p)} · C ${r0(e.c)} · G ${r0(e.f)}</div></div><span>${r0(e.k)} kcal</span></div>`).join('');
    if(!me.length&&yest.some(e=>e.meal===k))h+=`<button class="sm rep" data-repeat="${k}">Repetir lo de ayer</button>`;
    else if(!me.length)h+='<div class="hintline">Toca + para registrar esta comida</div>';
    h+='</section>';
  }
  const on=new Set(es.flatMap(e=>e.grp));
  h+=`<section class="card"><h2 style="margin-top:0">Plato saludable</h2><div class="chips">${GROUP6.map(([k,n])=>`<span class="chip ${on.has(k)?'on':''}">${n}</span>`).join('')}</div><div class="mut" style="margin-top:8px">Las guías alimentarias de Colombia piden variedad de los seis grupos cada día.</div></section>`;
  return h;
}
function vDia(){
  const[y,m]=month.split('-').map(Number),off=(new Date(y,m-1,1).getDay()+6)%7,n=new Date(y,m,0).getDate(),days=new Set(db.log.map(e=>e.date));
  let h=`<div class="row"><button data-month="-1" aria-label="Mes anterior">‹</button><div class="grow center"><h1 style="font-size:22px">${esc(cap(fmt(month+'-01',{month:'long',year:'numeric'})))}</h1></div><button data-month="1" aria-label="Mes siguiente">›</button></div><section class="card" style="margin-top:12px"><div class="month">`+['L','M','X','J','V','S','D'].map(d=>`<div class="mut">${d}</div>`).join('')+'<div></div>'.repeat(off);
  for(let d=1;d<=n;d++){const date=`${month}-${pad(d)}`;h+=`<button data-pick="${date}" class="${date===today()?'today':''} ${date===day?'sel':''}">${d}<i class="${days.has(date)?'on':''}"></i></button>`}
  return h+`</div></section><h2 class="dh">${esc(cap(fmt(day,{weekday:'long',day:'numeric',month:'long'})))}</h2>`+dayView(day);
}
function protOk(d){return sum(entriesOn(d)).p>=.9*targets(db.profile).prot&&entriesOn(d).length>0}
let pd=7;
function vProg(){
  const t=targets(db.profile),ws=db.weights,n=pd,days=[...Array(n)].map((_,i)=>addDays(today(),i-n+1)),tots=days.map(d=>sum(entriesOn(d))),wat=days.map(d=>db.water[d]||0);
  const d7=[...Array(7)].map((_,i)=>addDays(today(),i-6));
  const lab=days.map((d,i)=>n<=7?DOW[parse(d).getDay()]:(i%5===0||i===n-1?String(parse(d).getDate()):''));
  let streak=0,d=today();if(!protOk(d))d=addDays(d,-1);while(protOk(d)&&streak<400){streak++;d=addDays(d,-1)}
  const done=d7.filter(protOk).length;
  const rec=ws.filter(w=>diff(w.date,today())<=28);let rate=null;
  if(rec.length>=2&&diff(rec[0].date,rec[rec.length-1].date)>=6){const x0=parse(rec[0].date).getTime(),xs=rec.map(w=>(parse(w.date).getTime()-x0)/864e5),mx=xs.reduce((a,b)=>a+b)/xs.length,my=rec.reduce((a,w)=>a+w.kg,0)/rec.length;
    rate=xs.reduce((a,x,i)=>a+(x-mx)*(rec[i].kg-my),0)/xs.reduce((a,x)=>a+(x-mx)**2,0)*7}
  let hint='Registra tu peso al menos una vez por semana (misma hora, en ayunas) para ver tu ritmo.';
  if(rate!==null)hint=rate>.5?'Subes rápido (más de 0,5 kg por semana): parte de lo ganado puede ser grasa. Considera bajar 100–200 kcal.':rate<.1?'Casi no cambia tu peso. Si llevas 2 semanas así, prueba subir 100–200 kcal.':'Buen ritmo: entre 0,1 y 0,5 kg por semana es un rango orientativo para ganar músculo con poca grasa.';
  const last=ws[ws.length-1];
  const ind=[['Calorías','kcal',tots.map(x=>r0(x.k)),t.kcal,'#ffb870'],['Proteína','g',tots.map(x=>r0(x.p)),t.prot,'#46c8b8'],['Carbohidratos','g',tots.map(x=>r0(x.c)),t.carb,'#f0b455'],['Grasas','g',tots.map(x=>r0(x.f)),t.fat,'#fa8f7a'],['Agua','ml',wat,t.water,'#6fb7ff']];
  const avg=v=>{const a=v.filter(x=>x>0);return a.length?r0(a.reduce((x,y)=>x+y,0)/a.length):0};
  const reg=v=>v.filter(x=>x>0).length;
  const sumRows=ind.map(([nm,u,v,tg,col])=>{const a=avg(v),pc=tg?r0(a/tg*100):0;return`<div class="prow"><div class="ph"><b>${nm}</b><span class="mut">${a?nf(a)+' '+u+' · '+pc+' % de '+nf(tg):'sin registros'}</span></div><div class="bar"><i style="width:${Math.min(100,pc)}%;background:${col}"></i></div></div>`}).join('');
  const charts=ind.map(([nm,u,v,tg,col])=>`<section class="card"><h2 style="margin-top:0">${nm} · ${n} días</h2>${bars(v,tg,col,lab)}<div class="stat"><div><b>${nf(avg(v))}</b><span>${u} promedio (días con registro)</span></div><div><b>${reg(v)}/${n}</b><span>días con registro</span></div></div></section>`).join('');
  return`<h1>Progreso</h1><div class="chips" style="margin-top:12px"><button class="chip ${n===7?'on':''}" data-pd="7">7 días</button><button class="chip ${n===30?'on':''}" data-pd="30">30 días</button></div>
  <section class="card" style="margin-top:12px"><h2 style="margin-top:0">Peso</h2><form data-form="weight" class="row"><div class="grow"><input name="kg" type="number" step="0.1" min="35" max="250" required placeholder="kg de hoy" value="${last&&last.date===today()?last.kg:''}"></div><button class="pri">Guardar</button></form>${line(ws.slice(-30))}<div class="stat"><div><b>${last?nf(last.kg,1):'—'}</b><span>kg actual</span></div><div><b>${rate===null?'—':(rate>0?'+':'')+nf(rate,2)}</b><span>kg por semana</span></div></div><div class="hint">${hint}</div></section>
  <section class="card"><h2 style="margin-top:0">Resumen · ${n} días</h2>${sumRows}<div class="stat"><div><b>${done}/7</b><span>días con ≥90 % de la proteína</span></div><div><b>${streak}</b><span>racha de proteína</span></div></div></section>${charts}`;
}
function vPerfil(){
  const p=db.profile,t=targets(p),o=(arr,v)=>arr.map(([k,n])=>`<option value="${k}" ${String(k)===String(v)?'selected':''}>${n}</option>`).join('');
  return`<h1>Perfil</h1><div class="mut">Hecha para adultos sanos que entrenan fuerza. No reemplaza a un médico ni a un nutricionista.</div>
  ${p.done?'':'<div class="note" style="margin-top:12px;cursor:default">Completa estos datos y pulsa Guardar para calcular tus metas.</div>'}
  <form data-form="profile"><section class="card" style="margin-top:12px"><div class="grid2"><div><label>Sexo</label><select name="sex">${o([['m','Hombre'],['f','Mujer']],p.sex)}</select></div><div><label>Edad</label><input name="age" type="number" min="18" max="90" required value="${p.age}"></div><div><label>Estatura (cm)</label><input name="height" type="number" min="120" max="230" required value="${p.height}"></div><div><label>Peso (kg)</label><input name="weight" type="number" step="0.1" min="35" max="250" required value="${p.weight}"></div></div>
  <label>Nivel de actividad</label><select name="activity">${o(Object.entries(ACT).map(([k,v])=>[k,v[0]]),p.activity)}</select>
  <div class="grid2"><div><label>Superávit de calorías</label><select name="surplus">${o([[0,'Mantener (0)'],[150,'+150 kcal'],[300,'+300 kcal'],[450,'+450 kcal'],[600,'+600 kcal']],p.surplus)}</select></div><div><label>Proteína (g por kg)</label><select name="prot">${o([[1.4,'1,4'],[1.6,'1,6'],[1.8,'1,8'],[2,'2,0']],p.prot)}</select></div></div></section>
  <h2>Recordatorios de comidas</h2><section class="card"><label class="check" style="margin-top:0"><input type="checkbox" name="remon" ${db.rem.on?'checked':''}> Avisarme a la hora de comer</label><div class="times">${MEALS.map(([k,n])=>`<span>${n}</span><input type="time" name="t_${k}" value="${db.rem.times[k]}" required>`).join('')}</div></section>
  <p><button class="pri" style="width:100%">Guardar perfil</button></p></form>
  <section class="card"><h2 style="margin-top:0">Tus metas</h2><div class="stat"><div><b>${nf(t.kcal)}</b><span>kcal</span></div><div><b>${t.prot}</b><span>g proteína</span></div></div><div class="stat" style="margin-top:8px"><div><b>${t.carb}</b><span>g carbohidratos</span></div><div><b>${t.fat}</b><span>g grasas</span></div></div><p><button class="sm" data-act="how">¿Cómo se calculan?</button></p></section>
  <h2>Datos</h2><p class="row"><button data-act="export">Exportar copia</button><button data-act="import">Importar copia</button><button data-act="notif">Permisos de avisos</button></p>
  <div class="mut">Valores nutricionales: Tabla de Composición de Alimentos Colombianos (ICBF) y referencias aproximadas. Cada alimento indica su fuente.</div>`;
}

/* ---------- hojas: agregar, editar, crear ---------- */
let A=null;
function sheet(html){const s=$('#sheet');s.innerHTML=`<div class="sh">${html}</div>`;s.hidden=false}
function closeSheet(){$('#sheet').hidden=true;$('#sheet').innerHTML='';A=null}
function recents(){const seen=[];for(const e of db.log.slice().reverse()){if(e.fid&&!seen.includes(e.fid)&&findFood(e.fid))seen.push(e.fid);if(seen.length>=20)break}return seen.map(findFood)}
function foodsList(){
  let l;
  if(A.q.trim()){const ts=norm(A.q).split(/\s+/).filter(Boolean);l=allFoods().filter(f=>ts.every(t=>norm(f.name).includes(t)))}
  else if(A.flt==='fav')l=allFoods().filter(f=>db.fav.includes(f.id));
  else if(A.flt==='rec')l=recents();
  else l=allFoods();
  if(A.grp)l=l.filter(f=>f.grp.includes(A.grp));
  return l.slice(0,600);
}
function resultsHtml(){
  const l=foodsList();
  if(!l.length)return`<div class="mut" style="padding:14px 4px">${A.flt==='fav'?'Aún no tienes favoritos. Toca la estrella de un alimento.':A.flt==='rec'?'Todavía no hay recientes.':'Sin resultados. Puedes crear el alimento.'}</div>`;
  return l.map(f=>`<div class="fi" data-food="${f.id}"><div><i class="gd" style="background:${GCOL[f.grp[0]]||'#a99c90'}"></i><b>${esc(f.name)}</b><div class="mut">${f.k} kcal · P ${f.p} · C ${f.c} · G ${f.f} (100 ${f.u||'g'}) <span class="src q${esc(String(f.q||'C').charAt(0))}">${SRC[f.s]||''}${f.q?' · '+f.q:''}</span></div></div><span class="star" data-fav="${f.id}" aria-label="Favorito">${db.fav.includes(f.id)?'★':'☆'}</span></div>`).join('');
}
function openAdd(meal){
  A={meal,date:viewDate(),q:'',grp:'',flt:recents().length?'rec':'all'};renderAdd();
}
function renderAdd(){
  const mn=MEALS.find(m=>m[0]===A.meal)[1],fl=(k,n)=>`<button class="chip ${A.flt===k&&!A.grp?'on':''}" data-flt="${k}">${n}</button>`;
  sheet(`<div class="shh"><h2>Agregar a ${mn}</h2><button class="sm" data-act="close">Cerrar</button></div><input id="q" type="search" placeholder="Buscar: arepa, pollo, ajiaco…" value="${esc(A.q)}" autocomplete="off">
  <div class="chips scroll" style="margin:12px 0">${fl('rec','Recientes')}${fl('fav','★ Favoritos')}${fl('all','Todos')}${GROUPS.map(([k,n])=>`<button class="chip ${A.grp===k?'on':''}" data-grp="${k}">${n}</button>`).join('')}</div>
  <div id="results">${resultsHtml()}</div><div class="row" style="margin-top:12px"><button data-act="newfood">+ Crear alimento</button><button data-act="quick">Entrada rápida</button></div>`);
}
const unit=f=>f.u==='ml'?'ml':'g';
function measuresOf(f){
  const out=(f.m||[]).map(x=>({l:x[0],a:x[1],v:x[2],fam:x[3],q:x[4],n:NOTES[x[5]]||''}));
  const have=new Set(out.map(x=>x.l));
  const fam=new Set(out.map(x=>x.fam));
  (f.por||[]).forEach(p=>{const l=String(p[0]);
    if(have.has(l)||(fam.has('cdta')&&/cucharadita/i.test(l))||(fam.has('cda')&&/cucharada/i.test(l)&&!/cucharadita/i.test(l))||(fam.has('vas')&&/vaso/i.test(l)))return;
    out.push({l:l,a:+p[1],v:0,fam:'old',q:'',n:''})});
  return out;
}
function defaultMeasure(ms){
  for(const pref of ['½ recipiente','1 vaso','1 palma']){const i=ms.findIndex(m=>m.l===pref);if(i>=0)return i}
  const find=fn=>ms.findIndex(fn);let i;
  if((i=find(m=>m.fam==='ud'&&/^1 /.test(m.l)))>=0)return i;
  if((i=find(m=>m.fam==='pun'&&/^1 /.test(m.l)))>=0)return i;
  if((i=find(m=>m.fam==='old'&&/^1 /.test(m.l)))>=0)return i;
  if((i=find(m=>m.fam==='cda'))>=0)return i;
  return 0;
}
const grams=()=>{if(A.gr!==''&&+A.gr>0)return+A.gr;const m=A.ms[A.port];return m?m.a*A.qty:0};
function prevHtml(){
  const g=grams(),n=scale(A.food,g),t=targets(db.profile),u=unit(A.food),m=A.ms[A.port],exact=A.gr!==''&&+A.gr>0;
  if(!g)return`<div class="mut">Elige una medida o escribe la cantidad exacta en ${u}.</div>`;
  const vol=!exact&&m&&m.v&&u==='g'?` (${nf(m.v*A.qty,1)} ml)`:'';
  const how=exact?'cantidad exacta':`${esc(m.l)}${A.qty!==1?' × '+nf(A.qty,1):''}`;
  return`<div class="big">${r0(n.k)} kcal <span class="mut">· ${nf(g,1)} ${u}${vol}</span></div><div class="mut">${how}</div><div class="mut">Proteína ${nf(n.p,1)} g (${r0(n.p/t.prot*100)} % de tu meta) · Carbo. ${nf(n.c,1)} g · Grasas ${nf(n.f,1)} g</div>`+
    (!exact&&m&&m.q?`<div class="mut" style="margin-top:4px">Confianza de la medida: ${esc(m.q)}${m.n?' · '+esc(m.n):''}</div>`:'');
}
function renderDetail(f){
  const ms=measuresOf(f),u=unit(f);A.food=f;A.ms=ms;A.port=ms.length?defaultMeasure(ms):-1;A.qty=1;A.gr='';
  const fams=['rec','vas','pal','pun','cda','cdta','ud','old'].filter(k=>ms.some(m=>m.fam===k));
  const chips=fams.map(k=>`<div class="mut" style="margin:8px 0 4px">${FAMN[k]}</div><div class="chips">${ms.map((m,i)=>m.fam===k?`<button class="chip ${i===A.port?'on':''}" data-port="${i}">${esc(m.l)} · ${nf(m.a,1)} ${u}</button>`:'').join('')}</div>`).join('');
  const lab=f.grp.some(x=>['sup','beb','azu'].includes(x))?`<p><button class="sm" data-act="label">¿Producto de marca? Usar su etiqueta</button></p>`:'';
  sheet(`<div class="shh"><button class="sm" data-act="back">‹ Volver</button><button class="sm" data-act="close">Cerrar</button></div><h2 style="font-size:19px;text-transform:none;letter-spacing:0;color:var(--ink);margin:0">${esc(f.name)}</h2><div class="mut">${SRC[f.s]||''}${f.q?' · confianza '+f.q:''} · ${f.k} kcal por 100 ${u} · P ${f.p} · C ${f.c} · G ${f.f}</div>
  <label>Medida</label>${chips||`<div class="mut">Este alimento aún no trae medidas domésticas: escribe la cantidad exacta en ${u}.</div>`}
  <div class="grid2"><div><label>Cantidad (veces la medida)</label><input id="qty" type="number" step="0.5" min="0.5" value="1"></div><div><label>o ${u==='ml'?'ml':'gramos'} exactos</label><input id="gr" type="number" step="1" min="1" placeholder="opcional"></div></div>
  <div class="prev" id="prev">${prevHtml()}</div><div class="row"><button class="pri grow" data-act="doadd">Agregar</button><button data-fav="${f.id}" class="star" id="favbtn">${db.fav.includes(f.id)?'★':'☆'}</button></div>${lab}
  <details class="inf"><summary>Fuente y notas</summary><div class="mut">${esc(f.fs||SRC[f.s]||'')}${f.obs?'<br>'+esc(f.obs):''}<br>Las medidas son aproximadas: dependen de cuánto llenes el utensilio. Prevalece la etiqueta del producto real.</div></details>`);
}
function pushEntry(f,g,meal,date,m){
  const n=scale(f,g);db.log.push({id:uid(),date,meal,name:f.name,fid:f.id,g,u:unit(f),m:m||'',k:n.k,p:n.p,f:n.f,c:n.c,grp:f.grp});
}
function openEdit(id){
  const e=db.log.find(x=>x.id===id);if(!e)return;A={edit:e,gr:e.g};
  sheet(`<div class="shh"><h2>${esc(e.name)}</h2><button class="sm" data-act="close">Cerrar</button></div>
  ${e.g?`<label>${e.u==='ml'?'Mililitros':'Gramos'}</label><input id="egr" type="number" min="1" step="1" value="${r0(e.g)}"><div class="prev" id="eprev">${r0(e.k)} kcal · P ${nf(e.p,1)} · C ${nf(e.c,1)} · G ${nf(e.f,1)}</div>`:`<div class="prev">${r0(e.k)} kcal · P ${nf(e.p,1)} · C ${nf(e.c,1)} · G ${nf(e.f,1)}</div>`}
  <div class="row"><button class="pri grow" data-act="saveedit">Guardar</button><button class="del" data-act="delent">Eliminar</button></div>`);
}
function openNew(pre){
  pre=pre||{};A=A||{};A.brand=!!pre.brand;
  sheet(`<div class="shh"><h2>${pre.brand?'Producto de marca':'Crear alimento'}</h2><button class="sm" data-act="back">‹ Volver</button></div><form data-form="newfood">
  <label>${pre.brand?'Marca y producto':'Nombre'}</label><input name="name" required maxlength="60" placeholder="${pre.brand?'Ej. Marca X · Proteína sabor vainilla':'Ej. Empanada de carne'}">
  <div class="grid2"><div><label>Grupo</label><select name="grp"><option value="">Sin grupo</option>${GROUPS.map(([k,n])=>`<option value="${k}" ${pre.grp===k?'selected':''}>${n}</option>`).join('')}</select></div>
  <div><label>Se mide en</label><select name="u"><option value="g">Gramos (g)</option><option value="ml" ${pre.u==='ml'?'selected':''}>Mililitros (ml)</option></select></div></div>
  <label>Los valores de la etiqueta son…</label><select name="base"><option value="p100">por 100 g / 100 ml</option><option value="porc" ${pre.brand?'selected':''}>por porción (la que dice la etiqueta)</option></select>
  <div class="grid2"><div><label>Calorías (kcal)</label><input name="k" type="number" step="any" min="0" required></div><div><label>Proteína (g)</label><input name="p" type="number" step="any" min="0" required></div><div><label>Carbohidratos (g)</label><input name="c" type="number" step="any" min="0" required></div><div><label>Grasas (g)</label><input name="f" type="number" step="any" min="0" required></div></div>
  <div class="grid2"><div><label>Porción (nombre)</label><input name="pn" value="1 porción" maxlength="30"></div><div><label>Porción (g o ml)</label><input name="pg" type="number" min="1" max="2000" value="100" required></div></div>
  <p><button class="pri" style="width:100%">Guardar y elegir</button></p></form>`);
}
function openQuick(){
  sheet(`<div class="shh"><h2>Entrada rápida</h2><button class="sm" data-act="back">‹ Volver</button></div><div class="mut">Para sumar algo sin buscarlo: escribe los totales de lo que comiste.</div><form data-form="quick">
  <label>Nombre</label><input name="name" required maxlength="60" placeholder="Ej. Almuerzo en el trabajo">
  <div class="grid2"><div><label>Calorías (kcal)</label><input name="k" type="number" step="any" min="0" max="5000" required></div><div><label>Proteína (g)</label><input name="p" type="number" step="any" min="0" max="500" value="0"></div><div><label>Carbohidratos (g)</label><input name="c" type="number" step="any" min="0" max="800" value="0"></div><div><label>Grasas (g)</label><input name="f" type="number" step="any" min="0" max="500" value="0"></div></div>
  <p><button class="pri" style="width:100%">Agregar</button></p></form>`);
}
function openHow(){
  const t=targets(db.profile),p=db.profile;
  sheet(`<div class="shh"><h2>¿Cómo se calculan tus metas?</h2><button class="sm" data-act="close">Cerrar</button></div>
  <p><b>Gasto diario:</b> metabolismo basal (fórmula Mifflin-St Jeor) × factor de actividad = <b>${nf(t.tdee)} kcal</b>.</p>
  <p><b>Meta de calorías:</b> gasto + superávit (${p.surplus} kcal) = <b>${nf(t.kcal)} kcal</b>. El superávit es una referencia editable, no una verdad absoluta: ajústalo según cómo cambie tu peso.</p>
  <p><b>Proteína:</b> ${p.prot} g por kg = <b>${t.prot} g</b>. La posición de la Sociedad Internacional de Nutrición Deportiva (ISSN, 2017) indica 1,4–2,0 g/kg al día para ganar músculo.</p>
  <p><b>Por comida:</b> unos 0,25 g/kg (mínimo 20 g, tope 40 g) = <b>${t.perMeal} g</b>, repartidas cada 3–4 horas. Antes de dormir, 30–40 g de proteína (como la del yogur, la leche o el queso).</p>
  <p><b>Grasas:</b> 25 % de las calorías = <b>${t.fat} g</b>. <b>Carbohidratos:</b> el resto = <b>${t.carb} g</b>.</p>
  <p><b>Medidas caseras:</b> cada alimento tiene sus propias equivalencias (recipiente de 500 ml, vaso de 250 ml, cucharada de 15 ml, cucharadita de 5 ml, palma, puño o unidades). Nunca se usa «1 ml = 1 g»: el peso depende de la densidad del alimento. Los nutrientes = valor por 100 g (o 100 ml) × cantidad ÷ 100. Las medidas con confianza B o C son aproximadas; si tienes la etiqueta o puedes pesar una vez tu porción habitual, eso prevalece.</p>\n  <p class="mut">Agua: 35 ml por kg es una estimación general, no una norma oficial.</p>`);
}

/* ---------- eventos ---------- */
let toastTimer;
function toast(msg,action,fn){
  const t=$('#toast');t.innerHTML=`<span>${esc(msg)}</span>`;
  if(action){const b=document.createElement('button');b.textContent=action;b.onclick=()=>{t.hidden=true;fn()};t.appendChild(b)}
  t.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.hidden=true,action?6000:2500);
}
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-fav],[data-food],[data-tab],[data-add],[data-ent],[data-flt],[data-grp],[data-port],[data-act],[data-water],[data-repeat],[data-month],[data-pick],[data-pd],#fab');
  if(!el){if(e.target.id==='sheet')closeSheet();return}
  const d=el.dataset;
  if(d.fav!==undefined){
    const i=db.fav.indexOf(d.fav);i<0?db.fav.push(d.fav):db.fav.splice(i,1);
    try{localStorage.setItem(KEY,JSON.stringify(db))}catch(x){}
    if(A&&A.food)$('#favbtn').textContent=db.fav.includes(d.fav)?'★':'☆';else if(A&&$('#results'))$('#results').innerHTML=resultsHtml();
    e.stopPropagation();return;
  }
  if(el.id==='fab')openAdd(MEALS[mealNow()][0]);
  else if(d.tab){tab=d.tab;closeSheet();render();scrollTo(0,0)}
  else if(d.add)openAdd(d.add);
  else if(d.ent)openEdit(d.ent);
  else if(d.food)renderDetail(findFood(d.food));
  else if(d.flt){A.flt=d.flt;A.grp='';A.q='';renderAdd()}
  else if(d.grp){A.grp=A.grp===d.grp?'':d.grp;renderAdd()}
  else if(d.port!==undefined){A.port=+d.port;A.gr='';$('#gr').value='';document.querySelectorAll('[data-port]').forEach(b=>b.classList.toggle('on',b===el));$('#prev').innerHTML=prevHtml()}
  else if(d.water){const k=viewDate();db.water[k]=Math.max(0,(db.water[k]||0)+ +d.water);save()}
  else if(d.repeat){const date=viewDate();entriesOn(addDays(date,-1)).filter(x=>x.meal===d.repeat).forEach(x=>db.log.push({...x,id:uid(),date}));save();toast('Copiado de ayer')}
  else if(d.month){const x=parse(month+'-01');x.setMonth(x.getMonth()+ +d.month);month=iso(x).slice(0,7);render()}
  else if(d.pick){day=d.pick;render()}
  else if(d.pd){pd=+d.pd;render()}
  else act(d.act);
});
function mealNow(){const h=new Date().getHours();return h<9?0:h<12?1:h<15?2:h<18?3:h<21?4:5}
function act(a){
  if(a==='close')closeSheet();
  else if(a==='back'){A?renderAdd():closeSheet()}
  else if(a==='doadd'){
    const g=grams(),f=A.food,meal=A.meal,date=A.date;if(!g){toast('Elige una medida o escribe la cantidad');return}const mm=A.ms[A.port],ml=(A.gr!==''&&+A.gr>0)||!mm?'':mm.l+(A.qty!==1?' × '+nf(A.qty,1):'');pushEntry(f,g,meal,date,ml);const id=db.log[db.log.length-1].id;closeSheet();save();
    toast('Agregado: '+f.name,'Deshacer',()=>{db.log=db.log.filter(x=>x.id!==id);save()});
  }
  else if(a==='saveedit'){const e=A.edit,g=+($('#egr')&&$('#egr').value);if(e.g&&g>0){const r=g/e.g;e.k*=r;e.p*=r;e.f*=r;e.c*=r;e.g=g}closeSheet();save()}
  else if(a==='delent'){const b=document.querySelector('[data-act=delent]');if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Toca otra vez';return}const id=A.edit.id;db.log=db.log.filter(x=>x.id!==id);closeSheet();save()}
  else if(a==='newfood')openNew();
  else if(a==='label')openNew({brand:true,grp:A.food.grp[0],u:A.food.u});
  else if(a==='quick')openQuick();
  else if(a==='how')openHow();
  else if(a==='export'){const text=JSON.stringify(db);if(window.Android)window.Android.share(text);else{sheet(`<div class="shh"><h2>Tu copia</h2><button class="sm" data-act="close">Cerrar</button></div><textarea readonly>${esc(text)}</textarea>`)}}
  else if(a==='import')sheet(`<div class="shh"><h2>Importar copia</h2><button class="sm" data-act="close">Cerrar</button></div><div class="mut">Reemplaza todos los datos actuales.</div><form data-form="import"><textarea name="t" required></textarea><p><button class="pri" style="width:100%">Importar</button></p></form>`);
  else if(a==='notif'){if(window.Android)window.Android.askNotifications();else toast('Disponible en la app Android')}
}
document.addEventListener('input',e=>{
  const id=e.target.id;if(!A)return;
  if(id==='q'){A.q=e.target.value;$('#results').innerHTML=resultsHtml()}
  else if(id==='qty'){A.qty=Math.max(.5,+e.target.value||1);A.gr='';$('#gr').value='';$('#prev').innerHTML=prevHtml()}
  else if(id==='gr'){A.gr=e.target.value;$('#prev').innerHTML=prevHtml()}
  else if(id==='egr'){const g=+e.target.value,en=A.edit;if(g>0&&en.g){const r=g/en.g;$('#eprev').textContent=`${r0(en.k*r)} kcal · P ${nf(en.p*r,1)} · C ${nf(en.c*r,1)} · G ${nf(en.f*r,1)}`}}
});
document.addEventListener('submit',e=>{
  e.preventDefault();const f=e.target,v=Object.fromEntries(new FormData(f)),kind=f.dataset.form;
  if(kind==='profile'){
    db.profile={done:true,sex:v.sex,age:v.age,height:v.height,weight:v.weight,activity:v.activity,surplus:v.surplus,prot:v.prot};
    db.rem.on=!!v.remon;MEALS.forEach(([k])=>{if(isTime(v['t_'+k]))db.rem.times[k]=v['t_'+k]});
    db=clean(db);tab='hoy';save();scrollTo(0,0);toast('Perfil guardado');
  }else if(kind==='weight'){
    const kg=num(v.kg,0,35,250);if(!kg)return;const t=today(),w=db.weights.find(x=>x.date===t);w?w.kg=kg:db.weights.push({date:t,kg});
    db.weights.sort((a,b)=>a.date.localeCompare(b.date));db.profile.weight=db.weights[db.weights.length-1].kg;save();toast('Peso guardado · metas actualizadas');
  }else if(kind==='newfood'){
    const pg=num(v.pg,100,1,2000),r=v.base==='porc'?100/pg:1;
    const k=num(+v.k*r,0,0,900),p=num(+v.p*r,0,0,100),c=num(+v.c*r,0,0,100),fa=num(+v.f*r,0,0,100);
    if(p+c+fa>100.5){toast('Proteína + carbo. + grasas no pueden pasar de 100 g por 100 g (revisa si son valores por porción)');return}
    const food={id:'c'+uid(),name:String(v.name).trim().slice(0,60)||'Alimento',grp:grpOk(v.grp?[v.grp]:[]),k,p,f:fa,c,por:[[String(v.pn||'1 porción').slice(0,30),pg]],u:v.u==='ml'?'ml':'g',s:(A&&A.brand)?'L':'U'};
    db.customs.push(food);try{localStorage.setItem(KEY,JSON.stringify(db))}catch(x){}renderDetail(food);
  }else if(kind==='quick'){
    const q={id:uid(),date:A.date,meal:A.meal,name:String(v.name).trim().slice(0,60)||'Entrada rápida',fid:'',g:0,k:num(v.k,0,0,5000),p:num(v.p,0,0,500),f:num(v.f,0,0,500),c:num(v.c,0,0,800),grp:[]};
    db.log.push(q);closeSheet();save();toast('Agregado: '+q.name);
  }else if(kind==='import'){
    let raw;try{raw=JSON.parse(v.t)}catch(x){raw=null}
    if(!raw||!Array.isArray(raw.log)||!raw.profile){toast('Ese texto no es una copia válida');return}
    db=clean(raw);closeSheet();tab='hoy';save();toast('Copia restaurada');
  }
});
window.onBack=()=>{
  if(!$('#sheet').hidden){if(A&&A.food){renderAdd();return true}closeSheet();return true}
  if(tab!=='hoy'){tab='hoy';render();return true}
  return false;
};
let lastDay=today();
document.addEventListener('visibilitychange',()=>{if(!document.hidden){if(today()!==lastDay){lastDay=today();day=today();month=today().slice(0,7)}if($('#sheet').hidden)render();schedule()}});
setInterval(()=>{if(today()!==lastDay){lastDay=today();day=today();if($('#sheet').hidden)render();schedule()}},60000);
render();schedule();
