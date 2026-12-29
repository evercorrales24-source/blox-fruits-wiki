const CLAVE_ADMIN="admin1234";
let esAdmin=false;
let soloStockActivo=false;
function activarAdmin(){
const pass=prompt("Ingresa tu contraseña de Administrador:");
if(pass===CLAVE_ADMIN){
esAdmin=true;
sessionStorage.setItem('bfAdmin','1');
aplicarVistaAdmin();
alert("✅ Modo Admin activado. Ahora puedes cambiar el Stock.");
}else if(pass!==null){
alert("❌ Contraseña incorrecta.");
}
}
function cerrarAdmin(){
esAdmin=false;
sessionStorage.removeItem('bfAdmin');
aplicarVistaAdmin();
}
function aplicarVistaAdmin(){
document.getElementById('barra-admin').classList.toggle('oculto',!esAdmin);
document.querySelectorAll('.botones-admin').forEach(b=>b.classList.toggle('oculto',!esAdmin));
}
function actualizarFecha(){
const opciones={weekday:'long',year:'numeric',month:'long',day:'numeric'};
const hoy=new Date().toLocaleDateString('es-ES',opciones);
document.getElementById('fecha-actual').textContent="📅 "+hoy.charAt(0).toUpperCase()+hoy.slice(1);
}
function actualizarRelojes(){
const ahora=new Date();
const min=String(59-ahora.getMinutes()).padStart(2,'0');
const seg=String(59-ahora.getSeconds()).padStart(2,'0');
const hNorm=String(3-(ahora.getHours()%4)).padStart(2,'0');
const hMir=String(1-(ahora.getHours()%2)).padStart(2,'0');
document.getElementById('reloj-normal').textContent=hNorm+":"+min+":"+seg;
document.getElementById('reloj-mirage').textContent=hMir+":"+min+":"+seg;
}
function renderizarTodo(){
const contNorm=document.getElementById('lista-stock-normal');
const contMir=document.getElementById('lista-stock-mirage');
contNorm.innerHTML='';contMir.innerHTML='';
let hayNorm=false,hayMir=false;
document.querySelectorAll('.fruta-card').forEach(card=>{
const nombre=card.querySelector('h3').textContent;
const precio=card.dataset.precio;
const enNorm=card.dataset.normal==="true";
const enMir=card.dataset.mirage==="true";
card.classList.toggle('en-stock-brillo',enNorm||enMir);
const pub=card.querySelector('.estado-publico');
pub.innerHTML='';
if(enNorm){
hayNorm=true;
pub.innerHTML+='<span class="tag-st tag-norm">🔥 Stock Normal</span>';
const el=document.createElement('div');
el.className='mini-stock-card';
el.innerHTML=`<strong>${nombre}</strong><span>${precio}</span>`;
contNorm.appendChild(el);
}
if(enMir){
hayMir=true;
pub.innerHTML+='<span class="tag-st tag-mir">🏝️ Mirage Stock</span>';
const el=document.createElement('div');
el.className='mini-stock-card mirage-card';
el.innerHTML=`<strong>${nombre}</strong><span>${precio}</span>`;
contMir.appendChild(el);
}
if(!enNorm&&!enMir){
pub.innerHTML='<span class="tag-st tag-off">⏳ Fuera de Stock</span>';
}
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
guardarStock();
renderizarTodo();
filtrarFrutas();
}
function guardarStock(){
const datos={};
document.querySelectorAll('.fruta-card').forEach(c=>{
datos[c.dataset.nombre]={normal:c.dataset.normal,mirage:c.dataset.mirage};
});
localStorage.setItem('bfAdminStock',JSON.stringify(datos));
}
function cargarStock(){
const guardado=localStorage.getItem('bfAdminStock');
if(!guardado)return;
const datos=JSON.parse(guardado);
document.querySelectorAll('.fruta-card').forEach(c=>{
const reg=datos[c.dataset.nombre];
if(reg){c.dataset.normal=reg.normal;c.dataset.mirage=reg.mirage;}
});
}
if(sessionStorage.getItem('bfAdmin')==='1')esAdmin=true;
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
const enAlgunStock=card.dataset.normal==="true"||card.dataset.mirage==="true";
const okStock=!soloStockActivo||enAlgunStock;
if(okTexto&&okStock){card.style.display='block';visibles++;}
else{card.style.display='none';}
});
tablero.style.display=visibles>0?'block':'none';
});
}
cargarStock();
aplicarVistaAdmin();
actualizarFecha();
actualizarRelojes();
setInterval(actualizarRelojes,1000);
renderizarTodo();
