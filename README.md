# Drill CapStore - Simulador de E-commerce

Este proyecto es el trabajo final integrador para el curso de JavaScript. Consiste en un simulador interactivo de comercio electrónico enfocado en la venta de indumentaria y gorras, construido puramente con Vanilla JavaScript.

## Características Principales

* **Catálogo Dinámico:** Los productos se renderizan en el DOM de forma dinámica consumiendo datos desde un archivo `productos.json` local mediante asincronismo (`fetch` y `async/await`).
* **Carrito de Compras Completo:** Permite agregar productos, sumar/restar cantidades y calcular el total en tiempo real.
* **Buscador en Tiempo Real:** Filtra los productos disponibles por nombre de forma dinámica.
* **Persistencia de Datos:** El estado del carrito se guarda en el `localStorage`, permitiendo que el usuario no pierda su selección al recargar la página.
* **Gestión de Estados:** Implementación de validaciones para evitar la duplicación de objetos en el carrito, gestionando inteligentemente las cantidades.
* **Alertas Personalizadas:** Integración de librerías de terceros (SweetAlert2 y Toastify) para mejorar la experiencia de usuario (UX) en notificaciones y confirmaciones de compra.

## Tecnologías Utilizadas

* HTML5
* CSS3
* JavaScript (ES6+)
* SweetAlert2 (Librería de alertas)
* Toastify JS (Librería de notificaciones)

## Estructura del Proyecto

El proyecto está estructurado de la siguiente manera:
- `index.html`: Estructura principal y maquetado.
- `style.css`: Estilos de la aplicación.
- `app.js`: Lógica central del negocio, eventos y asincronismo.
- `productos.json`: Base de datos simulada del inventario.


*Desarrollado por Santiago Martín*