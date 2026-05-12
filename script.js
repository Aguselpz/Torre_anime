const personajes = {
  "Naruto": "images/Naruto_Uzumaki.png",
  "Goku": "images/Goku.png",
  "Luffy": "images/Luffy.png",
  "Sasuke": "images/Sasuke_Uchiha.png"
};

const searchInput = document.getElementById("searchInput");
const suggestionsDiv = document.getElementById("suggestions");
const resultadoDiv = document.getElementById("resultado");
const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");
const clearAllBtn = document.getElementById("clearAll");
const removeLastBtn = document.getElementById("removeLast");

let usados = []; // personajes ya elegidos

// Mostrar sugerencias dinámicas
searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim();
  suggestionsDiv.innerHTML = "";

  if (query.length >= 3) {
    const matches = Object.keys(personajes).filter(nombre =>
      nombre.toLowerCase().includes(query.toLowerCase()) && !usados.includes(nombre)
    );

    matches.forEach(nombre => {
      const option = document.createElement("div");
      option.className = "suggestion";
      option.textContent = nombre;
      option.onclick = () => mostrarSeleccion(nombre);
      suggestionsDiv.appendChild(option);
    });
  }
});

// Mostrar modal con selección
function mostrarSeleccion(nombre) {
  resultadoDiv.innerHTML = "";

  const img = document.createElement("img");
  img.src = personajes[nombre];

  const titulo = document.createElement("h3");
  titulo.textContent = nombre;

  const botonesDiv = document.createElement("div");
  botonesDiv.className = "botones";

  const siBtn = document.createElement("button");
  siBtn.textContent = "✅";
  siBtn.onclick = () => agregarHistorial(nombre, personajes[nombre], "si");

  const dudosoBtn = document.createElement("button");
  dudosoBtn.textContent = "❓";
  dudosoBtn.onclick = () => agregarHistorial(nombre, personajes[nombre], "dudoso");

  const noBtn = document.createElement("button");
  noBtn.textContent = "❌";
  noBtn.onclick = () => agregarHistorial(nombre, personajes[nombre], "no");

  botonesDiv.appendChild(siBtn);
  botonesDiv.appendChild(dudosoBtn);
  botonesDiv.appendChild(noBtn);

  resultadoDiv.appendChild(img);
  resultadoDiv.appendChild(titulo);
  resultadoDiv.appendChild(botonesDiv);

  modal.style.display = "block"; // abrir modal
}

// Cerrar modal
closeModal.onclick = () => {
  modal.style.display = "none";
};

// Cerrar modal si se hace clic fuera
window.onclick = (event) => {
  if (event.target === modal) {
    modal.style.display = "none";
  }
};

// Agregar al historial
function agregarHistorial(nombre, imgSrc, estado) {
  const historialDiv = document.getElementById("historial");
  const card = document.createElement("div");
  card.className = "card " + estado;

  const img = document.createElement("img");
  img.src = imgSrc;

  const icono = document.createElement("div");
  icono.className = "icono";
  icono.textContent = estado === "si" ? "✅" : estado === "no" ? "❌" : "❓";

  card.appendChild(img);
  card.appendChild(icono);
  historialDiv.appendChild(card);

  usados.push(nombre); // marcar como usado
  searchInput.value = ""; // limpiar input
  suggestionsDiv.innerHTML = ""; // limpiar sugerencias
  modal.style.display = "none"; // cerrar modal
}

// Botón limpiar todo
clearAllBtn.onclick = () => {
  document.getElementById("historial").innerHTML = "";
  usados = [];
};

// Botón eliminar última elección
removeLastBtn.onclick = () => {
  const historialDiv = document.getElementById("historial");
  if (historialDiv.lastChild) {
    const lastCard = historialDiv.lastChild;
    const nombreImg = lastCard.querySelector("img").src;
    // recuperar nombre desde personajes
    const nombre = Object.keys(personajes).find(key => personajes[key] === nombreImg);
    usados = usados.filter(n => n !== nombre);
    historialDiv.removeChild(lastCard);
  }
};
