// =============================== //
// Simulador Tienda - PreEntrega 2 de Ignacio Irusquieta//
// =============================== //

// Array de objetos productos //
const productos = [
  { id: 1, nombre: "Auriculares", precio: 15000 },
  { id: 2, nombre: "Teclado", precio: 20000 },
  { id: 3, nombre: "Mouse", precio: 8000 },
  { id: 4, nombre: "Monitor", precio: 50000 },
];

// Carrito (inicia vacío o desde localStorage) //
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// --- DOM --- //
const contenedorProductos = document.getElementById("productos");
const listaCarrito = document.getElementById("carrito");
const totalElemento = document.getElementById("total");
const btnVaciar = document.getElementById("vaciar");

// Mostrar productos en pantalla //
function mostrarProductos() {
  contenedorProductos.innerHTML = "";
  productos.forEach((prod) => {
    const div = document.createElement("div");
    div.className = "producto";
    div.innerHTML = `
      <h3>${prod.nombre}</h3>
      <p>Precio: $${prod.precio}</p>
      <button data-id="${prod.id}">Agregar</button>
    `;
    contenedorProductos.appendChild(div);
  });
}

// Mostrar carrito //
function mostrarCarrito() {
  listaCarrito.innerHTML = "";
  let total = 0;

  carrito.forEach((item, index) => {
    total += item.precio;
    const li = document.createElement("li");
    li.textContent = `${item.nombre} - $${item.precio}`;
    // Botón eliminar //
    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "❌";
    btnEliminar.onclick = () => eliminarDelCarrito(index);
    li.appendChild(btnEliminar);
    listaCarrito.appendChild(li);
  });

  totalElemento.textContent = total;
  // Guardar en localStorage //
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

// Agregar al carrito //
function agregarAlCarrito(id) {
  const producto = productos.find((p) => p.id === id);
  if (producto) {
    carrito.push(producto);
    mostrarCarrito();
  }
}

// Eliminar un producto //
function eliminarDelCarrito(index) {
  carrito.splice(index, 1);
  mostrarCarrito();
}

// Vaciar carrito //
btnVaciar.addEventListener("click", () => {
  carrito = [];
  mostrarCarrito();
});

// Evento para agregar productos //
contenedorProductos.addEventListener("click", (e) => {
  if (e.target.tagName === "BUTTON") {
    const id = parseInt(e.target.dataset.id);
    agregarAlCarrito(id);
  }
});

// Inicializar //
mostrarProductos();
mostrarCarrito();
