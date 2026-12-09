# Casa Nativa

Una tienda de objetos cotidianos para el hogar, con una selección de cerámica, textiles, iluminación y decoración.

![Vista previa de la portada de Casa Nativa](img/vista-sitio.svg)

## Cómo recorrer el sitio

Abrí el proyecto con un servidor local estático y entrá en `index.html`. El menú permite visitar la tienda, conocer el proyecto, enviar una consulta de muestra y revisar la bolsa.

## Qué se puede hacer

- Buscar productos por nombre o descripción, filtrar por categoría y ordenar por precio o nombre.
- Agregar productos, cambiar cantidades y quitarlos de la bolsa.
- Simular un pedido: se guarda un resumen local de muestra y no se realiza ningún pago.
- Completar el formulario de contacto. La consulta se guarda en este navegador; no se envía por correo.
- Usar el menú con mouse o teclado. En móvil, se abre con el botón de menú y se cierra con `Escape`.

## Organización

- `index.html`: portada.
- `pages/`: tienda, nosotros, contacto y bolsa.
- `estilos/styles.css`: estilos y adaptaciones para pantallas chicas.
- `script/productos.js`: catálogo local en un arreglo de objetos.
- `script/app.js`, `script/carrito.js`, `script/contacto.js`: renderizado e interacciones.
- `img/`: ilustraciones vectoriales propias.

La bolsa, el contador, la última consulta y el último pedido de muestra se guardan en `localStorage` y quedan disponibles al volver a cargar el sitio en el mismo navegador.
