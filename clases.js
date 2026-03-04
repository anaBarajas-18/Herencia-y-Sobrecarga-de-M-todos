// Clase padre Producto
class Producto {
    constructor(nombre, precio) {
        this.nombre = nombre;
        this.precio = precio;
    }

    mostrarDetalle() {
        return `Producto: ${this.nombre}\nPrecio: $${this.precio.toFixed(2)}`;
    }
}

// Clase hija ProductoElectronico que hereda de Producto
class ProductoElectronico extends Producto {
    constructor(nombre, precio, garantia) {
        // Llamar al constructor de la clase padre usando super()
        super(nombre, precio);
        // Nuevo atributo especifico de la clase hija
        this.garantia = garantia; // garantía en meses
    }

    // Sobrescritura del método mostrarDetalle (override)
    mostrarDetalle() {
        // metodo de la clase padre y agregamos información adicional
        const detalleBase = super.mostrarDetalle();
        return `${detalleBase}\nGarantía: ${this.garantia} meses`;
    }
}

// Función para crear y mostrar el producto
function crearYMostrarProducto() {
    // Crear una instancia de ProductoElectronico
    const laptop = new ProductoElectronico("Laptop Gaming", 1299.99, 24);
    
    // Obtener el contenedor de la tarjeta
    const productoCard = document.getElementById('productoCard');
    
    // Mostrar los detalles usando el método sobrescrito
    const detalles = laptop.mostrarDetalle();
    
    // Formatear los detalles para mostrarlos en HTML
    const detallesHTML = detalles.split('\n').map(linea => {
        if (linea.startsWith('Producto:')) {
            return `<p class="detalle-item"><span class="detalle-icon"></span> ${linea}</p>`;
        } else if (linea.startsWith('Precio:')) {
            return `<p class="detalle-item"><span class="detalle-icon"></span> ${linea}</p>`;
        } else if (linea.startsWith('Garantía:')) {
            return `<p class="detalle-item"><span class="detalle-icon"></span> ${linea}</p>`;
        }
        return `<p>${linea}</p>`;
    }).join('');
    
    // Actualizar el contenido de la tarjeta
    productoCard.innerHTML = `
        <h3>Detalles del Producto Electrónico</h3>
        <div class="detalles-container">
            ${detallesHTML}
        </div>
    `;
    
    // Mostrar la tarjeta (quitar la clase hidden)
    productoCard.classList.remove('hidden');
}

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    // Obtener el botón y agregar el evento click
    const boton = document.getElementById('mostrarDetalleBtn');
    boton.addEventListener('click', crearYMostrarProducto);
});

