const enSubpagina = location.pathname.includes("/pages/");
const prefijoImagen = enSubpagina ? "../" : "";
const precioLocal = valor => new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(valor);

function tarjetaProducto(producto) {
  const imagen = `<img src="${prefijoImagen + producto.imagen}" alt="" loading="lazy">`;
  const foto = enSubpagina
    ? `<div class="producto-foto">${imagen}</div>`
    : `<a class="producto-foto" href="pages/tienda.html" aria-label="Ir a la tienda">${imagen}</a>`;
  return `<article class="producto-card">${foto}<div class="producto-info"><span class="producto-categoria">${producto.categoria}</span><h3>${producto.nombre}</h3><span class="producto-precio">${precioLocal(producto.precio)}</span><button class="agregar" type="button" data-agregar="${producto.id}" aria-label="Agregar ${producto.nombre} a la bolsa">+</button></div></article>`;
}
function leerCarrito() {
  let guardado;
  try {
    guardado = JSON.parse(localStorage.getItem("casaNativaCarrito"));
  } catch {
    return [];
  }
  if (!Array.isArray(guardado)) return [];

  const carrito = new Map();
  for (const item of guardado) {
    const producto = productos.find(producto => producto.id === item?.id);
    const cantidad = item?.cantidad;
    if (producto && Number.isSafeInteger(cantidad) && cantidad > 0 && !carrito.has(producto.id)) {
      carrito.set(producto.id, { ...producto, cantidad });
    }
  }
  return [...carrito.values()];
}
function actualizarContador() {
  const cantidad = leerCarrito().reduce((suma, item) => suma + item.cantidad, 0);
  document.querySelectorAll(".contador-carrito").forEach(el => el.textContent = cantidad);
}
function mostrarAviso(texto) {
  let aviso = document.querySelector(".aviso");
  if (!aviso) {
    aviso = document.createElement("div");
    aviso.className = "aviso";
    aviso.setAttribute("role", "status");
    document.body.append(aviso);
  }
  aviso.textContent = texto;
  aviso.classList.add("visible");
  clearTimeout(window.avisoTimer);
  window.avisoTimer = setTimeout(() => aviso.classList.remove("visible"), 2200);
}
function sumarAlCarrito(id) {
  const producto = productos.find(item => item.id === Number(id));
  if (!producto) return;
  const carrito = leerCarrito();
  const existente = carrito.find(item => item.id === producto.id);
  if (existente?.cantidad === Number.MAX_SAFE_INTEGER) return;
  if (existente) existente.cantidad++;
  else carrito.push({ ...producto, cantidad: 1 });
  localStorage.setItem("casaNativaCarrito", JSON.stringify(carrito));
  actualizarContador();
  mostrarAviso(`${producto.nombre} se sumó a tu bolsa.`);
}

const destacados = document.querySelector("#productos-destacados");
if (destacados) destacados.innerHTML = productos.slice(0, 4).map(tarjetaProducto).join("");

const catalogo = document.querySelector("#catalogo-productos");
if (catalogo) {
  let categoriaActiva = "Todos";
  const campoBusqueda = document.querySelector("#buscar-productos");
  const selectorOrden = document.querySelector("#orden-productos");
  const estadoResultados = document.querySelector("#resultado-busqueda");
  const pintar = () => {
    const consulta = campoBusqueda.value.trim().toLocaleLowerCase("es");
    let lista = productos.filter(item => {
      const coincideCategoria = categoriaActiva === "Todos" || item.categoria === categoriaActiva;
      const coincideTexto = `${item.nombre} ${item.categoria} ${item.descripcion}`.toLocaleLowerCase("es").includes(consulta);
      return coincideCategoria && coincideTexto;
    });
    if (selectorOrden.value === "menor") lista.sort((a, b) => a.precio - b.precio);
    if (selectorOrden.value === "mayor") lista.sort((a, b) => b.precio - a.precio);
    if (selectorOrden.value === "nombre") lista.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
    catalogo.innerHTML = lista.length ? lista.map(tarjetaProducto).join("") : '<p class="sin-resultados">No encontramos objetos con esa búsqueda. Probá con otra palabra.</p>';
    estadoResultados.textContent = `${lista.length} ${lista.length === 1 ? "objeto" : "objetos"}`;
  };
  pintar();
  campoBusqueda.addEventListener("input", pintar);
  selectorOrden.addEventListener("change", pintar);
  document.querySelector(".filtros").addEventListener("click", event => {
    const boton = event.target.closest("[data-filtro]");
    if (!boton) return;
    categoriaActiva = boton.dataset.filtro;
    document.querySelectorAll("[data-filtro]").forEach(item => {
      const seleccionado = item === boton;
      item.classList.toggle("seleccionado", seleccionado);
      item.setAttribute("aria-pressed", String(seleccionado));
    });
    pintar();
  });
}

document.addEventListener("click", event => {
  const boton = event.target.closest("[data-agregar]");
  if (boton) sumarAlCarrito(boton.dataset.agregar);
});

const menu = document.querySelector(".menu-toggle");
const navegacion = document.querySelector(".nav-principal");
function cerrarMenu(devolverFoco = false) {
  if (!menu || !navegacion) return;
  navegacion.classList.remove("abierto");
  menu.setAttribute("aria-expanded", "false");
  menu.setAttribute("aria-label", "Abrir menú");
  if (devolverFoco) menu.focus();
}
menu?.addEventListener("click", () => {
  const abierto = navegacion.classList.toggle("abierto");
  menu.setAttribute("aria-expanded", String(abierto));
  menu.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
  if (abierto) navegacion.querySelector("a")?.focus();
});
navegacion?.querySelectorAll("a").forEach(enlace => enlace.addEventListener("click", () => cerrarMenu()));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && navegacion?.classList.contains("abierto")) cerrarMenu(true);
});
actualizarContador();
