let soloStockActivo=false;
function actualizarFecha(){
const opciones={weekday:'long',year:'numeric',month:'long',day:'numeric'};
const hoy=new Date().toLocaleDateString('es-ES',opciones);
document.getElementById('fecha-actual').textContent="📅 "+hoy.charAt(0).toUpperCase()+hoy.slice(1);
}
function actualizarTemporizador(){
const ahora=new Date();
const horasRestantes=3-(ahora.getHours()%4);
const minutosRestantes=59-ahora.getMinutes();
const segundosRestantes=59-ahora.getSeconds();
const formato=String(horasRestantes).padStart(2,'0')+":"+String(minutosRestantes).padStart(2,'0')+":"+String(segundosRestantes).padStart(2,'0');
document.getElementById('temporizador').textContent=formato;
}
function renderizarTableroStock(){
const contenedorStock=document.getElementById('lista-stock-activo');
contenedorStock.innerHTML='';
const tarjetas=document.querySelectorAll('.fruta-card');
let hayStock=false;
tarjetas.forEach(card=>{
if(card.dataset.stock==="true"){
hayStock=true;
const item=document.createElement('div');
item.className='mini-stock-card';
item.innerHTML=`<strong>${card.querySelector('h3').textContent}</strong><span>${card.dataset.precio}</span>`;
contenedorStock.appendChild(item);
}
});
if(!hayStock){
contenedorStock.innerHTML='<p style="color:#94a3b8;">No hay frutas marcadas en stock ahora mismo.</p>';
}
}
function cambiarStock(boton){
const card=boton.closest('.fruta-card');
const enStock=card.dataset.stock==="true";
if(enStock){
card.dataset.stock="false";
boton.textContent="➕ Poner en Stock";
boton.classList.remove('activo');
}else{
card.dataset.stock="true";
boton.textContent="✅ En Stock";
boton.classList.add('activo');
}
guardarEstadoStock();
renderizarTableroStock();
filtrarFrutas();
}
function guardarEstadoStock(){
const estado={};
document.querySelectorAll('.fruta-card').forEach(card=>{
estado[card.dataset.nombre]=card.dataset.stock;
});
localStorage.setItem('bloxFruitsStock',JSON.stringify(estado));
}
function cargarEstadoStock(){
const guardado=localStorage.getItem('bloxFruitsStock');
if(!guardado)return;
const estado=JSON.parse(guardado);
document.querySelectorAll('.fruta-card').forEach(card=>{
const nombre=card.dataset.nombre;
if(estado[nombre]!==undefined){
card.dataset.stock=estado[nombre];
const boton=card.querySelector('.btn-toggle-stock');
if(estado[nombre]==="true"){
boton.textContent="✅ En Stock";
boton.classList.add('activo');
}else{
boton.textContent="➕ Poner en Stock";
boton.classList.remove('activo');
}
}
});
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
const tableros=document.querySelectorAll('.tablero');
tableros.forEach(tablero=>{
const tarjetas=tablero.querySelectorAll('.fruta-card');
let visiblesEnTablero=0;
tarjetas.forEach(card=>{
const coincideTexto=card.dataset.nombre.toLowerCase().includes(texto);
const coincideStock=!soloStockActivo||card.dataset.stock==="true";
if(coincideTexto&&coincideStock){
card.style.display='block';
visiblesEnTablero++;
}else{
card.style.display='none';
}
});
tablero.style.display=visiblesEnTablero>0?'block':'none';
});
}
cargarEstadoStock();
actualizarFecha();
actualizarTemporizador();
setInterval(actualizarTemporizador,1000);
renderizarTableroStock();
