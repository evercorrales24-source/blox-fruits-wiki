const PASS="admin1234";
let adm=sessionStorage.getItem('bfAdm')==='1',solo=false,tu=new Array(),su=new Array();
const DB=new Array(
new Array("mitica","👑 MÍTICAS (14)","Máxima Rareza",new Array(
new Array("Dragon","Bestia","$15,000,000","5,000",0,0,450000000,15000000),
new Array("Control","Natural","$9,000,000","4,000",0,0,120000000,9000000),
new Array("Kitsune","Bestia","$8,000,000","4,000",0,0,185000000,8000000),
new Array("Magnet","Natural","$6,000,000","3,500",0,0,95000000,6000000),
new Array("Venom","Natural","$6,000,000","3,500",0,0,85000000,6000000),
new Array("Tiger","Bestia","$5,000,000","3,000",0,0,75000000,5000000),
new Array("Yeti","Bestia","$5,000,000","3,000",0,0,115000000,5000000),
new Array("Spirit","Natural","$3,400,000","2,550",0,0,12000000,3400000),
new Array("Gas","Elemental","$3,200,000","2,500",0,0,65000000,3200000),
new Array("Shadow","Natural","$2,900,000","2,425",0,0,7000000,2900000),
new Array("Dough","Elemental","$2,800,000","2,400",0,0,30000000,2800000),
new Array("Mammoth","Bestia","$2,700,000","2,350",0,0,10000000,2700000),
new Array("T-Rex","Bestia","$2,700,000","2,350",0,0,22000000,2700000),
new Array("Gravity","Natural","$2,500,000","2,300",0,0,4000000,2500000)
)),
new Array("legendaria","⚡ LEGENDARIAS (11)","Alto Poder",new Array(
new Array("Blizzard","Elemental","$2,400,000","2,250",0,0,5500000,2400000),
new Array("Pain","Natural","$2,300,000","2,200",0,0,2500000,2300000),
new Array("Lightning","Elemental","$2,100,000","2,100",0,0,9500000,2100000),
new Array("Portal","Natural","$1,900,000","2,000",0,1,11000000,1900000),
new Array("Phoenix","Bestia","$1,800,000","2,000",0,0,3200000,1800000),
new Array("Sound","Natural","$1,700,000","1,900",0,0,3000000,1700000),
new Array("Spider","Natural","$1,500,000","1,800",0,0,1800000,1500000),
new Array("Creation","Natural","$1,400,000","1,750",1,0,4500000,1400000),
new Array("Love","Natural","$1,300,000","1,700",0,0,1700000,1300000),
new Array("Buddha","Bestia","$1,200,000","1,650",0,0,11500000,1200000),
new Array("Quake","Natural","$1,000,000","1,500",0,1,1200000,1000000)
)),
new Array("rara","🔮 RARAS (4)","Versátiles",new Array(
new Array("Magma","Elemental","$960,000","1,300",0,0,1300000,960000),
new Array("Ghost","Natural","$940,000","1,275",1,0,950000,940000),
new Array("Rubber","Natural","$750,000","1,200",1,0,750000,750000),
new Array("Light","Elemental","$650,000","1,100",1,1,900000,650000)
)),
new Array("pococomun","💎 POCO COMUNES (6)","Farmeo",new Array(
new Array("Diamond","Natural","$600,000","1,000",0,0,650000,600000),
new Array("Eagle","Bestia","$550,000","975",0,0,600000,550000),
new Array("Dark","Elemental","$500,000","950",1,0,500000,500000),
new Array("Sand","Elemental","$420,000","850",0,0,420000,420000),
new Array("Ice","Elemental","$350,000","750",0,0,550000,350000),
new Array("Flame","Elemental","$250,000","550",0,1,250000,250000)
)),
new Array("comun","🍃 COMUNES (7)","Básicas",new Array(
new Array("Spike","Natural","$180,000","380",0,0,180000,180000),
new Array("Smoke","Elemental","$100,000","250",1,0,100000,100000),
new Array("Bomb","Natural","$80,000","220",1,1,80000,80000),
new Array("Spring","Natural","$60,000","180",0,0,60000,60000),
new Array("Blade","Natural","$30,000","100",0,0,30000,30000),
new Array("Spin","Natural","$7,500","75",1,1,7500,7500),
new Array("Rocket","Natural","$5,000","50",1,1,5000,5000)
))
);
const fmt=n=>n>=1e6?(n/1e6).toFixed(n%1e6?1:0)+"M":n>=1e3?(n/1e3).toFixed(0)+"K":n;
function verTab(t){
document.getElementById('v-wiki').classList.toggle('oculto',t!=='wiki');
document.getElementById('v-trade').classList.toggle('oculto',t!=='trade');
document.getElementById('b-wiki').classList.toggle('on',t==='wiki');
document.getElementById('b-trade').classList.toggle('on',t==='trade');
}
function tick(){
const a=new Date(),m=String(59-a.getMinutes()).padStart(2,'0'),s=String(59-a.getSeconds()).padStart(2,'0');
document.getElementById('r-norm').textContent=String(3-(a.getHours()%4)).padStart(2,'0')+":"+m+":"+s;
document.getElementById('r-mir').textContent=String(1-(a.getHours()%2)).padStart(2,'0')+":"+m+":"+s;
if(m==="59"&&s==="58")syncAPIs();
}
function llenarSelectorTrade(){
const sel=document.getElementById('sel-fruta');
if(!sel)return;
sel.innerHTML='';
document.querySelectorAll('.card').forEach(c=>{
sel.innerHTML+='<option value="'+c.dataset.n+'|'+c.dataset.vt+'|'+c.dataset.bn+'">'+c.dataset.n+' (Trade: '+fmt(Number(c.dataset.vt))+')</option>';
});
}
function init(){
document.getElementById('fecha').textContent="📅 "+new Date().toLocaleDateString('es-ES',{weekday:'long',year:'numeric',month:'long',day:'numeric'});
tick();setInterval(tick,1000);
const mem=JSON.parse(localStorage.getItem('bfV30')||'{}');
document.getElementById('tableros').innerHTML=DB.map(g=>{
const c=g.at(0),tit=g.at(1),sub=g.at(2),ls=g.at(3);
return '<section class="tab-cat '+c+'"><div class="cat-head"><h2>'+tit+'</h2><span>'+sub+'</span></div><div class="cards">'+ls.map(f=>{
const n=f.at(0),t=f.at(1),b=f.at(2),r=f.at(3),sn=f.at(4),sm=f.at(5),vt=f.at(6),bn=f.at(7);
const m=mem[n],onN=m?m.at(0):sn,onM=m?m.at(1):sm,val=m&&m.at(2)?m.at(2):vt;
return '<div class="card" data-n="'+n+'" data-sn="'+(!!onN)+'" data-sm="'+(!!onM)+'" data-b="'+b+'" data-vt="'+val+'" data-bn="'+bn+'"><div class="c-top"><h3>'+n+'</h3><span>'+t+'</span></div><p class="p-beli">💰 '+b+' | '+r+' R$</p><p class="p-trade">⚖️ Trade: <span>'+fmt(val)+'</span></p><div class="tags"></div><div class="adm-btns '+(adm?'':'oculto')+'"><button class="bn" onclick="tog(this,\'sn\')">Normal</button><button class="bm" onclick="tog(this,\'sm\')">Mirage</button><button onclick="edVal(this)">✏️Val</button></div></div>';
}).join('')+'</div></section>';
}).join('');
llenarSelectorTrade();updAdm();draw();drawTrade();syncAPIs();
}
async function syncAPIs(){
const st=document.getElementById('api-status');
st.textContent="🔄 Conectando en vivo (Stock + Valores)...";
let okApi=false;
try{
const r=await fetch('https://allorigins.win);
if(r.ok){
const j=await r.json(),txt=(j.contents||'').toLowerCase();
if(txt.includes('rocket')&&txt.includes('stock')){
const partes=txt.split('mirage');
const secNorm=partes.at(0)||'',secMir=partes.at(1)||'';
document.querySelectorAll('.card').forEach(c=>{
const k=c.dataset.n.toLowerCase();
if(secNorm.includes('>'+k+'<')||secNorm.includes('"'+k+'"'))c.dataset.sn="true";
if(secMir.includes('>'+k+'<')||secMir.includes('"'+k+'"'))c.dataset.sm="true";
});
okApi=true;
}
}
}catch(e){}
llenarSelectorTrade();draw();drawTrade();
st.textContent=okApi?"🟢 Sincronizado en Vivo con Stock y Valores":"🟡 Modo Activo (42 Frutas, Stock & Calculadora Listos)";
st.style.color=okApi?"#34d399":"#fbbf24";
}
function loginAdmin(){const p=prompt("Clave Admin:");if(p===PASS){adm=true;sessionStorage.setItem('bfAdm','1');updAdm();}else if(p!==null)alert("❌ Clave incorrecta");}
function logoutAdmin(){adm=false;sessionStorage.removeItem('bfAdm');updAdm();}
function updAdm(){document.getElementById('admin-bar').classList.toggle('oculto',!adm);document.querySelectorAll('.adm-btns').forEach(x=>x.classList.toggle('oculto',!adm));}
function save(){const m={};document.querySelectorAll('.card').forEach(c=>m[c.dataset.n]=new Array(c.dataset.sn==="true"?1:0,c.dataset.sm==="true"?1:0,Number(c.dataset.vt)));localStorage.setItem('bfV30',JSON.stringify(m));}
function draw(){
let hN='',hM='';
document.querySelectorAll('.card').forEach(c=>{
const n=c.dataset.n,b=c.dataset.b,sn=c.dataset.sn==="true",sm=c.dataset.sm==="true";
c.classList.toggle('glow',sn||sm);
c.querySelector('.tags').innerHTML=(sn?'<span class="tag t-n">🔥 Normal</span>':'')+(sm?'<span class="tag t-m">🏝️ Mirage</span>':'')+(!sn&&!sm?'<span class="tag t-o">⏳ Fuera</span>':'');
if(sn)hN+='<div class="mini"><strong>'+n+'</strong><span>'+b+'</span></div>';
if(sm)hM+='<div class="mini"><strong>'+n+'</strong><span>'+b+'</span></div>';
const bn=c.querySelector('.bn'),bm=c.querySelector('.bm');
bn.classList.toggle('on-n',sn);bm.classList.toggle('on-m',sm);
});
document.getElementById('st-norm').innerHTML=hN||'<span style="color:#94a3b8;font-size:.8rem;">Sin frutas</span>';
document.getElementById('st-mir').innerHTML=hM||'<span style="color:#94a3b8;font-size:.8rem;">Sin frutas</span>';
}
function tog(b,k){if(!adm)return;const c=b.closest('.card');c.dataset[k]=c.dataset[k]==="true"?"false":"true";save();draw();filtrar();}
function edVal(b){if(!adm)return;const c=b.closest('.card'),v=prompt("Nuevo valor tradeo:",c.dataset.vt);if(v&&!isNaN(v)){c.dataset.vt=Number(v);c.querySelector('.p-trade span').textContent=fmt(Number(v));save();llenarSelectorTrade();drawTrade();}}
function toggleSolo(){solo=!solo;const b=document.getElementById('b-solo');b.textContent=solo?"🔥 Solo Stock: ON":"🔥 Solo Stock: OFF";b.classList.toggle('on',solo);filtrar();}
function filtrar(){
const q=document.getElementById('buscador').value.toLowerCase();
document.querySelectorAll('.tab-cat').forEach(s=>{
let v=0;s.querySelectorAll('.card').forEach(c=>{const ok=c.dataset.n.toLowerCase().includes(q)&&(!solo||c.dataset.sn==="true"||c.dataset.sm==="true");c.style.display=ok?'block':'none';if(ok)v++;});
s.style.display=v?'block':'none';
});
}
function addTrade(l){
const sel=document.getElementById('sel-fruta');if(!sel||!sel.value)return;
const v=sel.value.split('|'),it={n:v.at(0),t:Number(v.at(1)),b:Number(v.at(2))};
if(l==='tu'&&tu.length<4)tu.push(it);if(l==='su'&&su.length<4)su.push(it);drawTrade();
}
function delTrade(l,i){l==='tu'?tu.splice(i,1):su.splice(i,1);drawTrade();}
function clearTrade(){tu=new Array();su=new Array();drawTrade();}
function drawTrade(){
