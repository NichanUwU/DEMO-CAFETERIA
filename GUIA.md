# 🧭 Guía de uso y personalización – Grand Horizon Hotel Demo

Esta guía te ayudará a entender cómo funciona la página y a adaptarla para un hotel real.

## 1. Estructura de la página

La página contiene las siguientes secciones (visibles en el menú):

- **Inicio**: Hero con llamado a la acción.
- **Habitaciones**: 3 tipos de habitaciones con precio, características y botón “Reservar vía WhatsApp”.
- **Servicios**: Íconos con amenities del hotel.
- **Galería**: 4 imágenes ilustrativas.
- **Contacto**: Información del hotel + formulario de solicitud de reserva.

## 2. Funcionamiento del WhatsApp

Hay tres puntos donde se usa WhatsApp:

### a) Botón flotante (esquina inferior derecha)
- Abre un chat genérico con un mensaje de saludo.
- Se encuentra en el HTML: `<a href="https://wa.me/521234567890?text=...">`

### b) Botones “Reservar vía WhatsApp” en cada habitación
- Envían un mensaje predefinido indicando el tipo de habitación y su precio.
- Ejemplo: `Hola, quisiera reservar la HABITACIÓN SUPERIOR a $129 por noche. ¿Disponibilidad?`

### c) Formulario de “Solicita información o reserva”
- Al enviarlo, **NO** se envía un correo; se abre WhatsApp con un mensaje estructurado que incluye:
  - Nombre del cliente
  - Teléfono de contacto
  - Habitación seleccionada
  - Fechas de check-in / check-out
  - Comentarios adicionales
- El recepcionista recibe el mensaje y puede responder directamente para concretar la reserva.

## 3. Cómo cambiar el número de WhatsApp del hotel

El número demo es `521234567890` (México, sin el símbolo `+`). Debes reemplazarlo en **todos** estos lugares:

### En `index.html`:
Busca y reemplaza en los siguientes enlaces:

```html
<!-- Botón flotante -->
<a href="https://wa.me/521234567890?text=...">

<!-- Botones de cada habitación -->
<a href="https://wa.me/521234567890?text=...">

<!-- Enlace de WhatsApp en la columna de contacto -->
<a href="https://wa.me/521234567890?text=...">

<!-- Botón "Chatear ahora" -->
<a href="https://wa.me/521234567890?text=...">