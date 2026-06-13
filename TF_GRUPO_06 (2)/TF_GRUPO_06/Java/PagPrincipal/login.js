document.addEventListener('DOMContentLoaded', function () {
  setTimeout(() => {
    const form = document.getElementById('login-form');
    if (!form) return;

    const correoInput = document.getElementById('email');
    const claveInput = document.getElementById('password');
    const errorMsg = document.getElementById('login-error');

    // PUNTO 4: Validación con oninput
    correoInput.addEventListener('input', () => {
        if(!correoInput.value.includes('@')){
            correoInput.style.borderColor = 'red';
        } else {
            correoInput.style.borderColor = '#ddd';
        }
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const correo = correoInput.value.trim();
      const clave = claveInput.value.trim();

      if (!correo || !clave) {
        errorMsg.textContent = 'Por favor completa todos los campos.';
        return;
      }

      if (correo === 'admin@mail.com' && clave === '123456') {
        localStorage.setItem('usuario', correo);
        // PUNTO 5: Redirección
        window.location.href = 'intranet.html';
      } else {
        errorMsg.textContent = 'Credenciales no válidas';
        errorMsg.style.color = 'red';
      }
    });
  }, 100);
});