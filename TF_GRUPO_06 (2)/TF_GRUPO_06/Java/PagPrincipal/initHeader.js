import { initHeaderLogic } from './header.js';

document.addEventListener('DOMContentLoaded', () => {
  const contenedor = document.getElementById('header-placeholder');

  fetch('header.html') 
    .then(res => res.text())
    .then(html => {
      contenedor.innerHTML = html;
    })
    .then(() => {
      initHeaderLogic(); 
    })
    .catch(err => {
      console.error("Error cargando el header:", err);
    });
});
