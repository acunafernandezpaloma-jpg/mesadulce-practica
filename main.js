
class Producto {
    constructor(id, nombre, precio, stock) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
    }

    vender(cantidad) {
        if (cantidad <= this.stock) {
            this.stock -= cantidad;
            return true;
        } else {
            return false;
        }
    }
}


const vainichips = new Producto(1, "Vainichips", 4500, 6);
const chocochips = new Producto(2, "Chocochips", 5000, 15);
const redVelvet = new Producto(3, "Red Velvet", 4500, 4);
const oreo = new Producto(4, "Oreo", 4200, 10);
const limon = new Producto(5, "Limon", 4200, 2);
const nutella = new Producto(6, "Nutella", 6000, 10);
const chipa = new Producto(7, "Chipa", 500, 40);
const frutilla = new Producto(8, "Frutilla", 3000, 5);
const balcarce = new Producto(9, "Balcarce", 5000, 7);


const productosEnStock = [vainichips,chocochips,redVelvet,oreo,limon,nutella,chipa,frutilla,balcarce];


function calcularTotal(precio, cantidad) {
    let total = precio * cantidad;
    return total;
}


function pedirDato(mensaje) {
    let dato = parseInt(prompt(mensaje));
    return dato;
}


const mostrarTotal = (total) => {
    alert("El total de tu compra es: $" + total);
    console.log("Total de la compra: $" + total);
};


const hayStock = (cantidad, stock) => cantidad <= stock;

const valorStock = productosEnStock.reduce((total, producto) => {
    return total + (producto.precio * producto.stock);
}, 0);

console.log("Valor total del stock: $" + valorStock);

function listarStock(lista) {
    console.log(" Stock actual ");
    for (const producto of lista) {
        console.log(producto.nombre + ": " + producto.stock + " unidades");
    }
    console.log("Total: " + lista.length + " productos");
}

listarStock(productosEnStock);

let opcion;
let continuar = true;


while (continuar) {

    const productosDisponibles = productosEnStock.filter(producto => producto.stock > 0);

    if (productosDisponibles.length === 0) {
        alert("No quedan productos disponibles.");
        break;
    }

    const opcionesMenu = productosDisponibles.map((producto, index) => {
        return (index + 1) + ". " + producto.nombre + " - $" + producto.precio;
    });

    let menu = "Elegí un producto:\n" + opcionesMenu.join("\n");

    opcion = pedirDato(menu);

    if (isNaN(opcion) || opcion < 1 || opcion > productosDisponibles.length) {
        alert("Opción no válida.");
        continue;
    }

    const productoElegido = productosDisponibles.find((producto, index) => {
        return index + 1 === opcion;
    });

    alert("El precio es $" + productoElegido.precio);

    const cantidad = pedirDato("¿Cuántas unidades deseas comprar?");

    if (cantidad <= 0 || isNaN(cantidad)) {
        alert("Ingresá una cantidad válida.");
        continue;
    }

    if (!hayStock(cantidad, productoElegido.stock)) {
        alert("¡Lo sentimos! No tenemos suficiente stock. Disponemos de " + productoElegido.stock + " unidades.");
        continue;
    }

    const total = calcularTotal(productoElegido.precio, cantidad);
    mostrarTotal(total);

    let pago = confirm("¿Deseás continuar con el pago?");

    if (pago) {
        productoElegido.vender(cantidad);
        console.log("Stock restante de " + productoElegido.nombre + ": " + productoElegido.stock);
        alert("¡Gracias por tu compra! Te esperamos en Mesa Dulce.");
        continuar = false;
    } else {
        alert("Podés volver a elegir cuando quieras.");
    }
}



    const total = calcularTotal(productoElegido.precio, cantidad);
    mostrarTotal(total);

    let pago = confirm("¿Deseás continuar con el pago?");

    if (pago) {
        productoElegido.vender(cantidad);
        console.log("Stock restante de " + productoElegido.nombre + ": " + productoElegido.stock);
        alert("¡Gracias por tu compra! Te esperamos en Mesa Dulce.");
        continuar = false;
    } else {
        alert("Podés volver a elegir cuando quieras.");
    }


listarStock(productosEnStock);


