function obtenerClaveFavoritos() {
  let user = localStorage.getItem("usuarioActivo");
  return user ? "favoritos_" + user : null;
}

function cargarFavoritos() {
  const cont = document.getElementById("lista-favoritos");
  const clave = obtenerClaveFavoritos();

  if (!clave) {
    cont.innerHTML = `<p class="mensaje">Inicia sesión para ver tus favoritos</p>`;
    return;
  }

  const favoritos = JSON.parse(localStorage.getItem(clave)) || [];

  if (favoritos.length === 0) {
    cont.innerHTML = `<p class="mensaje">No tienes favoritos aún ❤️</p>`;
    return;
  }

  cont.innerHTML = "";

favoritos.forEach((p, i) => {
  cont.innerHTML += `
    <div class="card fav-card">
      
      <div class="img-container">
        <img src="${p.img}">
        
        <span class="favorito activo" onclick="eliminarFavorito(${i})">
          ❤️
        </span>
      </div>

      <div class="info">
        <h3>${p.nombre}</h3>
        <p>$${p.precio}</p>
      </div>

      <div class="acciones">
        <button class="btn-carrito" onclick="moverAlCarrito(${i})">
          🛒 Mover al carrito
        </button>

        <button class="btn-eliminar" onclick="eliminarFavorito(${i})">
          Quitar
        </button>
      </div>

    </div>
  `;
});
}

function eliminarFavorito(index) {
  const clave = obtenerClaveFavoritos();
  let favoritos = JSON.parse(localStorage.getItem(clave)) || [];

  favoritos.splice(index, 1);

  localStorage.setItem(clave, JSON.stringify(favoritos));

  cargarFavoritos();
}

function moverAlCarrito(index) {
  const clave = obtenerClaveFavoritos();
  let favoritos = JSON.parse(localStorage.getItem(clave)) || [];

  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  const producto = favoritos[index];

  // Ver si ya existe en carrito
  let existente = carrito.find(p => p.id === producto.id);

  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({...producto, cantidad: 1});
  }

  // Guardar carrito
  localStorage.setItem("carrito", JSON.stringify(carrito));

  // Eliminar de favoritos
  favoritos.splice(index, 1);
  localStorage.setItem(clave, JSON.stringify(favoritos));

  // Recargar vista
  cargarFavoritos();

  alert("Producto movido al carrito 🛒");
}

window.onload = cargarFavoritos;