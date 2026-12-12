/* Zenda Digital — comportamiento de la página */

/* Número de WhatsApp de Zenda, con código de país y sin espacios ni signos.
   Ejemplo: 5493871234567 */
var WHATSAPP = "[NÚMERO]";

document.documentElement.classList.add("js");

/* Enlaces de WhatsApp */
document.querySelectorAll("[data-whatsapp]").forEach(function (a) {
  a.href = "https://wa.me/" + WHATSAPP;
});

/* Mensajes del teléfono en el inicio: entran de a uno, una sola vez */
(function () {
  var items = document.querySelectorAll(".chat .mensaje, .resumen-chat");
  if (!items.length) return;
  var reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  items.forEach(function (el, i) {
    if (reducir) { el.classList.add("visible"); return; }
    setTimeout(function () { el.classList.add("visible"); }, 500 + i * 900);
  });
})();

/* Caso destacado en Resultados */
(function () {
  var selector = document.querySelector(".casos-selector");
  if (!selector) return;
  var botones = selector.querySelectorAll("button");
  var numero = document.getElementById("caso-numero");
  var rubro = document.getElementById("caso-rubro");
  var nombre = document.getElementById("caso-nombre");
  var texto = document.getElementById("caso-texto");
  var costoBox = document.getElementById("caso-costo");
  var costoLabel = document.getElementById("caso-costo-label");
  var costoValor = document.getElementById("caso-costo-valor");

  function mostrar(btn) {
    botones.forEach(function (b) { b.setAttribute("aria-selected", b === btn ? "true" : "false"); b.tabIndex = b === btn ? 0 : -1; });
    var d = btn.dataset;
    numero.textContent = d.numero;
    rubro.textContent = d.rubro;
    nombre.textContent = d.nombre;
    texto.textContent = d.texto;
    if (d.costo) {
      costoBox.hidden = false;
      costoLabel.textContent = d.costoLabel;
      costoValor.textContent = d.costo;
    } else {
      costoBox.hidden = true;
    }
  }
  botones.forEach(function (b, i) {
    b.addEventListener("click", function () { mostrar(b); });
    b.addEventListener("keydown", function (e) {
      var dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!dir) return;
      var sig = botones[(i + dir + botones.length) % botones.length];
      sig.focus(); mostrar(sig);
    });
  });
  mostrar(botones[0]);
})();

/* Formulario: arma el mensaje y abre WhatsApp */
(function () {
  var form = document.querySelector(".formulario");
  if (!form) return;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var lineas = [form.dataset.saludo || "Hola Zenda, quiero pedir un diagnóstico."];
    form.querySelectorAll("[name]").forEach(function (campo) {
      if (campo.value) lineas.push((campo.dataset.etiqueta || campo.name) + ": " + campo.value);
    });
    window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(lineas.join("\n")), "_blank", "noopener");
    var aviso = form.querySelector(".aviso");
    if (aviso) aviso.textContent = "Listo: se abrió WhatsApp con tu mensaje. Solo falta tocar Enviar.";
  });
})();
