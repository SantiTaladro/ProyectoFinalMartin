let productosDisponibles = [];

// --- 1. LÓGICA DE NEGOCIO (Clase Carrito separada del DOM) ---
class Carrito {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('carrito')) || [];
    }

    agregarProducto(productoNuevo) {
        // Corrección del profesor: manejar cantidades en vez de repetir objetos
        const index = this.items.findIndex(item => item.id === productoNuevo.id);
        
        if (index !== -1) {
            this.items[index].cantidad += 1;
        } else {
            this.items.push({ ...productoNuevo, cantidad: 1 });
        }
        this.guardarEnStorage();
    }

    vaciar() {
        this.items = [];
        this.guardarEnStorage();
    }

    calcularTotal() {
        return this.items.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
    }

    guardarEnStorage() {
        localStorage.setItem('carrito', JSON.stringify(this.items));
    }
}

const miCarrito = new Carrito();

// --- 2. LÓGICA DE INTERFAZ (DOM) ---
const renderizarProductos = (productos) => {
    const contenedor = document.getElementById('contenedor-productos');
    contenedor.innerHTML = productos.map(prod => `
        <div class="card">
            <img src="${prod.imagen}" alt="${prod.nombre}" style="width: 100%; max-width: 150px; border-radius: 4px;">
            <h3>${prod.nombre}</h3>
            <p>$${prod.precio}</p>
            <button onclick="manejarAgregado(${prod.id})">Agregar al carrito</button>
        </div>
    `).join('');
};

const renderizarCarrito = () => {
    const contenedor = document.getElementById('contenedor-carrito');
    
    if (miCarrito.items.length === 0) {
        contenedor.innerHTML = '<p>El carrito está vacío.</p>';
    } else {
        contenedor.innerHTML = miCarrito.items.map(item => `
            <div class="item-carrito">
                <p><strong>${item.nombre}</strong></p>
                <p>
                    Cantidad: 
                    <button class="btn-cantidad" onclick="manejarResta(${item.id})">-</button> 
                    ${item.cantidad} 
                    <button class="btn-cantidad" onclick="manejarSuma(${item.id})">+</button>
                </p>
                <p>Subtotal: $${item.precio * item.cantidad}</p>
            </div>
        `).join('');
    }
    
    document.getElementById('total-carrito').innerText = `Total: $${miCarrito.calcularTotal()}`;
};

// --- 3. EVENTOS Y CONTROLADORES ---
const manejarAgregado = (id) => {
    const producto = productosDisponibles.find(p => p.id === id);
    if (producto) {
        miCarrito.agregarProducto(producto);
        renderizarCarrito();
        
        // Librería Toastify en reemplazo de alert()
        Toastify({
            text: "¡Producto agregado al carrito!",
            duration: 2000,
            gravity: "bottom",
            position: "right",
            style: { background: "#007bff" }
        }).showToast();
    }
};

const finalizarCompra = () => {
    if (miCarrito.items.length === 0) {
        // Librería SweetAlert en reemplazo de alert()
        Swal.fire({
            icon: 'warning',
            title: 'Carrito vacío',
            text: 'Agregá algún producto antes de finalizar la compra.',
            confirmButtonColor: '#3085d6'
        });
        return;
    }

    // Librería SweetAlert en reemplazo de confirm()
    Swal.fire({
        title: '¿Confirmar compra?',
        text: `El total a abonar es de $${miCarrito.calcularTotal()}`,
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#28a745',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Sí, comprar',
        cancelButtonText: 'Cancelar'
    }).then((result) => {
        if (result.isConfirmed) {
            miCarrito.vaciar();
            renderizarCarrito();
            Swal.fire(
                '¡Compra exitosa!',
                'Gracias por confiar en nosotros.',
                'success'
            );
        }
    });
};

document.getElementById('btn-comprar').addEventListener('click', finalizarCompra);

// --- 4. ASINCRONISMO (Fetch) ---
const cargarProductos = async () => {
    try {
        const respuesta = await fetch('./productos.json');
        productosDisponibles = await respuesta.json();
        renderizarProductos(productosDisponibles);
    } catch (error) {
        // Manejo de error con SweetAlert
        Swal.fire({
            icon: 'error',
            title: 'Error de conexión',
            text: 'No se pudieron cargar los productos.'
        });
    }
};

// Controles de suma y resta en el carrito
const manejarSuma = (id) => {
    const producto = productosDisponibles.find(p => p.id === id);
    if (producto) {
        miCarrito.agregarProducto(producto);
        renderizarCarrito();
    }
};

const manejarResta = (id) => {
    miCarrito.restarProducto(id);
    renderizarCarrito();
};

// Funcionalidad del Buscador
document.getElementById('buscador').addEventListener('input', (evento) => {
    const textoBusqueda = evento.target.value.toLowerCase();
    const productosFiltrados = productosDisponibles.filter(prod => 
        prod.nombre.toLowerCase().includes(textoBusqueda)
    );
    renderizarProductos(productosFiltrados);
});

// Botón de Vaciar Carrito completo
document.getElementById('btn-vaciar').addEventListener('click', () => {
    if (miCarrito.items.length === 0) return; // Si ya está vacío no hace nada
    
    Swal.fire({
        title: '¿Estás seguro?',
        text: "Se borrarán todos los productos de tu carrito",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#dc3545',
        cancelButtonColor: '#6c757d',
        confirmButtonText: 'Sí, vaciar',
        cancelButtonText: 'Cancelar'
    }).then((result) => {
        if (result.isConfirmed) {
            miCarrito.vaciar();
            renderizarCarrito();
            Toastify({
                text: "Carrito vaciado",
                duration: 2000,
                gravity: "bottom",
                position: "right",
                style: { background: "#dc3545" }
            }).showToast();
        }
    });
});


// --- 5. INICIALIZACIÓN ---
cargarProductos();
renderizarCarrito();