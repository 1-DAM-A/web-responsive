// JS común a todas las páginas.

// ===== Menú de navegación en móvil =====
// El botón (.menu-toggle) abre y cierra el menú (.menu) añadiendo/quitando
// la clase "abierto". El CSS solo lo oculta en pantallas de ≤ 599px.
(function () {
  const boton = document.querySelector(".menu-toggle");
  const menu = document.getElementById("menu-principal");
  if (!boton || !menu) return;

  const movil = window.matchMedia("(max-width: 599px)");

  function abrir(abierto) {
    menu.classList.toggle("abierto", abierto);
    boton.setAttribute("aria-expanded", String(abierto));
    boton.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
  }

  boton.addEventListener("click", function () {
    abrir(!menu.classList.contains("abierto"));
  });

  // Escape cierra el menú y devuelve el foco al botón
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu.classList.contains("abierto")) {
      abrir(false);
      boton.focus();
    }
  });

  // Al pasar a tablet/escritorio (p. ej. girar el móvil) se reinicia el estado
  movil.addEventListener("change", function (e) {
    if (!e.matches) abrir(false);
  });
})();
