'use strict';
(()=>{
const CATS={
  personal:{egreso:["Alimentación","Transporte","Vivienda","Servicios","Salud","Educación","Gimnasio","Ropa","Entretenimiento","Familia","Otros"],ingreso:["Sueldo","Honorarios","Reembolso","Otros ingresos"]},
  caja:{egreso:["Materiales","Ferretería","Herramientas","Combustible","Movilidad","Fletes","Alimentación personal","Útiles de oficina","Trámites","Otros"],ingreso:["Fondo inicial","Reposición de caja","Otros ingresos"]}
};
const PEND={factura_pend:'Factura pendiente',boleta_pend:'Boleta pendiente'};
const ESTX={factura:'Factura',boleta:'Boleta',ninguno:'Sin comprobante',factura_pend:'Factura pendiente',boleta_pend:'Boleta pendiente'};
const $=id=>document.getElementById(id);
const PAL=['#3b6cf6','#e4572e','#17a589','#f2a541','#8e5cf7','#e84a8a','#2bb3d6','#7a9a2e','#c0392b','#5d6d7e'];
const CC={'Alimentación':'#ff8a3d','Alimentación personal':'#ff8a3d','Transporte':'#3b82f6','Movilidad':'#3b82f6','Vivienda':'#8b5cf6','Servicios':'#eab308','Salud':'#ef4444','Educación':'#0ea5e9','Gimnasio':'#10b981','Ropa':'#ec4899','Entretenimiento':'#a855f7','Familia':'#f43f5e','Materiales':'#b45309','Ferretería':'#64748b','Herramientas':'#475569','Combustible':'#dc2626','Fletes':'#0d9488','Útiles de oficina':'#6366f1','Trámites':'#78716c'};
const catCol=s=>CC[s]||(/ingreso|Sueldo|Honorarios|Reembolso|Fondo|Reposición/.test(s)?'#14a37f':(()=>{let h=0;for(const ch of String(s))h=(h*31+ch.charCodeAt(0))>>>0;return PAL[h%PAL.length]})());
const IP={food:'M7 3v8M5 3v4a2 2 0 0 0 4 0V3M7 11v10M17 21V3c-2 1-3 3-3 6s1 4 3 4',car:'M4 16V12l2-5h12l2 5v4zM4 16v2M20 16v2M4 12h16M7.5 14h.01M16.5 14h.01',home:'M4 11l8-7 8 7v9H4zM10 20v-5h4v5',bolt:'M13 3L5 13h6l-1 8 8-10h-6z',heart:'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z',book:'M5 4h11a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2zM5 18a2 2 0 0 1 2-2h11',gym:'M6 7v10M3 9.5v5M18 7v10M21 9.5v5M6 12h12',shirt:'M8 4L3 7l2 4 3-1v10h8V10l3 1 2-4-5-3c-1 1.8-2.3 2.5-4 2.5S9 5.8 8 4z',fun:'M4 7h16v4a2 2 0 0 0 0 4v4H4v-4a2 2 0 0 0 0-4zM14 7v12',people:'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 5.2a3 3 0 0 1 0 5.6M21 20c0-2.6-1.5-4.8-3.7-5.6',brick:'M3 6h18v12H3zM3 12h18M9 6v6M15 12v6',wrench:'M14.5 5.5a4 4 0 0 0 4.9 4.9L11 18.8a2.1 2.1 0 0 1-3-3l8.4-8.4M14.5 5.5l1.9-1.9a4 4 0 0 1 4 4l-1 2.8',fuel:'M5 20V5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v15M3 20h13M5 10h9M14 9l4 3v5a1.5 1.5 0 0 0 3 0V9l-2-2',truck:'M2 6h11v10H2zM13 10h4l3 3v3h-7M5.5 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM16.5 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z',clip:'M9 3h6v4H9zM7 5H5v16h14V5h-2M9 12h6M9 16h4',doc:'M6 3h9l4 4v14H6zM14 3v5h5M9 13h6M9 17h6',cash:'M3 7h18v10H3zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6.5 12h.01M17.5 12h.01',dots:'M6 12h.01M12 12h.01M18 12h.01'};
const IK={'Alimentación':'food','Alimentación personal':'food','Transporte':'car','Movilidad':'car','Vivienda':'home','Servicios':'bolt','Salud':'heart','Educación':'book','Gimnasio':'gym','Ropa':'shirt','Entretenimiento':'fun','Familia':'people','Materiales':'brick','Ferretería':'wrench','Herramientas':'wrench','Combustible':'fuel','Fletes':'truck','Útiles de oficina':'clip','Trámites':'doc'};
const icon=c=>`<span class="ic" style="--c:${catCol(c)}"><svg viewBox="0 0 24 24"><path d="${IP[IK[c]||(catCol(c)==='#14a37f'?'cash':'dots')]}"/></svg></span>`;
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const now=new Date();const hoy=ymd(now);
const fmt=n=>'S/ '+Number(n||0).toLocaleString('es-PE',{minimumFractionDigits:2,maximumFractionDigits:2});
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const newId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,10);
const msg=t=>{$('msg').textContent=t};
let st={cuenta:'personal',tipo:'egreso',mes:hoy.slice(0,7),rows:[],editId:null,ready:false,armed:null,foto:'',fotoTipo:'',fotoBlob:null,pago:'',banco:'',estado:'ninguno'};
try{const c=localStorage.getItem('cuenta');if(c==='caja'||c==='personal')st.cuenta=c}catch(e){}

/* ---------- almacenamiento local (IndexedDB) ---------- */
let idb=null;
function openDB(){return new Promise((res,rej)=>{const r=indexedDB.open('mis-cuentas',1);r.onupgradeneeded=()=>{const d=r.result;if(!d.objectStoreNames.contains('movs'))d.createObjectStore('movs',{keyPath:'id'});if(!d.objectStoreNames.contains('fotos'))d.createObjectStore('fotos',{keyPath:'id'})};r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
function tx(stores,mode,fn){return new Promise((res,rej)=>{const t=idb.transaction(stores,mode);let out;Promise.resolve(fn(t)).then(v=>out=v);t.oncomplete=()=>res(out);t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error||new Error('abort'))})}
const reqP=r=>new Promise((res,rej)=>{r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
const getAll=store=>tx([store],'readonly',t=>reqP(t.objectStore(store).getAll()));
const fotoUrl={};const fotoMeta={};
async function loadAll(){
  st.rows=(await getAll('movs')).map(x=>({...x,monto:Number(x.monto)||0}));
  const fs=await getAll('fotos');
  for(const f of fs){if(!fotoUrl[f.id]){fotoUrl[f.id]=URL.createObjectURL(f.blob)}fotoMeta[f.id]=f.type||f.blob.type}
}
async function getFotoBlob(id){return tx(['fotos'],'readonly',t=>reqP(t.objectStore('fotos').get(id))).then(f=>f?.blob||null)}

/* ---------- interfaz ---------- */
function mesLabel(m){const[y,mo]=m.split('-').map(Number);return cap(new Date(y,mo-1,1).toLocaleDateString('es-PE',{month:'long',year:'numeric'}))}
function shiftMes(d){const[y,mo]=st.mes.split('-').map(Number);const t=new Date(y,mo-1+d,1);st.mes=`${t.getFullYear()}-${pad(t.getMonth()+1)}`;render()}
function fillCats(keep){const s=$('cat'),list=CATS[st.cuenta][st.tipo];s.innerHTML='<option value="">Automática</option>'+list.map(c=>`<option>${esc(c)}</option>`).join('');if(keep&&list.includes(keep))s.value=keep}
function setTipo(t,keep){st.tipo=t;$('bEg').setAttribute('aria-pressed',t==='egreso');$('bIn').setAttribute('aria-pressed',t==='ingreso');fillCats(keep)}
function setPago(p,b){st.pago=p||'';st.banco=st.pago==='tarjeta'?(b||''):'';document.querySelectorAll('#pg button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.p===st.pago));$('bk').hidden=st.pago!=='tarjeta';document.querySelectorAll('#bk button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.b===st.banco))}
const pagoTxt=r=>r.pago==='tarjeta'?'Tarjeta'+(r.banco?' '+r.banco:''):({efectivo:'Efectivo',yape:'Yape',plin:'Plin'}[r.pago]||'');
function setEstado(v){st.estado=v;document.querySelectorAll('#cp button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.e===v))}
function setCuenta(c){st.cuenta=c;try{localStorage.setItem('cuenta',c)}catch(e){}render()}

function render(){
  document.body.dataset.c=st.cuenta;
  {const[y,mo]=st.mes.split('-').map(Number);$('mesLbl').textContent=['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Set','Oct','Nov','Dic'][mo-1]+' '+y}
  document.querySelectorAll('.tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.c===st.cuenta));
  const caja=st.cuenta==='caja';
  $('saldoLbl').textContent=caja?'Caja chica por rendir':'Saldo personal';
  $('kInLbl').textContent=caja?'Fondos':'Ingresos';
  const mine=st.rows.filter(r=>r.cuenta===st.cuenta);
  const saldo=mine.reduce((a,r)=>a+(r.tipo==='ingreso'?r.monto:-r.monto),0);
  const mes=mine.filter(r=>(r.fecha||'').startsWith(st.mes)).sort((a,b)=>b.fecha.localeCompare(a.fecha)||(b.creado||0)-(a.creado||0));
  const inM=mes.filter(r=>r.tipo==='ingreso').reduce((a,r)=>a+r.monto,0);
  const egM=mes.filter(r=>r.tipo==='egreso').reduce((a,r)=>a+r.monto,0);
  $('saldo').textContent=(saldo<0?'− ':'')+fmt(Math.abs(saldo));
  $('kIn').textContent=fmt(inM);$('kEg').textContent=fmt(egM);$('kN').textContent=mes.length;
  const by={};mes.filter(r=>r.tipo==='egreso').forEach(r=>by[r.categoria]=(by[r.categoria]||0)+r.monto);
  const cats=Object.entries(by).sort((a,b)=>b[1]-a[1]);
  $('spend').style.display=cats.length?'':'block';
  if(cats.length){
    const R=52,C=2*Math.PI*R;let acc=0;
    const segs=cats.map(([c,v])=>{const len=v/egM*C;const g=`<circle cx="66" cy="66" r="${R}" fill="none" stroke="${catCol(c)}" stroke-width="18" stroke-dasharray="${Math.max(len-2,0.5)} ${C}" stroke-dashoffset="${-acc}"/>`;acc+=len;return g}).join('');
    $('donut').hidden=false;
    $('donut').innerHTML=`<svg viewBox="0 0 132 132"><circle cx="66" cy="66" r="${R}" fill="none" stroke="var(--soft)" stroke-width="18"/>${segs}</svg><div class="ctr"><small>Gastado</small><b>${esc(fmt(egM))}</b></div>`;
    const top=cats.slice(0,5),rest=cats.slice(5).reduce((a,[,v])=>a+v,0);
    $('bars').innerHTML=top.map(([c,v])=>`<div class="lg">${icon(c)}<span>${esc(c)}<small>${Math.round(v/egM*100)}% · ${esc(fmt(v))}</small></span></div>`).join('')+(rest?`<div class="lg">${icon('Otros')}<span>Más categorías<small>${Math.round(rest/egM*100)}% · ${esc(fmt(rest))}</small></span></div>`:'');
  }else{$('donut').hidden=true;$('bars').innerHTML=`<div class="empty">${st.ready?'Sin gastos en '+esc(mesLabel(st.mes))+'.':'Cargando…'}</div>`}
  const pend=st.rows.filter(r=>PEND[r.estado]).sort((a,b)=>(a.fecha||'').localeCompare(b.fecha||''));
  $('pendBox').hidden=!pend.length;$('pendTitle').textContent=`Comprobantes pendientes (${pend.length})`;
  $('pendList').innerHTML=pend.map(r=>`<div class="row">${icon(r.categoria)}<span class="d">${esc(r.detalle||r.categoria)}</span><span class="m">${esc(fmt(r.monto))}</span><span class="s"><b class="pend">${PEND[r.estado]}</b>${r.lugar?' · '+esc(r.lugar):''} · ${esc(r.fecha)} · ${r.cuenta==='caja'?'Caja chica':'Personal'}</span><span class="a"><button class="ok" data-ed="${esc(r.id)}">Ya me lo dieron</button></span></div>`).join('');
  $('xls').hidden=!mes.length;
  if(!mes.length){$('list').innerHTML=`<div class="empty">${st.ready?'Aún no hay movimientos este mes. Anota el primero con la barra de abajo.':'Cargando tus movimientos…'}</div>`;return}
  let html='',day='';
  for(const r of mes){
    if(r.fecha!==day){day=r.fecha;const[y,m,d]=day.split('-').map(Number);html+=`<div class="day">${esc(cap(new Date(y,m-1,d).toLocaleDateString('es-PE',{weekday:'long',day:'numeric',month:'long'})))}</div>`}
    const sg=r.tipo==='ingreso';const hasF=r.foto&&fotoUrl[r.foto];
    html+=`<div class="row">${icon(r.categoria)}<span class="d">${esc(r.detalle||r.categoria)}</span><span class="m" style="color:var(${sg?'--grn':'--red'})">${sg?'+':'−'} ${esc(fmt(r.monto))}</span><span class="s">${esc(r.categoria)}${r.lugar?' · '+esc(r.lugar):''}${pagoTxt(r)?' · '+esc(pagoTxt(r)):''}${r.comprobante?' · '+esc(r.comprobante):''}${PEND[r.estado]?' · <b class="pend">'+PEND[r.estado]+'</b>':''}${hasF?` · <a href="#" data-ver="${esc(r.foto)}">${r.fotoTipo==='pdf'?'Ver PDF':'Ver foto'}</a>`:''}</span><span class="a"><button data-ed="${esc(r.id)}">Editar</button><button class="del" data-del="${esc(r.id)}">${st.armed===r.id?'¿Borrar? Sí':'Borrar'}</button></span></div>`;
  }
  $('list').innerHTML=html;
}

function verArchivo(id){
  const u=fotoUrl[id];if(!u)return;const pdf=(fotoMeta[id]||'').includes('pdf');
  $('vBody').innerHTML=pdf?`<iframe src="${u}" title="Comprobante"></iframe>`:`<img src="${u}" alt="Comprobante">`;
  $('viewer').hidden=false;document.body.classList.add('lock');
}
$('vClose').onclick=()=>{$('viewer').hidden=true;$('vBody').innerHTML='';if($('sheet').hidden)document.body.classList.remove('lock')};

function showThumb(){
  const pdf=st.fotoTipo==='pdf';
  const src=st.fotoBlob?(st._tmpUrl||(st._tmpUrl=URL.createObjectURL(st.fotoBlob))):(st.foto&&fotoUrl[st.foto])||'';
  $('thumb').hidden=!src;
  $('thumbImg').hidden=!src||pdf;if(src&&!pdf)$('thumbImg').src=src;
  $('thumbPdf').hidden=!(src&&pdf);
}
$('thumbPdf').onclick=()=>{const u=st.fotoBlob?st._tmpUrl:fotoUrl[st.foto];if(!u)return;$('vBody').innerHTML=`<iframe src="${u}" title="Comprobante"></iframe>`;$('viewer').hidden=false};
function clearTmp(){if(st._tmpUrl){URL.revokeObjectURL(st._tmpUrl);st._tmpUrl=null}st.fotoBlob=null}

function resetForm(){st.editId=null;$('monto').value='';$('detalle').value='';$('comp').value='';$('lugar').value='';$('cat').value='';st.foto='';st.fotoTipo='';clearTmp();showThumb();setEstado('ninguno');setPago('');$('fecha').value=hoy;$('cancel').hidden=true;$('sheetTitle').textContent='Nuevo movimiento'}
function openSheet(){$('sheet').hidden=false;document.body.classList.add('lock')}
function closeSheet(){$('sheet').hidden=true;document.body.classList.remove('lock')}

$('prev').onclick=()=>shiftMes(-1);$('next').onclick=()=>shiftMes(1);
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{st.cuenta=b.dataset.c;try{localStorage.setItem('cuenta',st.cuenta)}catch(e){}resetForm();fillCats();render()});
$('bEg').onclick=()=>setTipo('egreso');$('bIn').onclick=()=>setTipo('ingreso');
$('cancel').onclick=()=>{resetForm();msg('');closeSheet()};

async function onListClick(e){
  const t=e.target;const ver=t.dataset.ver,ed=t.dataset.ed,del=t.dataset.del;
  if(ver){e.preventDefault();verArchivo(ver);return}
  if(ed){const r=st.rows.find(x=>x.id===ed);if(!r)return;resetForm();st.editId=r.id;setTipo(r.tipo,r.categoria);$('monto').value=r.monto;$('detalle').value=r.detalle||'';$('fecha').value=r.fecha;$('comp').value=r.comprobante||'';$('lugar').value=r.lugar||'';st.foto=r.foto||'';st.fotoTipo=r.fotoTipo||((fotoMeta[r.foto]||'').includes('pdf')?'pdf':'');showThumb();setPago(r.pago,r.banco);setEstado(r.estado||'ninguno');if(PEND[r.estado]&&t.closest('#pendList')){setEstado(r.estado.replace('_pend',''));setTimeout(()=>msg('Adjunta la foto o PDF de la factura, o escribe el número.'),50)}$('cancel').hidden=false;$('sheetTitle').textContent='Editar movimiento';openSheet()}
  if(del){
    if(st.armed!==del){st.armed=del;render();setTimeout(()=>{if(st.armed===del){st.armed=null;render()}},4000);return}
    st.armed=null;const r=st.rows.find(x=>x.id===del);
    try{await tx(['movs','fotos'],'readwrite',t=>{t.objectStore('movs').delete(del);if(r?.foto&&!st.rows.some(x=>x.id!==del&&x.foto===r.foto))t.objectStore('fotos').delete(r.foto)});
      st.rows=st.rows.filter(x=>x.id!==del);if(r?.foto&&fotoUrl[r.foto]&&!st.rows.some(x=>x.foto===r.foto)){URL.revokeObjectURL(fotoUrl[r.foto]);delete fotoUrl[r.foto]}
      render();msg('Movimiento borrado.')}catch(err){msg('No se pudo borrar: '+(err?.message||'error'))}
  }
}
$('list').onclick=onListClick;$('pendList').onclick=onListClick;

/* ---------- categoría y lectura del texto, sin internet ---------- */
const KW=[
  [/almuerz|comida|cena|desayun|gaseosa|agua|men[uú]|restaur|pollo|caf[eé]|bubble|mercado|supermerc|plaza vea|tottus|metro|pan |panader|snack|fruta|chifa|helado/i,{personal:'Alimentación',caja:'Alimentación personal'}],
  [/taxi|mototaxi|pasaje|bus|combi|uber|cabify|indriver|movilidad|colectivo|peaje|estacionam/i,{personal:'Transporte',caja:'Movilidad'}],
  [/gasolina|petr[oó]leo|diesel|di[eé]sel|combustible|grifo|gas natural|glp/i,{personal:'Transporte',caja:'Combustible'}],
  [/flete|encomienda|env[ií]o|shalom|olva|courier|transporte de carga|paquete/i,{personal:'Otros',caja:'Fletes'}],
  [/cemento|fierro|ladrillo|arena|piedra|madera|triplay|panel|calamina|yeso|pintura|tubo|cable|material/i,{personal:'Vivienda',caja:'Materiales'}],
  [/ferreter|clavo|tornillo|perno|cinta|silic|pegamento|lija|sodimac|promart|maestro/i,{personal:'Vivienda',caja:'Ferretería'}],
  [/herramient|taladro|amoladora|martillo|sierra|alicate|disco de corte/i,{personal:'Otros',caja:'Herramientas'}],
  [/útiles|utiles|papel|lapicero|impresi|copias|t[oó]ner|cuaderno|oficina/i,{personal:'Educación',caja:'Útiles de oficina'}],
  [/tr[aá]mite|notar|licencia|municipal|sunarp|sunat|certificado|legaliz/i,{personal:'Otros',caja:'Trámites'}],
  [/alquiler|renta|departamento|cuarto|hospedaje|hotel/i,{personal:'Vivienda',caja:'Otros'}],
  [/luz|agua potable|internet|celular|recarga|tel[eé]fono|cable tv|netflix|spotify|claro|movistar|entel|bitel/i,{personal:'Servicios',caja:'Otros'}],
  [/farmacia|medic|doctor|cl[ií]nica|consulta|pastilla|inkafarma|mifarma|dentist/i,{personal:'Salud',caja:'Otros'}],
  [/colegio|curso|universidad|libro|clase|matr[ií]cula|pensi[oó]n/i,{personal:'Educación',caja:'Otros'}],
  [/gimnasio|gym|smart fit|bodytech/i,{personal:'Gimnasio',caja:'Otros'}],
  [/ropa|zapatill|polo|camisa|pantal[oó]n|zapato|casaca/i,{personal:'Ropa',caja:'Otros'}],
  [/cine|fiesta|cerveza|trago|discoteca|juego|concierto|salida/i,{personal:'Entretenimiento',caja:'Otros'}],
  [/mam[aá]|pap[aá]|hijo|hija|familia|herman|regalo/i,{personal:'Familia',caja:'Otros'}],
];
const KWIN=[[/sueldo|salario|planilla/i,{personal:'Sueldo',caja:'Otros ingresos'}],[/honorario|recibo por honorarios/i,{personal:'Honorarios',caja:'Otros ingresos'}],[/reembols|devoluci/i,{personal:'Reembolso',caja:'Otros ingresos'}],[/fondo inicial|apertura/i,{personal:'Otros ingresos',caja:'Fondo inicial'}],[/reposici|repusieron|reponen/i,{personal:'Otros ingresos',caja:'Reposición de caja'}]];
function guessCat(txt,cta,tipo){
  const list=CATS[cta][tipo];const rules=tipo==='ingreso'?KWIN:KW;
  for(const[re,m]of rules)if(re.test(txt)&&list.includes(m[cta]))return m[cta];
  return list[list.length-1];
}
function parseFrase(text){
  const t=' '+text.toLowerCase()+' ';
  const r={};
  const m=text.match(/(?:s\/\.?\s*)?(\d{1,3}(?:[ ,]\d{3})*(?:[.,]\d{1,2})?|\d+(?:[.,]\d{1,2})?)/i);
  if(m){let n=m[1].replace(/\s/g,'');if(/,\d{1,2}$/.test(n))n=n.replace(/\./g,'').replace(',','.');else n=n.replace(/,/g,'');r.monto=Number(n)}
  r.tipo=/\b(cobr|recib|me pagaron|me depositaron|ingres|sueldo|salario|honorario|reembols|fondo|reposici|me yapearon|me transfirieron)/i.test(t)?'ingreso':'egreso';
  r.cuenta=/\b(obra|caja chica|empresa|cemento|fierro|material|ferreter|herramient|flete|encomienda|maestranza|ayapata|panel)/i.test(t)?'caja':st.cuenta;
  r.pago=/\byape/i.test(t)?'yape':/\bplin/i.test(t)?'plin':/tarjeta|visa|mastercard|d[eé]bito|cr[eé]dito/i.test(t)?'tarjeta':/efectivo|cash|al contado/i.test(t)?'efectivo':'';
  r.banco=/interbank/i.test(t)?'Interbank':/bbva/i.test(t)?'BBVA':/bcp/i.test(t)?'BCP':'';
  if(r.banco&&!r.pago)r.pago='tarjeta';
  const d=new Date(now);if(/anteayer|antes de ayer/.test(t)){d.setDate(d.getDate()-2);r.fecha=ymd(d)}else if(/\bayer\b/.test(t)){d.setDate(d.getDate()-1);r.fecha=ymd(d)}
  r.estado=/factura\s+pendiente|(no|todav[ií]a no)\s+me\s+dieron\s+(la\s+)?factura|factura\s+despu[eé]s/i.test(t)?'factura_pend':/boleta\s+pendiente|(no|todav[ií]a no)\s+me\s+dieron\s+(la\s+)?boleta|boleta\s+despu[eé]s/i.test(t)?'boleta_pend':/\bfactura\b/.test(t)?'factura':/\bboleta\b/.test(t)?'boleta':'ninguno';
  const lugar=text.match(/\b(?:en|de)\s+(Plaza Vea|Tottus|Metro|Wong|Sodimac|Promart|Maestro|Shalom|Olva|Inkafarma|Mifarma|Oechsle|Saga|Ripley|Mass|Tambo|Oxxo|KFC|Bembos|Starbucks)\b/i);if(lugar)r.lugar=lugar[1];
  r.detalle=text.replace(m?m[0]:'','').replace(/\b(soles?|s\/\.?|con yape|con plin|con tarjeta|en efectivo|yape|plin|ayer|anteayer)\b/gi,'').replace(/\s{2,}/g,' ').trim().replace(/^(de|en|por|para)\s+/i,'');
  if(r.detalle)r.detalle=cap(r.detalle);
  r.categoria=guessCat(text,r.cuenta,r.tipo);
  return r;
}
function applyParsed(r){
  setTipo(r.tipo==='ingreso'?'ingreso':'egreso',r.categoria);
  if(Number(r.monto)>0)$('monto').value=Number(r.monto);
  if(r.detalle)$('detalle').value=String(r.detalle).slice(0,120);
  if(r.lugar)$('lugar').value=String(r.lugar).slice(0,80);
  if(ESTX[r.estado])setEstado(r.estado);
  if(r.pago)setPago(r.pago,r.banco);
  if(/^\d{4}-\d{2}-\d{2}$/.test(r.fecha||''))$('fecha').value=r.fecha;
}
function autoFill(){
  const text=$('frase').value.trim();resetForm();fillCats();
  if(!text){openSheet();return}
  const r=parseFrase(text);
  if(r.cuenta!==st.cuenta){st.cuenta=r.cuenta;render()}
  applyParsed(r);openSheet();
  $('frase').value='';syncBtns();
  msg(r.monto>0?'Revisa los datos y toca Personal o Caja chica para guardar.':'Escribe el monto y toca Personal o Caja chica.');
}
function syncBtns(){const t=!!$('frase').value.trim();$('fill').hidden=!t;$('plus').hidden=t}
$('frase').addEventListener('input',syncBtns);
$('frase').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();autoFill()}});
$('fill').onclick=autoFill;
$('plus').onclick=()=>{resetForm();fillCats();openSheet();setTimeout(()=>$('monto').focus(),60)};

/* ---------- comprobantes ---------- */
function loadImg(b){return new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>rej(new Error('img'));i.src=URL.createObjectURL(b)})}
async function shrink(file){try{const img=await loadImg(file);const k=Math.min(1,1600/Math.max(img.naturalWidth,img.naturalHeight));const c=document.createElement('canvas');c.width=Math.round(img.naturalWidth*k);c.height=Math.round(img.naturalHeight*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(img.src);return await new Promise(r=>c.toBlob(b=>r(b||file),'image/jpeg',.85))}catch(e){return file}}
async function onFile(e){
  const file=e.target.files?.[0];e.target.value='';if(!file)return;
  const fromBar=!e.target.closest('#f');
  if(fromBar){resetForm();fillCats()}
  const isPdf=file.type==='application/pdf'||/\.pdf$/i.test(file.name||'');
  clearTmp();
  if(isPdf){st.fotoTipo='pdf';st.fotoBlob=file}else{st.fotoTipo='';st.fotoBlob=await shrink(file)}
  st.foto='';showThumb();openSheet();
  msg('Comprobante adjunto. Completa el monto y los datos, y toca Personal o Caja chica.');
}
['cam','gal','cam2','doc2'].forEach(id=>$(id).onchange=onFile);
$('rmFoto').onclick=()=>{st.foto='';st.fotoTipo='';clearTmp();showThumb()};
$('cp').onclick=e=>{const v=e.target.dataset?.e;if(v)setEstado(v)};
$('pg').onclick=e=>{const v=e.target.dataset?.p;if(v)setPago(v===st.pago?'':v,st.banco)};
$('bk').onclick=e=>{const v=e.target.dataset?.b;if(v)setPago('tarjeta',v)};
$('closeS').onclick=()=>{closeSheet();if(st.editId)resetForm()};
$('sheet').addEventListener('click',e=>{if(e.target===$('sheet')){closeSheet();if(st.editId)resetForm()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('viewer').hidden)$('vClose').click();else if(!$('sheet').hidden)closeSheet()}});

$('f').addEventListener('submit',async e=>{
  e.preventDefault();
  const monto=Math.round(parseFloat($('monto').value)*100)/100;
  if(!(monto>0)){msg('Escribe un monto mayor a 0.');return}
  const prev=st.editId?st.rows.find(x=>x.id===st.editId):null;
  const cta=e.submitter?.dataset.c==='caja'?'caja':(e.submitter?.dataset.c==='personal'?'personal':st.cuenta);
  let categoria=$('cat').value;
  if(!CATS[cta][st.tipo].includes(categoria))categoria=guessCat([$('detalle').value,$('lugar').value].join(' '),cta,st.tipo);
  let fotoId=st.foto||'';let newFoto=null;
  if(st.fotoBlob){fotoId=newId();newFoto={id:fotoId,type:st.fotoBlob.type||(st.fotoTipo==='pdf'?'application/pdf':'image/jpeg'),blob:st.fotoBlob}}
  const comp=$('comp').value.trim();
  const data={id:prev?.id||newId(),cuenta:cta,tipo:st.tipo,monto,categoria,detalle:$('detalle').value.trim(),lugar:$('lugar').value.trim(),fecha:$('fecha').value||hoy,comprobante:comp,estado:(comp&&PEND[st.estado])?st.estado.replace('_pend',''):st.estado,foto:fotoId,fotoTipo:fotoId?(st.fotoTipo||''):'',pago:st.pago||'',banco:st.banco||'',creado:prev?.creado||Date.now()};
  const oldFoto=prev?.foto&&prev.foto!==fotoId&&!st.rows.some(x=>x.id!==prev.id&&x.foto===prev.foto)?prev.foto:null;
  $('go').disabled=$('go2').disabled=true;
  try{
    await tx(['movs','fotos'],'readwrite',t=>{if(newFoto)t.objectStore('fotos').put(newFoto);t.objectStore('movs').put(data);if(oldFoto)t.objectStore('fotos').delete(oldFoto)});
    if(newFoto){fotoUrl[newFoto.id]=URL.createObjectURL(newFoto.blob);fotoMeta[newFoto.id]=newFoto.type}
    if(oldFoto&&fotoUrl[oldFoto]){URL.revokeObjectURL(fotoUrl[oldFoto]);delete fotoUrl[oldFoto]}
    st.rows=st.rows.filter(x=>x.id!==data.id).concat([data]);
    msg((st.tipo==='egreso'?'Gasto':'Ingreso')+' de '+fmt(monto)+' guardado.');
    st.mes=data.fecha.slice(0,7);resetForm();if(cta!==st.cuenta)setCuenta(cta);fillCats();closeSheet();render();
  }catch(err){msg('No se pudo guardar: '+(err?.message||'error'))}
  $('go').disabled=$('go2').disabled=false;
});

/* ---------- guardar archivos (Excel y respaldo) ---------- */
let pendingFile=null;
async function saveFile(file){
  // Dentro de la app de iPhone (Xcode): la app abre su hoja de compartir.
  const nativo=window.webkit?.messageHandlers?.guardar;
  if(nativo){nativo.postMessage({name:file.name,type:file.type,b64:await blobToB64(file)});return true}
  if(navigator.canShare&&navigator.canShare({files:[file]})){
    try{await navigator.share({files:[file],title:file.name});return true}
    catch(err){if(err?.name==='AbortError')return true;if(err?.name!=='NotAllowedError')throw err;
      pendingFile=file;$('ready').textContent='Guardar '+file.name;$('ready').hidden=false;msg('Archivo listo. Toca el botón negro para guardarlo.');return false}
  }
  const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);return true;
}
$('ready').onclick=async()=>{const f=pendingFile;$('ready').hidden=true;pendingFile=null;if(!f)return;try{await navigator.share({files:[f],title:f.name})}catch(err){if(err?.name!=='AbortError'){const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click()}}};

let xlP=null,pdfP=null;
function loadScript(src){return new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=()=>rej(new Error('load '+src));document.head.appendChild(s)})}
const loadExcel=()=>xlP||(xlP=loadScript('vendor/exceljs.min.js').then(()=>window.ExcelJS).catch(e=>{xlP=null;throw e}));
const loadPdfjs=()=>pdfP||(pdfP=loadScript('vendor/pdf.min.js').then(()=>{const L=window.pdfjsLib;L.GlobalWorkerOptions.workerSrc='vendor/pdf.worker.min.js';return L}).catch(e=>{pdfP=null;throw e}));
async function pdfToJpeg(file){const L=await loadPdfjs();const pdf=await L.getDocument({data:new Uint8Array(await file.arrayBuffer())}).promise;const pg=await pdf.getPage(1);const v0=pg.getViewport({scale:1});const k=Math.min(2.5,1600/Math.max(v0.width,v0.height));const v=pg.getViewport({scale:k});const c=document.createElement('canvas');c.width=Math.round(v.width);c.height=Math.round(v.height);const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);await pg.render({canvasContext:ctx,viewport:v}).promise;return await new Promise(r=>c.toBlob(r,'image/jpeg',.88))}
async function imgForXl(blob){const img=await loadImg(blob);const k=Math.min(1,1000/Math.max(img.naturalWidth,img.naturalHeight));const c=document.createElement('canvas');c.width=Math.round(img.naturalWidth*k);c.height=Math.round(img.naturalHeight*k);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(img.src);const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.85));return{buf:await b.arrayBuffer(),w:c.width,h:c.height}}

