
let productos = []
let total = 0
let contadorId = 1
let modificado = false
const contenedor = document.getElementById("productos")

function totalProductos() {
    fetch(`./productos.json`)
        .then(respuesta => respuesta.json())
        .then(data => {
            /* const prods= data.results */
            if (modificado === false) productos = data.productos
            if (productos.length > 0) {
                contenedor.innerHTML = ""
                const separador = document.createElement("hr")
                contenedor.appendChild(separador)
                const titulo = document.createElement("h2")
                titulo.textContent = "Listado de Productos"
                contenedor.appendChild(titulo)
                for (let i = 0; i < productos.length; i++) {
                    const producto = document.createElement("p")
                    producto.innerHTML = `<strong>ID:</strong> ${productos[i].id} - <strong>Nombre:</strong> ${productos[i].nombre} - <strong>Precio:</strong> ${productos[i].precio} $\n`
                    contenedor.appendChild(producto) //agrego con appendchild al DOM
                }
            }
        })

}//FUNCIONA

function agregarProducto() {
    let nombre = document.getElementById("nb").value.trim()
    let precio = document.getElementById("pc").value.trim()

    if (nombre.trim() === "" || precio.trim() === "") {
        alert("Datos incompletos")
        return
    }
    contadorId = productos.length + 1
    const producto = {
        id: contadorId++,
        nombre: nombre,
        clase: "none",
        imagen: "none",
        categoria_relacionada: "none",
        precio: precio,
        stock: 120
    }
    modificado = true
    productos.push(producto)

    //SWEETALERT2
    let timerInterval;
    Swal.fire({
        title: "Producto Agregado con Exito",
        timer: 1500,
        icon: "success",
        willClose: () => {
            clearInterval(timerInterval);
        }
    }).then((result) => {
        if (result.dismiss === Swal.DismissReason.timer) {
            console.log("I was closed by the timer");
        }
    });
    //-----------------------

    totalProductos()
}//FUNCIONA


function filtrarProducto() {
    const resultado = Number(document.getElementById("valorIdFiltrar").value.trim())


    for (let i = 0; i < productos.length; i++) {
        console.log("perro");
        if (resultado === null || resultado === "") {
            alert("Datos incompletos")
            return
        }


        if (resultado === productos[i].id) {
            console.log("hola");

            contenedor.innerHTML = ""
            const producto = document.createElement("p")
            producto.innerHTML = `<strong>ID:</strong> ${productos[i].id} - <strong>Nombre:</strong> ${productos[i].nombre} - <strong>Precio:</strong> ${productos[i].precio} $\n`
            contenedor.appendChild(producto) //agrego con appendchild al DOM
        }


    }
}//FUNCIONA

function eliminarProducto() {
    const resultado = Number(document.getElementById("valorIdEliminar").value.trim())

    for (let i = 0; i < productos.length; i++) {


        if (resultado === null || resultado === "") {
            alert("Datos incompletos")
            return
        }

        if (resultado === productos[i].id) {
            contenedor.innerHTML = ""
            productos.splice(i, 1)

            //SWEETALERT2
            let timerInterval;
            Swal.fire({
                title: "Producto Eliminado con Exito",
                timer: 1500,
                icon: "success",
                willClose: () => {
                    clearInterval(timerInterval);
                }
            }).then((result) => {
                if (result.dismiss === Swal.DismissReason.timer) {
                    console.log("I was closed by the timer");
                }
            });
            //-----------------------

            break
        }
    }
    totalProductos(productos)
}//FUNCIONA


document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("agp").style.display = "none"
    document.getElementById("filtrarP").style.display = "none"
    document.getElementById("eliminarP").style.display = "none"
    totalProductos()

    //VER LOS PRODUCTOS
    document.getElementById("verProductos").addEventListener("click", () => {
        document.getElementById("agp").style.display = "none"
        totalProductos(productos)
    })

    //AGREGAR PRODUCTOS
    document.getElementById("agregarProd").addEventListener("click", () => {
        document.getElementById("agp").style.display = "block"
        document.getElementById("filtrarP").style.display = "none"
        document.getElementById("eliminarP").style.display = "none"
    })
    document.getElementById("agpb").addEventListener("click", agregarProducto)

    //FILTRAR PRODUCTOS 
    document.getElementById("filtrarProd").addEventListener("click", () => {
        document.getElementById("filtrarP").style.display = "block"
        document.getElementById("agp").style.display = "none"
        document.getElementById("eliminarP").style.display = "none"
    })
    document.getElementById("buscarF").addEventListener("click", filtrarProducto)


    //ELIMINAR PRODUCTOS
    document.getElementById("eliminarProd").addEventListener("click", () => {
        document.getElementById("agp").style.display = "none"
        document.getElementById("filtrarP").style.display = "none"
        document.getElementById("eliminarP").style.display = "block"
    })
    document.getElementById("buscarE").addEventListener("click", eliminarProducto)
})