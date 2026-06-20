// ---- Cerrar menú al hacer clic en un enlace (en móviles) ----
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        const menu = document.getElementById('menuNav');
        const bsMenu = bootstrap.Collapse.getInstance(menu);
        if (bsMenu) {
            bsMenu.hide();
        }
    });
});

// ---- Mensaje de confirmación al enviar formulario ----
document.getElementById('formContacto').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('💕 ¡Gracias por tu mensaje! Te responderé lo antes posible. ¡Que tengas un lindo día! ✨');
    this.reset();
});

// ---- Efecto de aparición al hacer scroll ----
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.card-project, .contact-card, form').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
    observer.observe(el);
});

// Activar observación después de cargar
setTimeout(() => {
    document.querySelectorAll('.card-project, .contact-card, form').forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }
    });
}, 300);