const CLAVE_ADMIN="admin1234";
let esAdmin=sessionStorage.getItem('bfAdmin')==='1';
let soloStockActivo=false;
const CATALOGO=[
{cat:"mitica",titulo:"👑 FRUTAS MÍTICAS (14)",sub:"Máxima Rareza",frutas:[
{n:"Dragon",t:"Bestia",b:"$15,000,000",r:"5,000",sn:false,sm:false},
{n:"Control",t:"Natural",b:"$9,000,000",r:"4,000",sn:false,sm:false},
{n:"Kitsune",t:"Bestia",b:"$8,000,000",r:"4,000",sn:false,sm:false},
{n:"Magnet",t:"Natural",b:"$6,000,000",r:"3,500",sn:false,sm:false},
{n:"Venom",t:"Natural",b:"$6,000,000",r:"3,500",sn:false,sm:false},
{n:"Tiger",t:"Bestia",b:"$5,000,000",r:"3,000",sn:false,sm:false},
{n:"Yeti",t:"Bestia",b:"$5,000,000",r:"3,000",sn:false,sm:false},
{n:"Spirit",t:"Natural",b:"$3,400,000",r:"2,550",sn:false,sm:false},
{n:"Gas",t:"Elemental",b:"$3,200,000",r:"2,500",sn:false,sm:false},
{n:"Shadow",t:"Natural",b:"$2,900,000",r:"2,425",sn:false,sm:false},
{n:"Dough",t:"Elemental",b:"$2,800,000",r:"2,400",sn:false,sm:false},
{n:"Mammoth",t:"Bestia",b:"$2,700,000",r:"2,350",sn:false,sm:false},
{n:"T-Rex",t:"Bestia",b:"$2,700,000",r:"2,350",sn:false,sm:false},
{n:"Gravity",t:"Natural",b:"$2,500,000",r:"2,300",sn:false,sm:false}
]},
{cat:"legendaria",titulo:"⚡ FRUTAS LEGENDARIAS (11)",sub:"Alto Poder",frutas:[
{n:"Blizzard",t:"Elemental",b:"$2,400,000",r:"2,250",sn:false,sm:false},
{n:"Pain",t:"Natural",b:"$2,300,000",r:"2,200",sn:false,sm:false},
{n:"Lightning",t:"Elemental",b:"$2,100,000",r:"2,100",sn:false,sm:false},
{n:"Portal",t:"Natural",b:"$1,900,000",r:"2,000",sn:false,sm:true},
{n:"Phoenix",t:"Bestia",b:"$1,800,000",r:"2,000",sn:false,sm:false},
{n:"Sound",t:"Natural",b:"$1,700,000",r:"1,900",sn:false,sm:false},
{n:"Spider",t:"Natural",b:"$1,500,000",r:"1,800",sn:false,sm:false},
{n:"Creation",t:"Natural",b:"$1,400,000",r:"1,750",sn:true,sm:false},
{n:"Love",t:"Natural",b:"$1,300,000",r:"1,700",sn:false,sm:false},
{n:"Buddha",t:"Bestia",b:"$1,200,000",r:"1,650",sn:false,sm:false},
{n:"Quake",t:"Natural",b:"$1,000,000",r:"1,500",sn:false,sm:true}
]},
{cat:"rara",titulo:"🔮 FRUTAS RARAS (4)",sub:"Muy Versátiles",frutas:[
{n:"Magma",t:"Elemental",b:"$960,000",r:"1,300",sn:false,sm:false},
{n:"Ghost",t:"Natural",b:"$940,000",r:"1,275",sn:true,sm:false},
{n:"Rubber",t:"Natural",b:"$750,000",r:"1,200",sn:true,sm:false},
{n:"Light",t:"Elemental",b:"$650,000",r:"1,100",sn:true,sm:true}
]},
{cat:"pococomun",titulo:"💎 FRUTAS POCO COMUNES (6)",sub:"Ideales para Farmear",frutas:[
{n:"Diamond",t:"Natural",b:"$600,000",r:"1,000",sn:false,sm:false},
{n:"Eagle",t:"Bestia",b:"$550,000",r:"975",sn:false,sm:false},
{n:"Dark",t:"Elemental",b:"$500,000",r:"950",sn:true,sm:false},
{n:"Sand",t:"Elemental",b:"$420,000",r:"850",sn:false,sm:false},
{n:"Ice",t:"Elemental",b:"$350,000",r:"750",sn:false,sm:false},
{n:"Flame",t:"Elemental",b:"$250,000",r:"550",sn:false,sm:true}
]},
{cat:"comun",titulo:"🍃 FRUTAS COMUNES (7)",sub:"Básicas / Económicas",frutas:[
{n:"Spike",t:"Natural",b:"$180,000",r:"380",sn:false,sm:false},
{n:"Smoke",t:"Elemental",b:"$100,000",r:"250",sn:true,sm:false},
{n:"Bomb",t:"Natural",b:"$80,000",r:"220",sn:true,sm:true},
{n:"Spring",t:"Natural",b:"$60,000",r:"180",sn:false,sm:false},
{n:"Blade",t:"Natural",b:"$30,000",r:"100",sn:false,sm:false},
{n:"Spin",t:"Natural",b:"$7,500",r:"75",sn:true,sm:true},
{n:"Rocket",t:"Natural",b:"$5,000",r:"50",sn:true,sm:true}
]}
];
function construirTableros(){
const cont=document.getElementById('contenedor-tableros');
const guardado=JSON.parse(localStorage.getItem('bfAdminStockV2')||'{}');
cont.innerHTML='';
CATALOGO.forEach(grupo=>{
const sec=document.createElement('section');
sec.className='tablero '+grupo.cat;
let cardsHTML='';
grupo.frutas.forEach(f=>{
const reg=guardado[f.n];
const norm=reg?reg.sn:f.sn;
const mir=reg?reg.sm:f.sm;
cardsHTML+=`<div class="fruta-card" data-nombre="${f.n}" data-normal="${norm}" data-mirage="${mir}" data-precio="${f.b}">
<div class="fruta-top"><h3>${f.n}</h3><span class="tipo">${f.t}</span></div>
<p class="precio">💰 ${f.b} | ${f.r} R$</p>
<div class="estado-publico"></div>
<div class="botones-admin ${esAdmin?'':'oculto'}">
<button class="btn-st btn-norm" onclick="toggleTienda(this,'normal')">➕ Normal</button>
<button class="btn-st btn-mir" onclick="toggleTienda(this,'mirage')">🏝️ Mirage</button>
</div>
</div>`;
});
sec.innerHTML=`<div class="tablero-titulo"><h2>${grupo.titulo}</h2><span>${grupo.sub}</span></div><div class="grid-frutas">${cardsHTML}</div>`;
cont.appendChild(sec);
});
}
function activarAdmin(){
const pass=prompt("Ingresa tu contraseña de Administrador:");
if(pass===CLAVE_ADMIN){esAdmin=true;sessionStorage.setItem('bfAdmin','1');aplicarVistaAdmin();}
else if(pass!==null){alert("❌ Contraseña incorrecta.");}
}
function cerrarAdmin(){esAdmin=false;sessionStorage.removeItem('bfAdmin');aplicarVistaAdmin();}
function aplicarVistaAdmin(){
document.getElementById('barra-admin').classList.toggle('oculto',!esAdmin);
document.querySelectorAll('.botones-admin').forEach(b=>b.classList.toggle('oculto',!esAdmin));
}
function actualizarFecha(){
const hoy=new Date().toLocaleDateString('es-ES',{weekday:'long',year:'numeric',month:'long',day:'numeric'});
document.getElementById('fecha-actual').textContent="📅 "+hoy.charAt(0).toUpperCase()+hoy.slice(1);
}
function actualizarRelojes(){
const ahora=new Date();
const min=String(59-ahora.getMinutes()).padStart(2,'0');
const seg=String(59-ahora.getSeconds()).padStart(2,'0');
document.getElementById('reloj-normal').textContent=String(3-(ahora.getHours()%4)).padStart(2,'0')+":"+min+":"+seg;
document.getElementById('reloj-mirage').textContent=String(1-(ahora.getHours()%2)).padStart(2,'0')+":"+min+":"+seg;
}
function renderizarTodo(){
const contNorm=document.getElementById('lista-stock-normal');
const contMir=document.getElementById('lista-stock-mirage');
contNorm.innerHTML='';contMir.innerHTML='';
let hayNorm=false,hayMir=false;
document.querySelectorAll('.fruta-card').forEach(card=>{
const nombre=card.dataset.nombre;
const precio=card.dataset.precio;
const enNorm=card.dataset.normal==="true";
const enMir=card.dataset.mirage==="true";
card.classList.toggle('en-stock-brillo',enNorm||enMir);
const pub=card.querySelector('.estado-publico');
pub.innerHTML='';
if(enNorm){
hayNorm=true;
pub.innerHTML+='<span class="tag-st tag-norm">🔥 Stock Normal</span>';
contNorm.innerHTML+=`<div class="mini-stock-card"><strong>${nombre}</strong><span>${precio}</span></div>`;
}
if(enMir){
hayMir=true;
pub.innerHTML+='<span class="tag-st tag-mir">🏝️ Mirage Stock</span>';
contMir.innerHTML+=`<div class="mini-stock-card mirage-card"><strong>${nombre}</strong><span>${precio}</span></div>`;
}
if(!enNorm&&!enMir)pub.innerHTML='<span class="tag-st tag-off">⏳ Fuera de Stock</span>';
const btnN=card.querySelector('.btn-norm');
const btnM=card.querySelector('.btn-mir');
btnN.textContent=enNorm?"✅ Normal":"➕ Normal";
btnN.classList.toggle('activo-norm',enNorm);
btnM.textContent=enMir?"✅ Mirage":"🏝️ Mirage";
btnM.classList.toggle('activo-mir',enMir);
});
if(!hayNorm)contNorm.innerHTML='<p style="color:#94a3b8;font-size:0.85rem;">Sin frutas en Stock Normal.</p>';
if(!hayMir)contMir.innerHTML='<p style="color:#94a3b8;font-size:0.85rem;">Sin frutas en Mirage Stock.</p>';
}
function toggleTienda(boton,tienda){
if(!esAdmin)return;
const card=boton.closest('.fruta-card');
card.dataset[tienda]=card.dataset[tienda]==="true"?"false":"true";
const datos={};
document.querySelectorAll('.fruta-card').forEach(c=>{
datos[c.dataset.nombre]={sn:c.dataset.normal==="true",sm:c.dataset.mirage==="true"};
});
localStorage.setItem('bfAdminStockV2',JSON.stringify(datos));
renderizarTodo();
filtrarFrutas();
}
function alternarSoloStock(){
soloStockActivo=!soloStockActivo;
const btn=document.getElementById('btn-solo-stock');
btn.textContent=soloStockActivo?"🔥 Ver solo en Stock: ON":"🔥 Ver solo en Stock: OFF";
btn.classList.toggle('filtro-prendido',soloStockActivo);
filtrarFrutas();
}
function filtrarFrutas(){
const texto=document.getElementById('buscador').value.toLowerCase();
document.querySelectorAll('.tablero').forEach(tablero=>{
let visibles=0;
tablero.querySelectorAll('.fruta-card').forEach(card=>{
const okTexto=card.dataset.nombre.toLowerCase().includes(texto);
const enStock=card.dataset.normal==="true"||card.dataset.mirage==="true";
const okStock=!soloStockActivo||enStock;
if(okTexto&&okStock){card.style.display='block';visibles++;}
else{card.style.display='none';}
});
tablero.style.display=visibles>0?'block':'none';
});
}
construirTableros();
aplicarVistaAdmin();
actualizarFecha();
actualizarRelojes();
setInterval(actualizarRelojes,1000);
renderizarTodo();
