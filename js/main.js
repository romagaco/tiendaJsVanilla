const contenedorTarjetas = document.getElementById("productos-container")


function crearTarjetasProductosInicio(productos){
    productos.forEach(producto => {
        const nuevoProducto = document.createElement("div");
        nuevoProducto.classList = "tarjeta-producto";
        nuevoProducto.innerHTML = `
        <img src="./img/products/${producto.id}.jpg">
        <h3>${producto.nombre}</h3>
        <p>Q${producto.precio}</p>
        <button>Agregar al carrito</button>
        `


        contenedorTarjetas.appendChild(nuevoProducto);
        nuevoProducto.getElementsByTagName("button")[0].addEventListener("click",
            () => agregarAlCarro(producto)
        )
    });
}

crearTarjetasProductosInicio(products);
