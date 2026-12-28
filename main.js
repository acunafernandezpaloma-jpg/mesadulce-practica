class Producto {
    constructor(id, nombre, precio, stock) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
    }

    vender(cantidad) {
        if (cantidad <= this.stock) {
            this.stock = this.stock - cantidad;
            return true;
        }

        return false;
    }
}

const productosEnStock = [
    new Producto(1, "Vainichips", 4500, 6),
    new Producto(2, "Chocochips", 5000, 15),
    new Producto(3, "Red Velvet", 4500, 4),
    new Producto(4, "Oreo", 4200, 10),
    new Producto(5, "Limón", 4200, 2),
    new Producto(6, "Nutella", 6000, 10),
    new Producto(7, "Chipa", 500, 40),
    new Producto(8, "Frutilla", 3000, 5),
    new Producto(9, "Balcarce", 5000, 7)
];

const contenedorProductos = document.querySelector("#contenedor-productos");

function mostrarProductos() {
    contenedorProductos.innerHTML = "";

    productosEnStock.forEach(function (producto) {
        contenedorProductos.innerHTML += `
            <article class="tarjetas" data-product-id="${producto.id}">
                <h3>${producto.nombre}</h3>
                <p class="precio-producto">Precio: $${producto.precio}</p>
                <p class="stock-producto">Stock disponible: ${producto.stock}</p>
                <label for="cantidad-${producto.id}">Unidades</label>
                <input
                    id="cantidad-${producto.id}"
                    type="number"
                    min="1"
                    value="1"
                    class="cantidad-producto"
                    ${producto.stock === 0 ? "disabled" : ""}
                >
                <button
                    type="button"
                    class="boton-comprar"
                    data-id="${producto.id}"
                    ${producto.stock === 0 ? "disabled" : ""}
                >
                    ${producto.stock === 0 ? "Sin stock" : "Comprar"}
                </button>
                <p class="mensaje-producto" role="status" aria-live="polite"></p>
            </article>
        `;
    });

    agregarEventosBotones();
}

function mostrarMensaje(tarjeta, texto, tipo) {
    const mensaje = tarjeta.querySelector(".mensaje-producto");
    mensaje.textContent = texto;
    mensaje.className = "mensaje-producto " + tipo;
}

function agregarEventosBotones() {
    const botonesComprar = document.querySelectorAll(".boton-comprar");

    botonesComprar.forEach(function (boton) {
        boton.addEventListener("click", function () {
            const idProducto = Number(boton.dataset.id);
            const tarjeta = boton.closest(".tarjetas");
            const cantidad = Number(tarjeta.querySelector(".cantidad-producto").value);
            let productoElegido;

            productosEnStock.forEach(function (producto) {
                if (producto.id === idProducto) {
                    productoElegido = producto;
                }
            });

            if (cantidad < 1 || cantidad % 1 !== 0) {
                mostrarMensaje(tarjeta, "Ingresá una cantidad  mayor que cero.", "mensaje-error");
                return;
            }

            if (productoElegido.vender(cantidad)) {
                console.log("Compra realizada:", productoElegido.nombre);
                console.log("Cantidad:", cantidad);
                console.log("Stock restante:", productoElegido.stock);
                mostrarProductos();
                const tarjetaActualizada = contenedorProductos.querySelector(
                    '[data-product-id="' + idProducto + '"]'
                );
                mostrarMensaje(
                    tarjetaActualizada,
                    "¡Compra realizada! Compraste " + cantidad + " " + productoElegido.nombre + ".",
                    "mensaje-exito"
                );
            } else {
                mostrarMensaje(
                    tarjeta,
                    "No hay suficiente stock. Disponemos de " + productoElegido.stock + " unidades.",
                    "mensaje-error"
                );
            }
        });
    });
}

mostrarProductos();
