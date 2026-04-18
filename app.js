let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const productos = [

  // HOODIES
{id:1,nombre:"Sudadera Negra",precio:500,categoria:"hoodie",img:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"},
{id:2,nombre:"Sudadera Blanca",precio:520,categoria:"hoodie",img:"https://images.unsplash.com/photo-1618354691373-d851c5c3a990"},
{id:3,nombre:"Hoodie Gris Oversize",precio:650,categoria:"hoodie",img:"https://images.unsplash.com/photo-1618354691438-25bc04584c23"},
{id:4,nombre:"Hoodie Beige Minimal",precio:620,categoria:"hoodie",img:"https://images.unsplash.com/photo-1618354691550-3c9b7b6f8a5c"},
{id:5,nombre:"Hoodie Street Negro",precio:680,categoria:"hoodie",img:"https://images.unsplash.com/photo-1618354691792-d1d42acfd860"},
{id:6,nombre:"Hoodie Blanco Logo",precio:700,categoria:"hoodie",img:"https://images.unsplash.com/photo-1620799140408-edc6dcb6d633"},
{id:7,nombre:"Sudadera Azul",precio:540,categoria:"hoodie",img:"https://images.unsplash.com/photo-1620799140161-0a9c7f7c1a1c"},
{id:8,nombre:"Sudadera Verde",precio:560,categoria:"hoodie",img:"https://images.unsplash.com/photo-1620799140388-6c3a6f4d5c2b"},
{id:9,nombre:"Hoodie Oversize Negro",precio:720,categoria:"hoodie",img:"https://images.unsplash.com/photo-1618354691985-2d6b2c9d7a2a"},
{id:10,nombre:"Hoodie Estampado",precio:750,categoria:"hoodie",img:"https://images.unsplash.com/photo-1618354691438-25bc04584c23"},
{id:11,nombre:"Sudadera Casual",precio:580,categoria:"hoodie",img:"https://images.unsplash.com/photo-1618354691373-d851c5c3a990"},
{id:12,nombre:"Hoodie Premium",precio:800,categoria:"hoodie",img:"https://images.unsplash.com/photo-1620799140408-edc6dcb6d633"},

  // PLAYERAS
  {id:13,nombre:"Playera Básica Negra",precio:300,categoria:"playera",img:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"},
{id:14,nombre:"Playera Blanca",precio:300,categoria:"playera",img:"https://images.unsplash.com/photo-1521335629791-ce4aec67dd47"},
{id:15,nombre:"Playera Oversize",precio:350,categoria:"playera",img:"https://images.unsplash.com/photo-1521572267360-ee0c2909d518"},
{id:16,nombre:"Playera Estampada",precio:400,categoria:"playera",img:"https://images.unsplash.com/photo-1503342217505-b0a15ec3261c"},
{id:17,nombre:"Playera Streetwear",precio:380,categoria:"playera",img:"https://images.unsplash.com/photo-1520975682031-a2c0f3f7b3f1"},
{id:18,nombre:"Playera Negra Logo",precio:420,categoria:"playera",img:"https://images.unsplash.com/photo-1520975916090-3105956dac38"},
{id:19,nombre:"Playera Blanca Logo",precio:420,categoria:"playera",img:"https://images.unsplash.com/photo-1520975742157-7c6a1a3c7c4a"},
{id:20,nombre:"Playera Gris",precio:320,categoria:"playera",img:"https://images.unsplash.com/photo-1520975922284-9bde8c8b1c8b"},
{id:21,nombre:"Playera Vintage",precio:450,categoria:"playera",img:"https://images.unsplash.com/photo-1520975901300-5f4e7f4a3c7a"},
{id:22,nombre:"Playera Casual",precio:330,categoria:"playera",img:"https://images.unsplash.com/photo-1520975673993-3f4e7c9b1a2d"},
{id:23,nombre:"Playera Premium",precio:480,categoria:"playera",img:"https://images.unsplash.com/photo-1521335629791-ce4aec67dd47"},
{id:24,nombre:"Playera Urban",precio:410,categoria:"playera",img:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"},

  // PANTALONES
  {id:25,nombre:"Pantalón Negro Slim",precio:600,categoria:"pantalon",img:"https://source.unsplash.com/300x300/?black,jeans"},
  {id:26,nombre:"Jogger Gris",precio:550,categoria:"pantalon",img:"https://source.unsplash.com/300x300/?grey,jogger"},
  {id:27,nombre:"Pantalón Cargo",precio:700,categoria:"pantalon",img:"https://source.unsplash.com/300x300/?cargo,pants"},
  {id:28,nombre:"Pantalón Oversize",precio:750,categoria:"pantalon",img:"https://source.unsplash.com/300x300/?oversized,pants"},
  {id:29,nombre:"Pantalón Casual",precio:580,categoria:"pantalon",img:"https://source.unsplash.com/300x300/?casual,pants"},
  {id:30,nombre:"Jogger Negro",precio:560,categoria:"pantalon",img:"https://source.unsplash.com/300x300/?black,jogger"},
  {id:31,nombre:"Pantalón Beige",precio:620,categoria:"pantalon",img:"https://source.unsplash.com/300x300/?beige,pants"},
  {id:32,nombre:"Pantalón Street",precio:680,categoria:"pantalon",img:"https://source.unsplash.com/300x300/?streetwear,pants"},
  {id:33,nombre:"Pantalón Premium",precio:800,categoria:"pantalon",img:"https://source.unsplash.com/300x300/?premium,pants"},
  {id:34,nombre:"Jogger Verde",precio:570,categoria:"pantalon",img:"https://source.unsplash.com/300x300/?green,jogger"},
  {id:35,nombre:"Pantalón Azul",precio:610,categoria:"pantalon",img:"https://source.unsplash.com/300x300/?blue,pants"},
  {id:36,nombre:"Pantalón Minimal",precio:650,categoria:"pantalon",img:"https://source.unsplash.com/300x300/?minimal,pants"}

];

function filtrar(categoria){
  const cont = document.getElementById("productos");
  if(!cont) return;

  cont.innerHTML = "";

  let filtrados;

  if(categoria === "todos"){
    filtrados = productos;
  } else {
    filtrados = productos.filter(p => p.categoria === categoria);
  }

  filtrados.forEach(p => {
    const esFav = esFavorito(p);

    cont.innerHTML += `
    <div class="card">

      <div class="img-container">
        <img src="${p.img}">
        <span class="favorito ${esFav ? 'activo' : ''}" 
              onclick='toggleFavorito(${JSON.stringify(p)})'>
          ❤️
        </span>
      </div>

      <h3>${p.nombre}</h3>
      <p>$${p.precio}</p>

      <button onclick="agregarCarrito(${p.id},this)">Agregar</button>
    </div>`;
  });
}

function filtrar(categoria, elemento){
  const cont = document.getElementById("productos");
  if(!cont) return;

  // 🔥 Quitar activo a todos
  document.querySelectorAll(".filtro").forEach(btn => {
    btn.classList.remove("activo");
  });

  // 🔥 Activar el seleccionado
  if(elemento){
    elemento.classList.add("activo");
  }

  cont.innerHTML = "";

  let filtrados = categoria === "todos"
    ? productos
    : productos.filter(p => p.categoria === categoria);

  filtrados.forEach(p => {
    const esFav = esFavorito(p);

    cont.innerHTML += `
    <div class="card">
      <div class="img-container">
        <img src="${p.img}">
        <span class="favorito ${esFav ? 'activo' : ''}" 
              onclick='toggleFavorito(${JSON.stringify(p)})'>
          ❤️
        </span>
      </div>

      <h3>${p.nombre}</h3>
      <p>$${p.precio}</p>

      <button onclick="agregarCarrito(${p.id},this)">Agregar</button>
    </div>`;
  });
}


// ===================== PRODUCTOS =====================
function renderProductos(){
  const cont = document.getElementById("productos");
  if(!cont) return;

  cont.innerHTML = "";

  productos.forEach(p => {
    const esFav = esFavorito(p);

    cont.innerHTML += `
    <div class="card">

      <div class="img-container">
        <img src="${p.img}">

        <span class="favorito ${esFav ? 'activo' : ''}" 
              onclick='toggleFavorito(${JSON.stringify(p)})'>
          ❤️
        </span>
      </div>

      <h3>${p.nombre}</h3>
      <p>$${p.precio}</p>

      <button onclick="agregarCarrito(${p.id},this)">Agregar</button>
    </div>`;
  });
}


// ===================== CARRITO =====================
function agregarCarrito(id, boton){
  const producto = productos.find(p=>p.id===id);
  const existente = carrito.find(p=>p.id===id);

  if(existente){
    existente.cantidad += 1;
  } else {
    carrito.push({...producto, cantidad:1});
  }

  localStorage.setItem("carrito", JSON.stringify(carrito));

  const img = boton.parentElement.querySelector("img");
  animarAlCarrito(img);

  actualizarContador();
}

function actualizarContador(){
  const c = document.getElementById("cart-count");
  if(!c) return;

  let total=0;
  carrito.forEach(p=> total += p.cantidad);
  c.textContent = total;
}


// ===================== FAVORITOS =====================
function obtenerClaveFavoritos() {
  let user = localStorage.getItem("usuarioActivo");
  return user ? "favoritos_" + user : null;
}

function esFavorito(producto) {
  let clave = obtenerClaveFavoritos();
  if (!clave) return false;

  let favoritos = JSON.parse(localStorage.getItem(clave)) || [];
  return favoritos.some(p => p.id === producto.id);
}

function toggleFavorito(producto) {
  let clave = obtenerClaveFavoritos();

  if (!clave) {
    alert("Debes iniciar sesión");
    return;
  }

  let favoritos = JSON.parse(localStorage.getItem(clave)) || [];

  let index = favoritos.findIndex(p => p.id === producto.id);

  if (index >= 0) {
    favoritos.splice(index, 1);
  } else {
    favoritos.push(producto);
  }

  localStorage.setItem(clave, JSON.stringify(favoritos));

  renderProductos(); // refresca corazones
}


// ===================== CARRITO UI =====================
function renderCarrito(){
  const cont = document.getElementById("cart-items");
  if(!cont) return;

  cont.innerHTML = "";
  let suma = 0;

  carrito.forEach((p, i) => {
    const sub = p.precio * p.cantidad;
    suma += sub;

    const subtotalEl = document.getElementById("subtotal");
if(subtotalEl) subtotalEl.textContent = suma;

const totalEl = document.getElementById("total");
if(totalEl) totalEl.textContent = suma + 50;

    cont.innerHTML += `
      <div class="cart-item">
        <img src="${p.img}">
        <h3>${p.nombre}</h3>
        <p>$${p.precio}</p>

        <button onclick="cambiarCantidad(${i}, -1)">−</button>
        <span>${p.cantidad}</span>
        <button onclick="cambiarCantidad(${i}, 1)">+</button>

        <button onclick="eliminar(${i})">🗑</button>
      </div>
    `;
  });

  const total = document.getElementById("total");
  if(total) total.textContent = "$" + suma;
}

function cambiarCantidad(i,c){
  carrito[i].cantidad += c;

  if(carrito[i].cantidad <= 0){
    carrito.splice(i,1);
  }

  localStorage.setItem("carrito", JSON.stringify(carrito));
  renderCarrito();
  actualizarContador();
}

function eliminar(i){
  carrito.splice(i,1);
  localStorage.setItem("carrito", JSON.stringify(carrito));
  renderCarrito();
  actualizarContador();
}


// ===================== ANIMACIÓN =====================
function animarAlCarrito(img){
  const cart = document.querySelector(".cart-icon");
  if(!cart) return;

  const clone = img.cloneNode();
  const r1 = img.getBoundingClientRect();
  const r2 = cart.getBoundingClientRect();

  clone.classList.add("fly-img");
  clone.style.position = "fixed";
  clone.style.top = r1.top+"px";
  clone.style.left = r1.left+"px";
  clone.style.width = "100px";

  document.body.appendChild(clone);

  setTimeout(()=>{
    clone.style.top = r2.top+"px";
    clone.style.left = r2.left+"px";
    clone.style.width = "20px";
  },50);

  setTimeout(()=>clone.remove(),700);
}


// ===================== USUARIO =====================
function obtenerUsuario() {
  return localStorage.getItem("usuarioActivo");
}

function cerrarSesion() {
  localStorage.removeItem("usuarioActivo");
  location.reload();
}

window.onload = function () {
  renderProductos();
  renderCarrito();
  actualizarContador();
  cargarUsuario();
};

function toggleMenu() {
  let menu = document.getElementById("menuPerfil");
  if(menu){
    menu.style.display = menu.style.display === "flex" ? "none" : "flex";
  }
}


// ===================== INIT =====================
window.onload = function () {
  renderProductos();
  renderCarrito();
  actualizarContador();
  cargarUsuario();
};

function mostrarPago(){

  let metodo = document.getElementById("pago").value;

  let tarjeta = document.getElementById("pago-tarjeta");
  let transferencia = document.getElementById("pago-transferencia");
  let oxxo = document.getElementById("pago-oxxo");

  if(!tarjeta || !transferencia || !oxxo) return;

  tarjeta.style.display = "none";
  transferencia.style.display = "none";
  oxxo.style.display = "none";

  if(metodo === "tarjeta"){
    tarjeta.style.display = "block";
  }

  if(metodo === "transferencia"){
    transferencia.style.display = "block";

    document.getElementById("clabe").textContent =
      Math.floor(100000000000000000 + Math.random()*900000000000000000);

    document.getElementById("ref").textContent =
      "REF-" + Math.floor(Math.random()*999999);
  }

  if(metodo === "oxxo"){
    oxxo.style.display = "block";

    document.getElementById("oxxo-ref").textContent =
      "OXXO-" + Math.floor(Math.random()*999999999);
  }
}

function finalizarCompra(){

  carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  if(carrito.length === 0){
    alert("Tu carrito está vacío");
    return;
  }

  localStorage.setItem("ultimoPedido", JSON.stringify(carrito));

  carrito = [];
  localStorage.setItem("carrito", JSON.stringify([]));

  window.location.href = "confirmacion.html";
}

function cargarCheckout(){

  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  const cont = document.getElementById("checkout-items");
  const subtotalEl = document.getElementById("checkout-subtotal");
  const totalEl = document.getElementById("checkout-total");

  if(!cont) return;

  cont.innerHTML = "";

  let total = 0;

  carrito.forEach(p => {

    let sub = p.precio * p.cantidad;
    total += sub;

    cont.innerHTML += `
      <div class="checkout-item">
        <span>${p.nombre}</span>
        <span>x${p.cantidad}</span>
        <span>$${sub}</span>
      </div>
    `;
  });

  if(subtotalEl) subtotalEl.textContent = total;
  if(totalEl) totalEl.textContent = total;
}

window.addEventListener("load", cargarCheckout);

document.addEventListener("DOMContentLoaded", () => {

  const pedido = JSON.parse(localStorage.getItem("ultimoPedido")) || [];

  const cont = document.getElementById("t-items");
  const totalEl = document.getElementById("t-total");

  let total = 0;

  if(!cont || !totalEl) return;

  cont.innerHTML = "";

  pedido.forEach(p => {

    const sub = p.precio * p.cantidad;
    total += sub;

    cont.innerHTML += `
      <li>${p.nombre} x${p.cantidad} - $${sub}</li>
    `;
  });

  totalEl.textContent = total;

});
