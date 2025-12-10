// Datos del Menú
const menuItems = [
    {
        id: 1,
        name: "Hamburguesa Clásica",
        description: "Jugosa carne, lechuga, tomate y queso",
        price: 8.99,
        icon: "🍔"
    },
    {
        id: 2,
        name: "Pizza Pepperoni",
        description: "Pizza familiar con extra pepperoni",
        price: 12.99,
        icon: "🍕"
    },
    {
        id: 3,
        name: "Hot Dog Especial",
        description: "Salchicha premium con salsas",
        price: 5.99,
        icon: "🌭"
    },
    {
        id: 4,
        name: "Papas Fritas",
        description: "Crujientes papas fritas con sal",
        price: 3.99,
        icon: "🍟"
    },
    {
        id: 5,
        name: "Tacos Mexicanos",
        description: "3 tacos con carne y guacamole",
        price: 9.99,
        icon: "🌮"
    },
    {
        id: 6,
        name: "Sushi Roll",
        description: "8 piezas de sushi variado",
        price: 14.99,
        icon: "🍣"
    },
    {
        id: 7,
        name: "Refresco Grande",
        description: "Bebida fría de 500ml",
        price: 2.99,
        icon: "🥤"
    },
    {
        id: 8,
        name: "Helado Sundae",
        description: "Helado con topping y jarabe",
        price: 4.99,
        icon: "🍦"
    }
];

// Lista de repartidores
const drivers = [
    "Juan Pérez",
    "María González",
    "Carlos Rodríguez",
    "Ana Martínez",
    "Luis Sánchez",
    "Sofia Torres",
    "Diego Ramírez",
    "Laura Fernández"
];

// Carrito de compras
let cart = [];

// Inicializar la aplicación
document.addEventListener('DOMContentLoaded', () => {
    renderMenu();
    setupEventListeners();
});

// Renderizar el menú
function renderMenu() {
    const menuContainer = document.getElementById('menu-container');
    menuContainer.innerHTML = '';

    menuItems.forEach(item => {
        const menuItemDiv = document.createElement('div');
        menuItemDiv.className = 'menu-item';
        menuItemDiv.innerHTML = `
            <div class="menu-item-icon">${item.icon}</div>
            <h3>${item.name}</h3>
            <p>${item.description}</p>
            <div class="menu-item-price">$${item.price.toFixed(2)}</div>
            <button class="btn-add" onclick="addToCart(${item.id})">
                Agregar al Carrito
            </button>
        `;
        menuContainer.appendChild(menuItemDiv);
    });
}

// Agregar item al carrito
function addToCart(itemId) {
    const item = menuItems.find(i => i.id === itemId);
    const existingItem = cart.find(i => i.id === itemId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...item,
            quantity: 1
        });
    }

    updateCart();
    showNotification(`${item.name} agregado al carrito`);
}

