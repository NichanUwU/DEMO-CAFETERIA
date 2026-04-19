// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === "#" || targetId === "") return;
        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// WhatsApp configuration
const CAFE_WHATSAPP = "521234567890"; // Reemplazar con número real
const BASE_URL = `https://wa.me/${CAFE_WHATSAPP}?text=`;

function encodeMsg(text) {
    return encodeURIComponent(text);
}

// Formulario de pedido personalizado
const orderForm = document.getElementById('orderWhatsAppForm');
if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const nombre = document.getElementById('order_nombre').value.trim();
        const telefono = document.getElementById('order_telefono').value.trim();
        const detalle = document.getElementById('order_detalle').value.trim();
        const cantidad = document.getElementById('order_cantidad').value.trim();
        const horario = document.getElementById('order_horario').value.trim();
        const comentarios = document.getElementById('order_comentarios').value.trim();

        if (!nombre || !telefono || !detalle) {
            alert("Por favor completa nombre, teléfono y el detalle de tu pedido.");
            return;
        }

        let mensaje = `☕ *NUEVO PEDIDO - CAFÉ AROMA* ☕\n\n`;
        mensaje += `*Cliente:* ${nombre}\n`;
        mensaje += `*WhatsApp:* ${telefono}\n`;
        mensaje += `*Pedido:* ${detalle}\n`;
        if (cantidad) mensaje += `*Cantidad de personas:* ${cantidad}\n`;
        if (horario) mensaje += `*Horario deseado:* ${horario}\n`;
        if (comentarios) mensaje += `*Comentarios:* ${comentarios}\n`;
        mensaje += `\n📌 El cliente espera confirmación o respuesta.`;

        const url = BASE_URL + encodeMsg(mensaje);
        window.open(url, '_blank');
        alert("✅ Se abrirá WhatsApp con los datos de tu pedido. Solo envíalo y el dueño lo recibirá.");
    });
}