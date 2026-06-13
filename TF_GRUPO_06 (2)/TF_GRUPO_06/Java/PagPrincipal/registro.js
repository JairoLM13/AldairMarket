document.addEventListener('DOMContentLoaded', () => {
    const nombreInput = document.getElementById('nombre');
    const emailInput = document.getElementById('email');
    const passInput = document.getElementById('password');
    const btnRegistrar = document.getElementById('btn-registrar');

    const validarFormulario = () => {
        const nombreValido = nombreInput.value.trim().length > 2;
        const emailValido = emailInput.value.includes('@') && emailInput.value.includes('.');
        const passValido = passInput.value.length >= 6;

        btnRegistrar.disabled = !(nombreValido && emailValido && passValido);
        if(!btnRegistrar.disabled){
            btnRegistrar.style.opacity = "1";
            btnRegistrar.style.cursor = "pointer";
        } else {
            btnRegistrar.style.opacity = "0.5";
            btnRegistrar.style.cursor = "not-allowed";
        }
    };

    // Eventos oninput (PUNTO 4)
    nombreInput.oninput = () => {
        const error = document.getElementById('error-nombre');
        error.textContent = nombreInput.value.length < 3 ? "El nombre es muy corto" : "";
        validarFormulario();
    };

    emailInput.oninput = () => {
        const error = document.getElementById('error-email');
        error.textContent = !emailInput.value.includes('@') ? "Correo inválido" : "";
        validarFormulario();
    };

    passInput.oninput = () => {
        const error = document.getElementById('error-pass');
        error.textContent = passInput.value.length < 6 ? "Mínimo 6 caracteres" : "";
        validarFormulario();
    };

    document.getElementById('registro-form').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('¡Usuario registrado con éxito! Ahora inicia sesión.');
        window.location.href = 'login.html';
    });
});