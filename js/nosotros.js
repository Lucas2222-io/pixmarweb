// Animación de entrada de la sección Nosotros
// Avisa al CSS que el JavaScript está activo (así el contenido no se oculta si el script falla)
document.documentElement.classList.add('js');

const tarjeta = document.querySelector('.presentacion'); // la tarjeta de Nosotros

if (tarjeta) {
    if ('IntersectionObserver' in window) { // si el navegador puede detectar cuándo algo entra en pantalla
        const observador = new IntersectionObserver((entradas) => {
            entradas.forEach((entrada) => {
                if (entrada.isIntersecting) { // la tarjeta ya se ve en pantalla
                    tarjeta.classList.add('visible'); // arranca la animación
                    observador.unobserve(tarjeta); // corre una sola vez
                }
            });
        }, { threshold: 0.2 }); // se activa cuando se ve el 20% de la tarjeta

        observador.observe(tarjeta);
    } else {
        tarjeta.classList.add('visible'); // navegadores muy viejos: se muestra directo
    }
}
