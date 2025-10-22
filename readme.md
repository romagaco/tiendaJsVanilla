# 🛒 Tienda E-commerce (Vanilla JavaScript)

Este proyecto es una aplicación de E-commerce front-end construida puramente con **HTML5, CSS3 y JavaScript puro (Vanilla JS)**. La aplicación simula la experiencia de compra de una tienda online, permitiendo a los usuarios ver un catálogo de productos, agregarlos a un carrito y gestionar su compra, utilizando `localStorage` para la persistencia de datos.



## ✨ Características Principales

* **Catálogo de Productos:** Renderiza dinámicamente las tarjetas de productos desde un objeto JavaScript (`products.js`).
* **Carrito de Compras Funcional:**
    * **Agregar al Carrito:** Añade productos al carrito desde la página principal.
    * **Gestión de Cantidad:** Permite sumar o restar unidades de un producto directamente en la página del carrito.
    * **Eliminación Automática:** Los productos se eliminan del carrito si su cantidad llega a cero.
* **Persistencia de Datos:** Utiliza el **`localStorage`** del navegador para guardar el estado del carrito. Los artículos permanecen en el carrito incluso si el usuario cierra o recarga la página.
* **Cálculo de Totales:** Actualiza en tiempo real el **número total de unidades** y el **precio total** de la compra.
* **UI Reactiva (simulada):** La interfaz se actualiza dinámicamente (contador del header, totales, mensajes de "carrito vacío") cada vez que se modifica el carrito.

## 🛠️ Tecnologías Utilizadas

* **HTML5:** Estructura semántica para las páginas de inicio (`index.html`) y carrito (`cart.html`).
* **CSS3:** Estilos modernos con Flexbox para el layout, tarjetas de producto, header y footer.
* **JavaScript (Vanilla JS):** Toda la lógica de la aplicación, incluyendo:
    * Manipulación del DOM (creación de tarjetas, actualización de texto).
    * Manejo de Eventos (`click` para botones).
    * Gestión de `localStorage` (para guardar y leer el carrito).
    * Lógica de negocio (cálculo de totales, `findIndex` para actualizar).

## ⚙️ Lógica Central: `localStorage`

La persistencia de los datos se maneja guardando un array de objetos en `localStorage` bajo la clave `"productos"`.

### 1. `cartService.js` (Página Principal)

* **`crearTarjetasProductosInicio(products)`:** Renderiza el catálogo completo.
* **`agregarAlCarro(producto)`:**
    1.  Obtiene el carrito actual desde `localStorage` (o un `[]` si está vacío).
    2.  Verifica (`findIndex`) si el producto ya existe en el carrito.
    3.  Si no existe, lo añade con `cantidad: 1`.
    4.  Si existe, incrementa `producto.cantidad`.
    5.  Vuelve a guardar el array actualizado en `localStorage`.
    6.  Llama a `actualizarNumeroCarrito()` para actualizar el contador del header.

### 2. `cartServiceCart.js` (Página del Carrito)

* **`crearTarjetasProductosInicio()`:**
    1.  Obtiene el carrito desde `localStorage`.
    2.  Renderiza las tarjetas de los productos *solo* si están en el carrito.
    3.  Asigna los eventos a los botones `+` y `-` de cada tarjeta.
* **`restarAlCarro(producto)`:**
    1.  Busca el producto en `localStorage`.
    2.  Si la cantidad es `> 1`, la decrementa.
    3.  Si la cantidad es `1`, elimina el producto del array (`splice`).
    4.  Guarda el array actualizado y vuelve a renderizar todo.
* **`actualizarTotales()`:**
    1.  Lee el carrito de `localStorage`.
    2.  Usa `reduce` (o `forEach`) para sumar `unidades` y `precio * cantidad`.
    3.  Actualiza el DOM (`#unidades`, `#precio`).
* **`revisarMensajeVacio()`:**
    1.  Verifica si el array de `localStorage` está vacío.
    2.  Alterna (`toggle`) la clase `.escondido` en los elementos `#carrito-vacio` y `#totales` para mostrar solo el mensaje relevante.