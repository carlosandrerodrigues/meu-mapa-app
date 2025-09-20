let maps = [
  { name: "Localidade A", image: "maps/mapa1.jpg" },
  { name: "Localidade B", image: "maps/mapa2.jpg" },
  { name: "Localidade C", image: "maps/mapa3.jpg" }
];

let currentMap = null;

// Inicializa a lista
function init() {
  const list = document.getElementById("locationList");
  list.innerHTML = "";
  maps.forEach(map => {
    let li = document.createElement("li");
    li.textContent = map.name;
    li.onclick = () => showMap(map);
    list.appendChild(li);
  });
}

// Buscar ao apertar ENTER
function handleEnter(event) {
  if (event.key === "Enter") {
    searchLocation();
  }
}

// Busca pelo nome
function searchLocation() {
  const input = document.getElementById("searchInput").value.toLowerCase();
  const found = maps.find(m => m.name.toLowerCase().includes(input));
  if (found) {
    showMap(found);
  } else {
    alert("Localidade não encontrada.");
  }
}

// Exibir mapa
function showMap(map) {
  currentMap = map;
  document.querySelector(".container").classList.add("hidden");
  document.getElementById("mapPage").classList.remove("hidden");
  document.getElementById("mapTitle").textContent = map.name;
  document.getElementById("mapImage").src = map.image;
}

// Voltar
function goBack() {
  document.getElementById("mapPage").classList.add("hidden");
  document.querySelector(".container").classList.remove("hidden");
}

// Imprimir todos
function printAll() {
  const win = window.open("");
  maps.forEach(m => {
    win.document.write(`<h3>${m.name}</h3><img src="${m.image}" style="max-width:100%;"><br>`);
  });
  win.print();
  win.close();
}

// Gerar PDF com todos
function generatePDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  let y = 20;

  maps.forEach((m, i) => {
    doc.text(m.name, 10, y);
    y += 10;
    doc.addImage(m.image, "JPEG", 10, y, 180, 120);
    y += 130;
    if (i < maps.length - 1) doc.addPage();
  });

  doc.save("mapas.pdf");
}

// Imprimir mapa único
function printSingle() {
  if (!currentMap) return;
  const win = window.open("");
  win.document.write(`<h3>${currentMap.name}</h3><img src="${currentMap.image}" style="max-width:100%;">`);
  win.print();
  win.close();
}

// PDF único
function generateSingle() {
  if (!currentMap) return;
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  doc.text(currentMap.name, 10, 10);
  doc.addImage(currentMap.image, "JPEG", 10, 20, 180, 160);
  doc.save(`${currentMap.name}.pdf`);
}

document.addEventListener("DOMContentLoaded", init);
