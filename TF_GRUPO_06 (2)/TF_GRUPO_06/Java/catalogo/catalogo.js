const productos = [
    {
        id: 1,
        nombre: "Agua Mineral Sin Gas 1L",
        imagen: "imagen/agua.png",
        precioActual: "S/2.79",
        precioAnterior: "S/3.50",
        descripcion: "Agua mineral natural sin gas, en botella de 1 litro. Ideal para mantenerte hidratado durante el día.",
        categoria: "bebidas",
        badge: "Nuevo"
    },
    {
        id: 2,
        nombre: "Aceite Vegetal 900ml",
        imagen: "imagen/aceite.png",
        precioActual: "S/8.99",
        precioAnterior: "S/11.20",
        descripcion: "Aceite vegetal de alta calidad para cocinar. Envase de 900ml. Perfecto para freír y aderezar.",
        categoria: "abarrotes",
        badge: "-20%"
    },
    {
        id: 3,
        nombre: "Huevos Blancos (18 unid.)",
        imagen: "imagen/H.jpg",
        precioActual: "S/12.50",
        precioAnterior: null,
        descripcion: "Huevos blancos frescos, paquete de 18 unidades. Fuente de proteínas de alta calidad.",
        categoria: "abarrotes",
        badge: null
    },
    {
        id: 4,
        nombre: "Leche Entera (Pack x4)",
        imagen: "imagen/milk.png",
        precioActual: "S/10.20",
        precioAnterior: "S/12.00",
        descripcion: "Leche entera en pack de 4 unidades de 1 litro cada una. Rica en calcio y vitaminas.",
        categoria: "lacteos",
        badge: "-15%"
    },
    {
        id: 5,
        nombre: "Arroz Extra 5kg",
        imagen: "imagen/arroz.jpg",
        precioActual: "S/18.90",
        precioAnterior: null,
        descripcion: "Arroz extra blanco, bolsa de 5kg. Grano largo y de excelente calidad para tus comidas.",
        categoria: "abarrotes",
        badge: null
    },
    {
        id: 6,
        nombre: "Atún en Lata 170g",
        imagen: "imagen/atun.jpg",
        precioActual: "S/4.50",
        precioAnterior: null,
        descripcion: "Atún en lata al natural, 170g. Alto en proteínas y omega-3. Listo para consumir.",
        categoria: "abarrotes",
        badge: "Popular"
    },
    {
        id: 7,
        nombre: "Galletas de Soda",
        imagen: "imagen/galletasoda.jpg",
        precioActual: "S/3.20",
        precioAnterior: "S/4.50",
        descripcion: "Galletas de soda clásicas, paquete familiar. Ideales para acompañar tus bebidas.",
        categoria: "abarrotes",
        badge: "-30%"
    },
    {
        id: 8,
        nombre: "Jabón Líquido 1L",
        imagen: "imagen/jabon.jpg",
        precioActual: "S/12.80",
        precioAnterior: null,
        descripcion: "Jabón líquido para manos, aroma fresco. Botella de 1 litro con dispensador.",
        categoria: "limpieza",
        badge: null
    }
];

const modal = document.getElementById("productoModal");
const modalImagen = document.getElementById("modal-imagen");
const modalNombre = document.getElementById("modal-nombre");
const modalPrecioActual = document.getElementById("modal-precio-actual");
const modalPrecioAnterior = document.getElementById("modal-precio-anterior");
const modalBadge = document.getElementById("modal-badge");
const modalDescripcion = document.getElementById("modal-descripcion");
const btnCerrarModal = document.querySelector(".cerrar-modal");
const btnCerrarDetalle = document.querySelector(".btn-cerrar-detalle");
const btnAgregarCarrito = document.querySelector(".btn-agregar-carrito");


function mostrarDetalleProducto(id) {
   
    const producto = productos.find(p => p.id === id);
    
    if (producto) {
      
        modalImagen.src = producto.imagen;
        modalImagen.alt = producto.nombre;
        modalNombre.textContent = producto.nombre;
        modalPrecioActual.textContent = producto.precioActual;
        
        if (producto.precioAnterior) {
            modalPrecioAnterior.textContent = producto.precioAnterior;
            modalPrecioAnterior.style.display = "inline";
        } else {
            modalPrecioAnterior.style.display = "none";
        }
        
        if (producto.badge) {
            modalBadge.textContent = producto.badge;
            modalBadge.style.display = "inline-block";
            
            
            if (producto.badge.includes("%")) {
                modalBadge.className = "modal-badge oferta";
                modalBadge.style.backgroundColor = "#e74c3c";
            } else if (producto.badge === "Nuevo") {
                modalBadge.className = "modal-badge nuevo";
                modalBadge.style.backgroundColor = "#3498db";
            } else if (producto.badge === "Popular") {
                modalBadge.className = "modal-badge popular";
                modalBadge.style.backgroundColor = "#2ecc71";
            }
        } else {
            modalBadge.style.display = "none";
        }
        
        modalDescripcion.textContent = producto.descripcion;
        
        modal.style.display = "block";
        document.body.style.overflow = "hidden"; 
    }
}


function cerrarModal() {
    modal.style.display = "none";
    document.body.style.overflow = "auto"; 
}

document.querySelectorAll(".btn-ver-detalle").forEach(btn => {
    btn.addEventListener("click", function() {
        const idProducto = parseInt(this.getAttribute("data-id"));
        mostrarDetalleProducto(idProducto);
    });
});


btnCerrarModal.addEventListener("click", cerrarModal);
btnCerrarDetalle.addEventListener("click", cerrarModal);


window.addEventListener("click", function(event) {
    if (event.target === modal) {
        cerrarModal();
    }
});


btnAgregarCarrito.addEventListener("click", function() {
    alert("Producto agregado al carrito");
    cerrarModal();
});


document.querySelector(".btn-filtrar").addEventListener("click", function() {
    const categoriaSeleccionada = document.getElementById("categoria").value;
    const ordenSeleccionado = document.getElementById("orden").value;
    

    let productosFiltrados = productos;
    if (categoriaSeleccionada !== "todas") {
        productosFiltrados = productos.filter(p => p.categoria === categoriaSeleccionada);
    }
    

    switch (ordenSeleccionado) {
        case "precio-asc":
            productosFiltrados.sort((a, b) => parseFloat(a.precioActual.replace('S/', '')) - parseFloat(b.precioActual.replace('S/', '')));
            break;
        case "precio-desc":
            productosFiltrados.sort((a, b) => parseFloat(b.precioActual.replace('S/', '')) - parseFloat(a.precioActual.replace('S/', '')));
            break;
        case "nombre-asc":
            productosFiltrados.sort((a, b) => a.nombre.localeCompare(b.nombre));
            break;
        default:
           
            break;
    }
    

    alert(`Filtros aplicados:\nCategoría: ${categoriaSeleccionada}\nOrden: ${ordenSeleccionado}\n\nEn una implementación real, esto actualizaría la lista de productos.`);
});


document.querySelectorAll(".btn-paginacion").forEach(btn => {
    btn.addEventListener("click", function() {
        if (!this.classList.contains("activo")) {
            document.querySelector(".btn-paginacion.activo").classList.remove("activo");
            this.classList.add("activo");
          
        }
    });
});