document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-form');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const nombre = document.getElementById('nombre').value.trim();
        const email = document.getElementById('email').value.trim();
        const mensaje = document.getElementById('mensaje').value.trim();

        if (nombre && email && mensaje) {
        
            document.getElementById('modal-nombre').innerText = nombre;
            document.getElementById('modal-email').innerText = email;
            document.getElementById('modal-mensaje').innerText = mensaje;
            document.getElementById('modal').style.display = 'block';

            form.reset();
        } else {
            alert('Por favor, completa todos los campos.');
        }
    });
});
