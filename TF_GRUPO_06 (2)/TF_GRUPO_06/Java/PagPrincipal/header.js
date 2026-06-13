

export function initHeaderLogic() {
  const logoutBtn = document.getElementById('logout-btn');
  const cuentaBtn = document.getElementById('mi-cuenta-btn');
  const usuarioLogueado = localStorage.getItem('usuario');

  if (usuarioLogueado) {
    if (logoutBtn) logoutBtn.style.display = 'flex';
    if (cuentaBtn) cuentaBtn.style.display = 'none';
  }

  if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const confirmar = confirm("¿Deseas cerrar sesión?");
      if (confirmar) {
        localStorage.removeItem('usuario');
        window.location.href = 'inicio.html';
      }
    });
  }

  const nav = document.getElementById("main-nav");
  const toggleBtn = document.querySelector(".menu-toggle");

  if (toggleBtn && nav) {
    toggleBtn.addEventListener('click', () => {
      nav.classList.toggle("show");
    });
  }
}
