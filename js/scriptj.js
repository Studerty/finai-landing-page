
document.addEventListener('DOMContentLoaded', function () {


    const enlacesMenu = document.querySelectorAll('.navbar nav a');

    enlacesMenu.forEach(enlace => {
        enlace.addEventListener('click', function (e) {
            e.preventDefault();
            const seccionDestino = document.querySelector(this.getAttribute('href'));

            window.scrollTo({
                top: seccionDestino.offsetTop - 80,
                behavior: 'smooth'
            });
        });
    });


    const botonCTA = document.querySelector('.cta-button');

    if (botonCTA) {
        botonCTA.addEventListener('click', function (e) {
            e.preventDefault();
            alert('¡Gracias por tu interés en FinAI! Muy pronto habilitaremos el registro oficial para que tomes el control de tus finanzas.');
        });
    }
});
