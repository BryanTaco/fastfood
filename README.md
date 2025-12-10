# 🍔 FastFood-OrderApp

Aplicación web para gestionar pedidos de comida rápida con sistema de entrega y recogida.

## 📋 Descripción

FastFood-OrderApp es una aplicación web moderna y responsive que permite a los clientes:
- Ver un menú interactivo de productos
- Agregar items al carrito de compras
- Modificar cantidades antes de confirmar
- Elegir entre entrega a domicilio o recoger en tienda
- Obtener confirmación con repartidor asignado aleatoriamente

## 🚀 Características Principales

### ✨ Funcionalidades
- **Menú Dinámico**: 8 productos con íconos, descripciones y precios
- **Carrito Interactivo**: Agregar, modificar y eliminar items en tiempo real
- **Gestión de Cantidades**: Botones + y - para ajustar cantidades
- **Cálculo Automático**: Total actualizado en tiempo real
- **Dos Tipos de Servicio**: 
  - Entrega a domicilio (requiere dirección)
  - Recoger en tienda
- **Asignación de Repartidor**: Se asigna aleatoriamente de una lista de 8 repartidores
- **Confirmación Completa**: Muestra número de orden, datos del cliente y repartidor asignado
- **Notificaciones**: Alertas visuales al agregar/eliminar productos
- **Diseño Responsive**: Funciona perfectamente en móviles, tablets y desktop

### 🎨 Interfaz
- Diseño moderno con gradientes atractivos
- Animaciones suaves en hover y transiciones
- Modales para checkout y confirmación
- Íconos emoji para cada producto
- Colores vibrantes y profesionales

## 📁 Estructura del Proyecto

```
fastfood-orderapp/
│
├── index.html          # Estructura HTML principal
├── styles.css          # Estilos y diseño responsive
├── app.js             # Lógica de la aplicación
└── README.md          # Este archivo
```

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Estilos modernos con Flexbox y Grid
- **JavaScript (Vanilla)**: Lógica de la aplicación sin frameworks
- **Diseño Responsive**: Compatible con todos los dispositivos

## 📦 Instalación y Uso

### Opción 1: Abrir directamente
1. Descarga o clona este repositorio
2. Abre el archivo `index.html` en tu navegador favorito
3. ¡Listo para usar!

### Opción 2: Con Live Server (Recomendado para desarrollo)
1. Abre la carpeta del proyecto en VS Code
2. Instala la extensión "Live Server" si no la tienes
3. Haz clic derecho en `index.html` → "Open with Live Server"
4. La aplicación se abrirá automáticamente en tu navegador

### Opción 3: Con servidor local
```bash
# Con Python 3
python -m http.server 8000

# Con Python 2
python -m SimpleHTTPServer 8000

# Con Node.js (http-server)
npx http-server
```

Luego abre `http://localhost:8000` en tu navegador.

## 📖 Guía de Uso

### Para el Cliente:

1. **Explorar el Menú**
   - Revisa los 8 productos disponibles
   - Cada uno muestra precio, descripción e ícono

2. **Agregar Productos**
   - Click en "Agregar al Carrito" en cualquier producto
   - Verás una notificación de confirmación

3. **Modificar el Pedido**
   - Usa los botones **+** y **-** para ajustar cantidades
   - Click en "Eliminar" para quitar un producto
   - El total se actualiza automáticamente

4. **Proceder al Checkout**
   - Click en "Proceder al Checkout"
   - Completa tus datos: nombre y teléfono
   - Selecciona tipo de servicio:
     - **Entrega a Domicilio**: Requiere dirección
     - **Recoger en Tienda**: No requiere dirección

5. **Confirmar Pedido**
   - Revisa el resumen
   - Click en "Confirmar Pedido"
   - Recibirás:
     - Número de orden único
     - Repartidor asignado (aleatorio)
     - Resumen completo del pedido

6. **Nueva Orden**
   - Click en "Nueva Orden" para empezar de nuevo

## 🎯 Datos del Sistema

### Menú Disponible:
1. Hamburguesa Clásica - $8.99
2. Pizza Pepperoni - $12.99
3. Hot Dog Especial - $5.99
4. Papas Fritas - $3.99
5. Tacos Mexicanos - $9.99
6. Sushi Roll - $14.99
7. Refresco Grande - $2.99
8. Helado Sundae - $4.99

### Repartidores:
- Juan Pérez
- María González
- Carlos Rodríguez
- Ana Martínez
- Luis Sánchez
- Sofia Torres
- Diego Ramírez
- Laura Fernández

## 🔧 Personalización

### Agregar más productos al menú:
Edita `app.js` y añade objetos al array `menuItems`:

```javascript
{
    id: 9,
    name: "Nuevo Producto",
    description: "Descripción del producto",
    price: 9.99,
    icon: "🍰"
}
```

### Agregar más repartidores:
Edita el array `drivers` en `app.js`:

```javascript
const drivers = [
    "Nuevo Repartidor",
    // ... más nombres
];
```

### Cambiar colores:
Edita `styles.css` y modifica los gradientes y colores principales.

## 📱 Responsive Design

La aplicación se adapta automáticamente a:
- 📱 Móviles (< 768px)
- 📱 Tablets (768px - 1024px)
- 💻 Desktop (> 1024px)

## 🐛 Solución de Problemas

**Problema**: Los estilos no se cargan
- Solución: Verifica que `styles.css` esté en la misma carpeta que `index.html`

**Problema**: Los botones no funcionan
- Solución: Verifica que `app.js` esté en la misma carpeta y correctamente vinculado

**Problema**: Modal no se cierra
- Solución: Click en la X o fuera del modal

## 🚀 Mejoras Futuras

- [ ] Integración con backend real
- [ ] Base de datos para pedidos
- [ ] Sistema de pago en línea
- [ ] Tracking en tiempo real del repartidor
- [ ] Historial de pedidos
- [ ] Sistema de cupones y descuentos
- [ ] Valoraciones y reseñas
- [ ] Múltiples idiomas
- [ ] Modo oscuro

## 👨‍💻 Autor

Proyecto desarrollado como aplicación de demostración para gestión de pedidos de comida rápida.

## 📄 Licencia

Este proyecto es de código abierto y está disponible para uso educativo y personal.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Para cambios importantes:
1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/NuevaCaracteristica`)
3. Commit tus cambios (`git commit -m 'Agregar nueva característica'`)
4. Push a la rama (`git push origin feature/NuevaCaracteristica`)
5. Abre un Pull Request

## 📞 Soporte

Si tienes preguntas o problemas, por favor abre un issue en el repositorio.

---

**¡Disfruta tu comida! 🍔🍕🌮**