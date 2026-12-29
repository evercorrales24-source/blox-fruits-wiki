const CLAVE_ADMIN="admin1234";
let esAdmin=sessionStorage.getItem('bfAdmin')==='1';
let soloStock=false;
let ofertaTu=[];
let ofertaSu=[];
const DATOS=[
["mitica","👑 FRUTAS MÍTICAS (14)","Máxima Rareza",[
["Dragon","Bestia","$15,000,000","5,000",0,0,450000000,15000000],
["Control","Natural","$9,000,000","4,000",0,0,120000000,9000000],
["Kitsune","Bestia","$8,000,000","4,000",0,0,185000000,8000000],
["Magnet","Natural","$6,000,000","3,500",0,0,95000000,6000000],
["Venom","Natural","$6,000,000","3,500",0,0,85000000,6000000],
["Tiger","Bestia","$5,000,000","3,000",0,0,75000000,5000000],
["Yeti","Bestia","$5,000,000","3,000",0,0,115000000,5000000],
["Spirit","Natural","$3,400,000","2,550",0,0,12000000,3400000],
["Gas","Elemental","$3,200,000","2,500",0,0,65000000,3200000],
["Shadow","Natural","$2,900,000","2,425",0,0,7000000,2900000],
["Dough","Elemental","$2,800,000","2,400",0,0,30000000,2800000],
["Mammoth","Bestia","$2,700,000","2,350",0,0,10000000,2700000],
["T-Rex","Bestia","$2,700,000","2,350",0,0,22000000,2700000],
["Gravity","Natural","$2,500,000","2,300",0,0,4000000,2500000]
]],
["legendaria","⚡ FRUTAS LEGENDARIAS (11)","Alto Poder",[
["Blizzard","Elemental","$2,400,000","2,250",0,0,5500000,2400000],
["Pain","Natural","$2,300,000","2,200",0,0,2500000,2300000],
["Lightning","Elemental","$2,100,000","2,100",0,0,9500000,2100000],
["Portal","Natural","$1,900,000","2,000",0,1,11000000,1900000],
["Phoenix","Bestia","$1,800,000","2,000",0,0,3200000,1800000],
["Sound","Natural","$1,700,000","1,900",0,0,3000000,1700000],
["Spider","Natural","$1,500,000","1,800",0,0,1800000,1500000],
["Creation","Natural","$1,400,000","1,750",1,0,4500000,1400000],
["Love","Natural","$1,300,000","1,700",0,0,1700000,1300000],
["Buddha","Bestia","$1,200,000","1,650",0,0,11500000,1200000],
["Quake","Natural","$1,000,000","1,500",0,1,1200000,1000000]
]],
["rara","🔮 FRUTAS RARAS (4)","Muy Versátiles",[
["Magma","Elemental","$960,000","1,300",0,0,1300000,960000],
["Ghost","Natural","$940,000","1,275",1,0,950000,940000],
["Rubber","Natural","$750,000","1,200",1,0,750000,750000],
["Light","Elemental","$650,000","1,100",1,1,900000,650000]
]],
["pococomun","💎 FRUTAS POCO COMUNES (6)","Ideales para Farmear",[
["Diamond","Natural","$600,000","1,000",0,0,650000,600000],
["Eagle","Bestia","$550,000","975",0,0,600000,550000],
["Dark","Elemental","$500,000","950",1,0,500000,500000],
["Sand","Elemental","$420,000","850",0,0,420000,420000],
["Ice","Elemental","$350,000","750",0,0,550000,350000],
["Flame","Elemental","$250,000","550",0,1,250000,250000]
]],
["comun","🍃 FRUTAS COMUNES (7)","Básicas / Económicas",[
["Spike","Natural","$180,000","380",0,0,180000,180000],
["Smoke","Elemental","$100,000","250",1,0,100000,100000],
["Bomb","Natural","$80,000","220",1,1,80000,80000],
["Spring","Natural","$60,000","180",0,0,60000,60000],
["Blade","Natural","$30,000","100",0,0,30000,30000],
["Spin","Natural","$7,500","75",1,1,7500,7500],
["Rocket","Natural","$5,000","50",1,1,5000,5000]
]]
];
function formatoNum(n){
if(n>=1000000)return (n/1000000).toFixed(n%1000000===0?0:1)+"M";
if(n>=1000)return (n/1000).toFixed(0)+"K";
return n.toString();
}
function cambiarVista(v){
document.getElementById('vista-wiki').classList.toggle('oculto',v!=='wiki');
document.getElementById('vista-trade').classList.toggle('oculto',v!=='trade');
document.getElementById('tab-wiki').classList.toggle('activa',v==='wiki');
document.getElementById('tab-trade').classList.toggle('activa',v==='trade');
}
function actualizarFecha(){
document.getElementById('fecha-actual').textContent="📅 "+new Date().toLocaleDateString('es-ES',{weekday:'long',year:'numeric',month:'long',day:'numeric'});
}
function reloj(){
const a=new Date(),m=String(59-a.getMinutes()).padStart(2,'0'),s=String(59-a.getSeconds()).padStart(2,'0');
document.getElementById('reloj-normal').textContent=String(3-(a.getHours()%4)).padStart(2,'0')+":"+m+":"+s;
document.getElementById('reloj-mirage').textContent=String(1-(a.getHours()%2)).padStart(2,'0')+":"+m+":"+s;
if(m==="59"&&s==="58")sincronizarStockReal();
}
function iniciar(){
actualizarFecha();reloj();setInterval(reloj,1000);
const cont=document.getElementById('contenedor-tableros');
const sel=document.getElementById('select-fruta-trade');
const mem=JSON.parse(localStorage.getItem('bfStockTradeV16')||'{}');
sel.innerHTML='';
cont.innerHTML=DATOS.map(([cat,tit,sub,lista])=>`<section class="tablero ${cat}"><div class="tablero-titulo"><h2>${tit}</h2><span>${sub}</span></div><div class="grid-frutas">${lista.map(([n,t,b,r,sn,sm,vt,bn])=>{
const reg=mem[n];
const norm=reg?reg[0]:sn;
const mir=reg?reg[1]:sm;
const valT=reg&&reg[2]?reg[2]:vt;
sel.innerHTML+=`<option value="${n}|${valT}|${bn}">${n} (Trade: ${formatoNum(valT)})</option>`;
return `<div class="fruta-card" data-nombre="${n}" data-normal="${!!norm}" data-mirage="${!!mir}" data-precio="${b}" data-trade="${valT}" data-beli="${bn}"><div class="fruta-top"><h3>${n}</h3><span class="tipo">${t}</span></div><p class="precio">💰 ${b} | ${r} R$</p><p class="valor-trade">⚖️ Valor Trade: <span>${formatoNum(valT)}</span></p><div class="estado-publico"></div><div class="botones-admin ${esAdmin?'':'oculto'}"><button class="btn-st btn-norm" onclick="cambiar(this,'normal')">➕ Normal</button><button class="btn-st btn-mir" onclick="cambiar(this,'mirage')">🏝️ Mirage</button><button class="btn-st btn-val" onclick="editarTrade(this)">✏️ Valor</button></div></div>`;
}).join('')}</div></section>`).join('');
aplicarAdmin();pintar();renderizarTrade();sincronizarStockReal();
}
async function sincronizarStockReal(){
const est=document.getElementById('estado-api');
est.textContent="🔄 Buscando stock real en vivo...";
try{
const res=await fetch('https://onrender.com');
if(!res.ok)throw new Error("Offline");
const data=await res.json();
const norm=(data.normal||data.normalStock||[]).map(x=>String(x.name||x).toLowerCase());
const mir=(data.mirage||data.mirageStock||[]).map(x=>String(x.name||x).toLowerCase());
if(norm.length>0||mir.length>0){
document.querySelectorAll('.fruta-card').forEach(c=>{
const n=c.dataset.nombre.toLowerCase();
c.dataset.normal=norm.some(x=>x.includes(n))?"true":"false";
c.dataset.mirage=mir.some(x=>x.includes(n))?"true":"false";
});
pintar();
est.textContent="🟢 Stock Real Sincronizado Automáticamente";est.style.color="#34d399";
return;
}
}catch(e){}
est.textContent="🟡 Stock Activo & Calculadora de Trades Lista";est.style.color="#fbbf24";
}
function activarAdmin(){
const p=prompt("Contraseña Admin:");
if(p===CLAVE_ADMIN){esAdmin=true;sessionStorage.setItem('bfAdmin','1');aplicarAdmin();}
else if(p!==null)alert("❌ Contraseña incorrecta");
}
function cerrarAdmin(){esAdmin=false;sessionStorage.removeItem('bfAdmin');aplicarAdmin();}
function aplicarAdmin(){
document.getElementById('barra-admin').classList.toggle('oculto',!esAdmin);
document.querySelectorAll('.botones-admin').forEach(x=>x.classList.toggle('oculto',!esAdmin));
}
function guardarMemoria(){
const mem={};
document.querySelectorAll('.fruta-card').forEach(x=>{
mem[x.dataset.nombre]=[x.dataset.normal==="true"?1:0,x.dataset.mirage==="true"?1:0,Number(x.dataset.trade)];
});
localStorage.setItem('bfStockTradeV16',JSON.stringify(mem));
}
function pintar(){
const cN=document.getElementById('lista-stock-normal'),cM=document.getElementById('lista-stock-mirage');
let hN='',hM='';
document.querySelectorAll('.fruta-card').forEach(c=>{
const n=c.dataset.nombre,p=c.dataset.precio,enN=c.dataset.normal==="true",enM=c.dataset.mirage==="true";
c.classList.toggle('en-stock-brillo',enN||enM);
c.querySelector('.estado-publico').innerHTML=(enN?'<span class="tag-st tag-norm">🔥 Normal</span>':'')+(enM?'<span class="tag-st tag-mir">🏝️ Mirage</span>':'')+(!enN&&!enM?'<span class="tag-st tag-off">⏳ Fuera</span>':'');
if(enN)hN+=`<div class="mini-stock-card"><strong>${n}</strong><span>${p}</span></div>`;
if(enM)hM+=`<div class="mini-stock-card mirage-card"><strong>${n}</strong><span>${p}</span></div>`;
const bN=c.querySelector('.btn-norm'),bM=c.querySelector('.btn-mir');
bN.textContent=enN?"✅ Normal":"➕ Normal";bN.classList.toggle('activo-norm',enN);
bM.textContent=enM?"✅ Mirage":"🏝️ Mirage";bM.classList.toggle('activo-mir',enM);
});
cN.innerHTML=hN||'<p style="color:#94a3b8;font-size:0.85rem;">Sin frutas en Stock Normal.</p>';
cM.innerHTML=hM||'<p style="color:#94a3b8;font-size:0.85rem;">Sin frutas en Mirage Stock.</p>';
}
function cambiar(btn,tienda){
if(!esAdmin)return;
const c=btn.closest('.fruta-card');
c.dataset[tienda]=c.dataset[tienda]==="true"?"false":"true";
guardarMemoria();pintar();filtrarFrutas();
}
function editarTrade(btn){
if(!esAdmin)return;
const c=btn.closest('.fruta-card');
const nuevo=prompt("Nuevo valor de tradeo numérico para "+c.dataset.nombre+" (ej: 30000000):",c.dataset.trade);
if(nuevo&&!isNaN(nuevo)){
c.dataset.trade=Number(nuevo);
c.querySelector('.valor-trade span').textContent=formatoNum(Number(nuevo));
guardarMemoria();
}
}
function alternarSoloStock(){
soloStock=!soloStock;
const b=document.getElementById('btn-solo-stock');
b.textContent=soloStock?"🔥 Ver solo en Stock: ON":"🔥 Ver solo en Stock: OFF";
b.classList.toggle('filtro-prendido',soloStock);
filtrarFrutas();
}
function filtrarFrutas(){
const txt=document.getElementById('buscador').value.toLowerCase();
document.querySelectorAll('.tablero').forEach(tab=>{
let v=0;
tab.querySelectorAll('.fruta-card').forEach(c=>{
const ok=c.dataset.nombre.toLowerCase().includes(txt)&&(!soloStock||c.dataset.normal==="true"||c.dataset.mirage==="true");
c.style.display=ok?'block':'none';if(ok)v++;
});
tab.style.display=v?'block':'none';
});
}
function agregarAlTrade(lado){
const val=document.getElementById('select-fruta-trade').value.split('|');
const item={n:val[0],t:Number(val[1]),b:Number(val[2])};
if(lado==='tu'&&ofertaTu.length<4)ofertaTu.push(item);
if(lado==='su'&&ofertaSu.length<4)ofertaSu.push(item);
renderizarTrade();
}
function quitarDelTrade(lado,idx){
