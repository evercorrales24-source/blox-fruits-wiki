const CLAVE_ADMIN="admin1234";
let esAdmin=sessionStorage.getItem('bfAdmin')==='1';
let soloStock=false;
const DATOS=[
["mitica","👑 FRUTAS MÍTICAS (14)","Máxima Rareza",[
["Dragon","Bestia","$15,000,000","5,000",0,0],["Control","Natural","$9,000,000","4,000",0,0],
["Kitsune","Bestia","$8,000,000","4,000",0,0],["Magnet","Natural","$6,000,000","3,500",0,0],
["Venom","Natural","$6,000,000","3,500",0,0],["Tiger","Bestia","$5,000,000","3,000",0,0],
["Yeti","Bestia","$5,000,000","3,000",0,0],["Spirit","Natural","$3,400,000","2,550",0,0],
["Gas","Elemental","$3,200,000","2,500",0,0],["Shadow","Natural","$2,900,000","2,425",0,0],
["Dough","Elemental","$2,800,000","2,400",0,0],["Mammoth","Bestia","$2,700,000","2,350",0,0],
["T-Rex","Bestia","$2,700,000","2,350",0,0],["Gravity","Natural","$2,500,000","2,300",0,0]
]],
["legendaria","⚡ FRUTAS LEGENDARIAS (11)","Alto Poder",[
["Blizzard","Elemental","$2,400,000","2,250",0,0],["Pain","Natural","$2,300,000","2,200",0,0],
["Lightning","Elemental","$2,100,000","2,100",0,0],["Portal","Natural","$1,900,000","2,000",0,1],
["Phoenix","Bestia","$1,800,000","2,000",0,0],["Sound","Natural","$1,700,000","1,900",0,0],
["Spider","Natural","$1,500,000","1,800",0,0],["Creation","Natural","$1,400,000","1,750",1,0],
["Love","Natural","$1,300,000","1,700",0,0],["Buddha","Bestia","$1,200,000","1,650",0,0],
["Quake","Natural","$1,000,000","1,500",0,1]
]],
["rara","🔮 FRUTAS RARAS (4)","Muy Versátiles",[
["Magma","Elemental","$960,000","1,300",0,0],["Ghost","Natural","$940,000","1,275",1,0],
["Rubber","Natural","$750,000","1,200",1,0],["Light","Elemental","$650,000","1,100",1,1]
]],
["pococomun","💎 FRUTAS POCO COMUNES (6)","Ideales para Farmear",[
["Diamond","Natural","$600,000","1,000",0,0],["Eagle","Bestia","$550,000","975",0,0],
["Dark","Elemental","$500,000","950",1,0],["Sand","Elemental","$420,000","850",0,0],
["Ice","Elemental","$350,000","750",0,0],["Flame","Elemental","$250,000","550",0,1]
]],
["comun","🍃 FRUTAS COMUNES (7)","Básicas / Económicas",[
["Spike","Natural","$180,000","380",0,0],["Smoke","Elemental","$100,000","250",1,0],
["Bomb","Natural","$80,000","220",1,1],["Spring","Natural","$60,000","180",0,0],
["Blade","Natural","$30,000","100",0,0],["Spin","Natural","$7,500","75",1,1],
["Rocket","Natural","$5,000","50",1,1]
]]
];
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
const mem=JSON.parse(localStorage.getItem('bfStockV11')||'{}');
cont.innerHTML=DATOS.map(([cat,tit,sub,lista])=>`<section class="tablero ${cat}"><div class="tablero-titulo"><h2>${tit}</h2><span>${sub}</span></div><div class="grid-frutas">${lista.map(([n,t,b,r,sn,sm])=>{
const st=mem[n]||[sn,sm];
return `<div class="fruta-card" data-nombre="${n}" data-normal="${!!st[0]}" data-mirage="${!!st[1]}" data-precio="${b}"><div class="fruta-top"><h3>${n}</h3><span class="tipo">${t}</span></div><p class="precio">💰 ${b} | ${r} R$</p><div class="estado-publico"></div><div class="botones-admin ${esAdmin?'':'oculto'}"><button class="btn-st btn-norm" onclick="cambiar(this,'normal')">➕ Normal</button><button class="btn-st btn-mir" onclick="cambiar(this,'mirage')">🏝️ Mirage</button></div></div>`;
}).join('')}</div></section>`).join('');
aplicarAdmin();pintar();sincronizarStockReal();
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
est.textContent="🟡 Stock Activo (Sincronizado / Modo Admin listo)";est.style.color="#fbbf24";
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
const mem={};
document.querySelectorAll('.fruta-card').forEach(x=>mem[x.dataset.nombre]=[x.dataset.normal==="true"?1:0,x.dataset.mirage==="true"?1:0]);
localStorage.setItem('bfStockV11',JSON.stringify(mem));
pintar();filtrarFrutas();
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
iniciar();
