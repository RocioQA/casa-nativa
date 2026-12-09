const zonaCarrito = document.querySelector("#contenido-carrito");

function actualizarCarrito() {
  if (!zonaCarrito) return;
  const carrito = leerCarrito();
  const filas = document.querySelector("#filas-carrito");
  if (!carrito.length) {
    filas.innerHTML = '<tr><td colspan="5" class="carrito-vacio">Todavía no hay nada por acá. <a href="tienda.html">Volver a la tienda</a></td></tr>';
  } else {
    filas.innerHTML = carrito.map(item => `<tr><td><img src="../${item.imagen}" alt=""></td><td>${item.nombre}</td><td>${precioLocal(item.precio)}</td><td><label class="solo-lectores" for="cantidad-${item.id}">Cantidad de ${item.nombre}</label><input id="cantidad-${item.id}" class="cantidad" type="number" min="1" step="1" value="${item.cantidad}" data-cantidad="${item.id}"></td><td><button class="quitar" type="button" data-quitar="${item.id}" aria-label="Quitar ${item.nombre}">×</button></td></tr>`).join("");
  }
  const total = carrito.reduce((suma, item) => suma + item.precio * item.cantidad, 0);
  document.querySelector("#total-carrito").textContent = precioLocal(total);
  actualizarContador();
}

zonaCarrito?.addEventListener("click", event => {
  const boton = event.target.closest("[data-quitar]");
  if (!boton) return;
  const carrito = leerCarrito().filter(item => item.id !== Number(boton.dataset.quitar));
  localStorage.setItem("casaNativaCarrito", JSON.stringify(carrito));
  actualizarCarrito();
});
zonaCarrito?.addEventListener("change", event => {
  if (!event.target.matches("[data-cantidad]")) return;
  const id = Number(event.target.dataset.cantidad);
  const cantidad = event.target.valueAsNumber;
  const carrito = leerCarrito();
  const producto = carrito.find(item => item.id === id);
  if (!producto) {
    actualizarCarrito();
    return;
  }
  const estado = document.querySelector("#estado-pedido");
  if (!Number.isSafeInteger(cantidad) || cantidad < 1) {
    event.target.value = producto.cantidad;
    estado.textContent = "Ingresá una cantidad entera mayor o igual a 1.";
    return;
  }
  producto.cantidad = cantidad;
  localStorage.setItem("casaNativaCarrito", JSON.stringify(carrito));
  estado.textContent = "";
  actualizarCarrito();
});
document.querySelector("#vaciar-carrito")?.addEventListener("click", () => {
  localStorage.removeItem("casaNativaCarrito");
  document.querySelector("#estado-pedido").textContent = "La bolsa quedó vacía.";
  actualizarCarrito();
});
document.querySelector("#finalizar-compra")?.addEventListener("click", () => {
  const carrito = leerCarrito();
  const estado = document.querySelector("#estado-pedido");
  if (!carrito.length) {
    estado.textContent = "Sumá algún objeto antes de simular el pedido.";
    return;
  }
  const pedido = { fecha: new Date().toISOString(), productos: carrito, total: carrito.reduce((suma, item) => suma + item.precio * item.cantidad, 0) };
  localStorage.setItem("casaNativaUltimoPedido", JSON.stringify(pedido));
  localStorage.removeItem("casaNativaCarrito");
  estado.textContent = "¡Listo! El pedido de prueba quedó guardado en este navegador. No se realizó ningún pago.";
  actualizarCarrito();
});
actualizarCarrito();