// Actualizar el carrito
function updateCart() {
    const cartItemsDiv = document.getElementById('cart-items');
    const totalAmount = document.getElementById('total-amount');
    const checkoutBtn = document.getElementById('checkout-btn');

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p style="text-align: center; color: #999;">Tu carrito está vacío</p>';
        totalAmount.textContent = '0.00';
        checkoutBtn.disabled = true;
        return;
    }

    checkoutBtn.disabled = false;

    cartItemsDiv.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const cartItemDiv = document.createElement('div');
        cartItemDiv.className = 'cart-item';
        cartItemDiv.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-name">${item.icon} ${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)} c/u</div>
            </div>
            <div class="cart-item-controls">
                <button class="quantity-btn" onclick="decreaseQuantity(${item.id})">-</button>
                <span class="quantity-display">${item.quantity}</span>
                <button class="quantity-btn" onclick="increaseQuantity(${item.id})">+</button>
                <button class="btn-remove" onclick="removeFromCart(${item.id})">Eliminar</button>
            </div>
        `;
        cartItemsDiv.appendChild(cartItemDiv);
    });

    totalAmount.textContent = total.toFixed(2);
}

// Aumentar cantidad
function increaseQuantity(itemId) {
    const item = cart.find(i => i.id === itemId);
    if (item) {
        item.quantity++;
        updateCart();
    }
}

// Disminuir cantidad
function decreaseQuantity(itemId) {
    const item = cart.find(i => i.id === itemId);
    if (item && item.quantity > 1) {
        item.quantity--;
        updateCart();
    }
}

// Eliminar del carrito
function removeFromCart(itemId) {
    cart = cart.filter(i => i.id !== itemId);
    updateCart();
    const item = menuItems.find(i => i.id === itemId);
    showNotification(`${item.name} eliminado del carrito`);
}

// Configurar event listeners
function setupEventListeners() {
    const checkoutBtn = document.getElementById('checkout-btn');
    const checkoutModal = document.getElementById('checkout-modal');
    const confirmationModal = document.getElementById('confirmation-modal');
    const closeBtn = document.querySelector('.close');
    const serviceType = document.getElementById('service-type');
    const checkoutForm = document.getElementById('checkout-form');

    checkoutBtn.addEventListener('click', () => {
        updateOrderSummary();
        checkoutModal.style.display = 'block';
    });

    closeBtn.addEventListener('click', () => {
        checkoutModal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === checkoutModal) {
            checkoutModal.style.display = 'none';
        }
    });

    serviceType.addEventListener('change', (e) => {
        const addressGroup = document.getElementById('address-group');
        const deliveryAddress = document.getElementById('delivery-address');
        
        if (e.target.value === 'delivery') {
            addressGroup.style.display = 'block';
            deliveryAddress.required = true;
        } else {
            addressGroup.style.display = 'none';
            deliveryAddress.required = false;
        }
    });

    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        processOrder();
    });
}

// Actualizar resumen del pedido
function updateOrderSummary() {
    const summaryItems = document.getElementById('summary-items');
    const summaryTotal = document.getElementById('summary-total');

    summaryItems.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const summaryItem = document.createElement('div');
        summaryItem.className = 'summary-item';
        summaryItem.innerHTML = `
            <span>${item.name} x${item.quantity}</span>
            <span>$${itemTotal.toFixed(2)}</span>
        `;
        summaryItems.appendChild(summaryItem);
    });

    summaryTotal.textContent = total.toFixed(2);
}

// Procesar pedido
function processOrder() {
    const customerName = document.getElementById('customer-name').value;
    const customerPhone = document.getElementById('customer-phone').value;
    const serviceType = document.getElementById('service-type').value;
    const deliveryAddress = document.getElementById('delivery-address').value;

    // Generar número de pedido aleatorio
    const orderNumber = 'ORD-' + Math.floor(Math.random() * 1000000);

    // Asignar repartidor aleatorio
    const assignedDriver = drivers[Math.floor(Math.random() * drivers.length)];

    // Calcular total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // Mostrar confirmación
    document.getElementById('order-number').textContent = orderNumber;
    document.getElementById('conf-customer-name').textContent = customerName;
    document.getElementById('conf-phone').textContent = customerPhone;
    document.getElementById('conf-service-type').textContent = 
        serviceType === 'delivery' ? 'Entrega a Domicilio' : 'Recoger en Tienda';
    
    const confAddressLine = document.getElementById('conf-address-line');
    if (serviceType === 'delivery') {
        document.getElementById('conf-address').textContent = deliveryAddress;
        confAddressLine.style.display = 'block';
    } else {
        confAddressLine.style.display = 'none';
    }

    document.getElementById('assigned-driver').textContent = assignedDriver;
    document.getElementById('conf-total').textContent = total.toFixed(2);

    // Cerrar modal de checkout y mostrar confirmación
    document.getElementById('checkout-modal').style.display = 'none';
    document.getElementById('confirmation-modal').style.display = 'block';

    // Limpiar carrito y formulario
    cart = [];
    updateCart();
    document.getElementById('checkout-form').reset();
}

// Mostrar notificación
function showNotification(message) {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #22c55e;
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;

    document.body.appendChild(notification);

    // Eliminar después de 3 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Agregar estilos de animación
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);