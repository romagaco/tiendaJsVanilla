
const cuentaCarritoElement = document.getElementById("cuenta-carrito");

function nuevoProductoMemoria(producto){
    const nuevoProducto = { ...producto }; 
    nuevoProducto.cantidad = 1;
    return nuevoProducto;
}

function actualizarNumeroCarrito(){
    const memoria = JSON.parse(localStorage.getItem("productos")) || [];
    const cuenta = memoria.length === 0 
        ? 0 
        : memoria.reduce((acum, current) => acum + current.cantidad, 0);
        
    if (cuentaCarritoElement) {
        cuentaCarritoElement.innerText = cuenta;
    }
}

function agregarAlCarro(producto){
    let memoria = JSON.parse(localStorage.getItem("productos")) || [];
    let cuenta = 0;
    const indiceProducto = memoria.findIndex(prod => prod.id === producto.id);
    
    if(indiceProducto === -1){
        // Si el producto no está, lo agregamos con cantidad = 1
        memoria.push(nuevoProductoMemoria(producto));
        cuenta = 1;
    } else {
        // Si el producto ya está, aumentamos su cantidad
        memoria[indiceProducto].cantidad++;
        // 💡 CORRECCIÓN: Usar 'memoria' en lugar de 'nuevaMemoria'
        cuenta = memoria[indiceProducto].cantidad; 
    }
    
    // 💡 IMPORTANTE: Guardar el carrito actualizado después de los cambios.
    localStorage.setItem("productos", JSON.stringify(memoria)); 
    
    actualizarNumeroCarrito();
    return cuenta; // Devuelve la nueva cantidad para actualizar el DOM
}

function restarAlCarro(producto) {
    const memoria = JSON.parse(localStorage.getItem("productos")) || [];
    const indiceProducto = memoria.findIndex(prod => prod.id === producto.id);
    if(memoria[indiceProducto].cantidad === 1){
        memoria.splice(indiceProducto,1);
    } else {
        memoria[indiceProducto].cantidad--;
    }
    localStorage.setItem("productos", JSON.stringify(memoria));
    actualizarNumeroCarrito();
}

actualizarNumeroCarrito();