$('xls').onclick=async()=>{
  const btn=$('xls');if(btn.disabled)return;
  const mes=st.rows.filter(r=>r.cuenta===st.cuenta&&(r.fecha||'').startsWith(st.mes)).sort((a,b)=>a.fecha.localeCompare(b.fecha)||(a.creado||0)-(b.creado||0));
  btn.disabled=true;msg('Preparando el Excel…');
  try{
    const XL=await loadExcel();
    const wb=new XL.Workbook();const caja=st.cuenta==='caja';
    const ws=wb.addWorksheet(caja?'Caja chica':'Personal',{views:[{state:'frozen',ySplit:3}]});
    ws.columns=[{key:'fecha',width:12},{key:'tipo',width:9},{key:'cat',width:18},{key:'det',width:30},{key:'lug',width:20},{key:'pago',width:15},{key:'num',width:22},{key:'est',width:17},{key:'monto',width:13},{key:'img',width:36}];
    ws.mergeCells('A1:J1');ws.getCell('A1').value=(caja?'Caja chica de obra':'Gastos personales')+' · '+mesLabel(st.mes);ws.getCell('A1').font={bold:true,size:14};
    const head=ws.getRow(3);head.values=['Fecha','Tipo','Categoría','Detalle','Lugar','Pago','N° comprobante','Estado','Monto (S/)','Comprobante adjunto'];
    head.eachCell(c=>{c.font={bold:true,color:{argb:'FFFFFFFF'}};c.fill={type:'pattern',pattern:'solid',fgColor:{argb:caja?'FFFF5A3C':'FF6A4CFF'}};c.alignment={vertical:'middle',wrapText:true}});head.height=22;
    const BW=250,BH=330;let n=0,done=0;const withF=mes.filter(r=>r.foto&&fotoUrl[r.foto]).length;
    for(let i=0;i<mes.length;i++){
      const r=mes[i],rn=4+i,row=ws.getRow(rn);const[y,m,d]=(r.fecha||'').split('-').map(Number);
      row.values=[y?new Date(Date.UTC(y,m-1,d)):r.fecha,r.tipo==='ingreso'?'Ingreso':'Gasto',r.categoria||'',r.detalle||'',r.lugar||'',pagoTxt(r),r.comprobante||'',ESTX[r.estado]||r.estado||'',r.tipo==='egreso'?-r.monto:r.monto,''];
      row.getCell(1).numFmt='dd/mm/yyyy';row.getCell(9).numFmt='#,##0.00;[Red]-#,##0.00';
      row.eachCell({includeEmpty:true},c=>{c.alignment={vertical:'top',wrapText:true}});
      if(r.foto&&fotoUrl[r.foto]){
        msg(`Preparando el Excel… comprobante ${++done} de ${withF}`);
        try{
          let blob=await getFotoBlob(r.foto);
          if(r.fotoTipo==='pdf'||blob.type==='application/pdf')blob=await pdfToJpeg(blob);
          const im=await imgForXl(blob);const k=Math.min(BW/im.w,BH/im.h);const w=Math.round(im.w*k),h=Math.round(im.h*k);
          const id=wb.addImage({buffer:im.buf,extension:'jpeg'});
          ws.addImage(id,{tl:{col:9.05,row:rn-1+0.05},ext:{width:w,height:h},editAs:'oneCell'});
          row.height=Math.max(20,(h+10)*0.75);n++;
        }catch(err){row.getCell(10).value=r.fotoTipo==='pdf'?'PDF adjunto (no se pudo convertir)':'No se pudo cargar la imagen'}
      }else row.getCell(10).value=PEND[r.estado]?PEND[r.estado]:'Sin archivo';
    }
    const tr=ws.getRow(4+mes.length+1);tr.getCell(8).value='Total';tr.getCell(8).font={bold:true};
    tr.getCell(9).value=mes.length?{formula:`SUM(I4:I${3+mes.length})`}:0;tr.getCell(9).numFmt='#,##0.00;[Red]-#,##0.00';tr.getCell(9).font={bold:true};
    ws.autoFilter={from:'A3',to:`J${3+Math.max(1,mes.length)}`};
    const buf=await wb.xlsx.writeBuffer();
    msg(`Excel listo con ${n} comprobante${n===1?'':'s'}.`);
    await saveFile(new File([buf],`${caja?'caja-chica':'personal'}-${st.mes}.xlsx`,{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));
  }catch(err){console.error(err);msg('No se pudo crear el Excel: '+(err?.message||'error'))}
  btn.disabled=false;
};

/* ---------- respaldo ---------- */
const blobToB64=b=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result).split(',')[1]||'');r.onerror=()=>rej(r.error);r.readAsDataURL(b)});
const b64ToBlob=(s,type)=>{const bin=atob(s);const u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return new Blob([u],{type})};
$('bkOut').onclick=async()=>{
  const btn=$('bkOut');btn.disabled=true;msg('Preparando el respaldo…');
  try{
    const movs=await getAll('movs');const fs=await getAll('fotos');
    const fotos=[];for(const f of fs)fotos.push({id:f.id,type:f.type||f.blob.type,data:await blobToB64(f.blob)});
    const out={app:'mis-cuentas',version:1,exportado:new Date().toISOString(),movs,fotos};
    const stamp=ymd(new Date())+'-'+pad(new Date().getHours())+pad(new Date().getMinutes());
    msg(`Respaldo listo: ${movs.length} movimientos y ${fotos.length} comprobantes.`);
    const ok=await saveFile(new File([JSON.stringify(out)],`mis-cuentas-respaldo-${stamp}.json`,{type:'application/json'}));
    if(ok)try{localStorage.setItem('ultimoRespaldo',new Date().toISOString())}catch(e){}
    bkInfo();
  }catch(err){msg('No se pudo crear el respaldo: '+(err?.message||'error'))}
  btn.disabled=false;
};
$('bkIn').onchange=async e=>{
  const file=e.target.files?.[0];e.target.value='';if(!file)return;
  msg('Cargando el respaldo…');
  try{
    const j=JSON.parse(await file.text());
    if(!j||!Array.isArray(j.movs))throw new Error('Ese archivo no es un respaldo de Mis cuentas.');
    const fotos=(j.fotos||[]).filter(f=>f&&f.id&&f.data).map(f=>({id:String(f.id),type:f.type||'image/jpeg',blob:b64ToBlob(f.data,f.type||'image/jpeg')}));
    const movs=j.movs.filter(m=>m&&m.id).map(m=>({id:String(m.id),cuenta:m.cuenta==='caja'?'caja':'personal',tipo:m.tipo==='ingreso'?'ingreso':'egreso',monto:Number(m.monto)||0,categoria:String(m.categoria||''),detalle:String(m.detalle||''),lugar:String(m.lugar||''),fecha:String(m.fecha||hoy),comprobante:String(m.comprobante||''),estado:ESTX[m.estado]?m.estado:'ninguno',foto:String(m.foto||''),fotoTipo:m.fotoTipo==='pdf'?'pdf':'',pago:String(m.pago||''),banco:String(m.banco||''),creado:Number(m.creado)||Date.now()}));
    const before=new Set(st.rows.map(r=>r.id));
    await tx(['movs','fotos'],'readwrite',t=>{for(const f of fotos)t.objectStore('fotos').put(f);for(const m of movs)t.objectStore('movs').put(m)});
    for(const id in fotoUrl)URL.revokeObjectURL(fotoUrl[id]),delete fotoUrl[id];
    await loadAll();render();
    const nuevos=movs.filter(m=>!before.has(m.id)).length;
    msg(`Respaldo cargado: ${nuevos} movimientos nuevos, ${movs.length-nuevos} actualizados, ${fotos.length} comprobantes.`);
  }catch(err){msg(err?.message?.startsWith('Ese archivo')?err.message:'No se pudo leer el respaldo: '+(err?.message||'error'))}
};
function bkInfo(){let u=null;try{u=localStorage.getItem('ultimoRespaldo')}catch(e){}
  const base='Tus movimientos y comprobantes se guardan solo en este teléfono. Guarda un respaldo de vez en cuando (por ejemplo, en Archivos › iCloud Drive).';
  $('bkInfo').textContent=u?base+' Último respaldo: '+new Date(u).toLocaleDateString('es-PE',{day:'numeric',month:'long',year:'numeric'})+'.':base}

/* ---------- inicio ---------- */
let toastT=null;new MutationObserver(()=>{clearTimeout(toastT);const t=$('msg').textContent;if(t&&!t.endsWith('…'))toastT=setTimeout(()=>msg(''),4500)}).observe($('msg'),{childList:true,characterData:true,subtree:true});
$('hoyLbl').textContent='Hola · '+cap(now.toLocaleDateString('es-PE',{weekday:'long',day:'numeric',month:'long'}));
$('fecha').value=hoy;setEstado('ninguno');setPago('');fillCats();render();bkInfo();
(async()=>{
  try{idb=await openDB();await loadAll();st.ready=true;$('go').disabled=$('go2').disabled=false;render()}
  catch(err){msg('No se pudo abrir el almacenamiento del teléfono: '+(err?.message||'error'))}
  try{if(navigator.storage?.persist&&!(await navigator.storage.persisted()))await navigator.storage.persist()}catch(e){}
})();
if('serviceWorker' in navigator){window.addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{})})}
})();
