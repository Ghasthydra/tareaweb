(function () {
  "use strict";

  const html = document.documentElement;
  const body = document.body;
  const swTema = document.getElementById("swTema");
  const swMov = document.getElementById("swMovimiento");
  let tam = 0; // -1, 0, 1, 2

 function guardar(clave, valor) { try { localStorage.setItem(clave, valor); } catch (e) {} }
  function leer(clave) { try { return localStorage.getItem(clave); } catch (e) { return null; } }

  function aplicarTema(oscuro) {
    html.setAttribute("data-bs-theme", oscuro ? "dark" : "light");
    swTema.checked = oscuro;
    guardar("tema", oscuro ? "oscuro" : "claro");
  }
  function aplicarTam(n) {
    tam = Math.max(-1, Math.min(2, n));
    html.setAttribute("data-tam", tam);
    guardar("tam", tam);
  }
  function aplicarMov(reducir) {
    body.classList.toggle("sin-movimiento", reducir);
    swMov.checked = reducir;
    guardar("sinMov", reducir ? "1" : "0");
  }


  const temaGuardado = leer("tema");
  aplicarTema(temaGuardado ? temaGuardado === "oscuro" : window.matchMedia("(prefers-color-scheme: dark)").matches);
  aplicarTam(parseInt(leer("tam") || "0", 10));
  aplicarMov(leer("sinMov") === "1");

  swTema.addEventListener("change", () => aplicarTema(swTema.checked));
  swMov.addEventListener("change", () => aplicarMov(swMov.checked));
  document.getElementById("btnMas").addEventListener("click", () => aplicarTam(tam + 1));
  document.getElementById("btnMenos").addEventListener("click", () => aplicarTam(tam - 1));
  document.getElementById("btnReset").addEventListener("click", () => aplicarTam(0));

  // Modal de proyectos: rellena el contenido según el botón pulsado
  const modal = document.getElementById("modalInfo");
  modal.addEventListener("show.bs.modal", (e) => {
    const b = e.relatedTarget;
    document.getElementById("modalTitulo").textContent = b.dataset.titulo;
    document.getElementById("modalTexto").textContent = b.dataset.texto;
  });

  document.getElementById("anio").textContent = new Date().getFullYear();
})();