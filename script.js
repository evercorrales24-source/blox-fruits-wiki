const fechaStock = new Date().toLocaleDateString("es-CO");
const catalogo = [
  { nombre: "Dragon", precio: 15000000, valor: "2.6B", demanda: "10/10", tendencia: "Sube" },
  { nombre: "Leopard", precio: 12000000, valor: "2.2B", demanda: "9/10", tendencia: "Sube" },
  { nombre: "Kitsune", precio: 8000000, valor: "510M", demanda: "9/10", tendencia: "Sube" },
  { nombre: "Venom", precio: 6000000, valor: "120M", demanda: "8/10", tendencia: "Sube" },
  { nombre: "Dough", precio: 5000000, valor: "1.8B", demanda: "7/10", tendencia: "Estable" },
  { nombre: "Mammoth", precio: 4500000, valor: "1.7B", demanda: "7/10", tendencia: "Baja" },
  { nombre: "T-Rex", precio: 4000000, valor: "1.6B", demanda: "6/10", tendencia: "Sube" },
  { nombre: "Shadow", precio: 3500000, valor: "1.5B", demanda: "6/10", tendencia: "Estable" },
  { nombre: "Gas", precio: 3000000, valor: "1.4B", demanda: "6/10", tendencia: "Baja" },
  { nombre: "Yeti", precio: 2800000, valor: "1.3B", demanda: "5/10", tendencia: "Estable" },
  { nombre: "Buddha", precio: 2200000, valor: "1.5B", demanda: "5/10", tendencia: "Estable" },
  { nombre: "Control", precio: 2000000, valor: "1.3B", demanda: "5/10", tendencia: "Sube" },
  { nombre: "Spirit", precio: 1900000, valor: "1.2B", demanda: "5/10", tendencia: "Estable" },
  { nombre: "Gravity", precio: 1800000, valor: "1.1B", demanda: "4/10", tendencia: "Baja" },
  { nombre: "Portal", precio: 1700000, valor: "1.0B", demanda: "4/10", tendencia: "Sube" },
  { nombre: "Rumble", precio: 1600000, valor: "900M", demanda: "4/10", tendencia: "Estable" },
  { nombre: "Blizzard", precio: 1500000, valor: "850M", demanda: "3/10", tendencia: "Baja" },
  { nombre: "Phoenix", precio: 1400000, valor: "800M", demanda: "3/10", tendencia: "Sube" },
  { nombre: "Sound", precio: 1300000, valor: "750M", demanda: "3/10", tendencia: "Estable" },
  { nombre: "Rubber", precio: 1200000, valor: "700M", demanda: "2/10", tendencia: "Baja" },
  { nombre: "Barrier", precio: 1100000, valor: "650M", demanda: "2/10", tendencia: "Estable" },
  { nombre: "Ice", precio: 900000, valor: "550M", demanda: "1/10", tendencia: "Baja" },
  { nombre: "Sand", precio: 850000, valor: "500M", demanda: "1/10", tendencia: "Estable" },
  { nombre: "Dark", precio: 800000, valor: "450M", demanda: "1/10", tendencia: "Baja" },
  { nombre: "Light", precio: 750000, valor: "400M", demanda: "1/10", tendencia: "Sube" },
  { nombre: "Flame", precio: 700000, valor: "380M", demanda: "1/10", tendencia: "Estable" },
  { nombre: "Falcon", precio: 650000, valor: "350M", demanda: "1/10", tendencia: "Baja" },
  { nombre: "Spike", precio: 600000, valor: "320M", demanda: "1/10", tendencia: "Estable" },
  { nombre: "Spring", precio: 550000, valor: "300M", demanda: "1/10", tendencia: "Sube" },
  { nombre: "Bomb", precio: 500000, valor: "280M", demanda: "1/10", tendencia: "Baja" },
  { nombre: "Smoke", precio: 450000, valor: "250M", demanda: "1/10", tendencia: "Estable" },
  { nombre: "Chop", precio: 400000, valor: "220M", demanda: "1/10", tendencia: "Baja" }
];const enStock = ["Dragon", "Leopard", "Kitsune", "Dough", "Portal"];

const cuerpoTabla = document.getElementById("cuerpo-tabla");

function pintarTabla(lista) {
  cuerpoTabla.innerHTML = "";
  lista.forEach(f => {
 const hay = enStock.includes(f.nombre);
 const estado = hay ? "En stock" : "Sin stock";
 const clase = hay ? "en-stock" : "sin-stock";

 const fila = document.createElement("tr");
 fila.innerHTML = `
 <td>${f.nombre}</td>
 <td>${f.precio.toLocaleString("es-CO")}</td>
 <td>${f.valor}</td>
 <td>${f.demanda}</td>
 <td>${f.tendencia}</td>
 <td class="${clase}">${estado}</td>
 `;
 cuerpoTabla.appendChild(fila);
  });
}

pintarTabla(catalogo);

// ==== BUSCADOR ====
const buscador = document.getElementById("buscador");
buscador.addEventListener("input", () => {
  const texto = buscador.value.toLowerCase();
  const filtradas = catalogo.filter(f => f.nombre.toLowerCase().includes(texto));
  pintarTabla(filtradas);
});

// ==== FECHA ====
document.getElementById("fecha-stock").textContent = "Stock actualizado: " + fechaStock;
