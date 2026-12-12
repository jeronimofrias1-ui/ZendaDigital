/* Inicio interactivo: el teléfono muestra consultas según el rubro elegido.
   Los mensajes y costos son de ejemplo. Los casos reales están en "caso". */
(function () {
  var ESCENAS = {
    inmobiliarias: {
      nombre: "Tu inmobiliaria",
      link: ["inmobiliarias.html", "Ver cómo trabajamos con inmobiliarias"],
      promedio: "USD 4,40",
      caso: ["Caso real: inmobiliaria", "84", "personas le escribieron a Javier Aliaga en el primer mes"],
      mensajes: [
        ["Hola! ¿El lote de 600 m² en San Lorenzo sigue disponible?", "Desde Instagram", "USD 3,90"],
        ["¿Aceptan financiación en cuotas?", "Desde Facebook", "USD 4,20"],
        ["Quiero coordinar una visita este sábado.", "Desde Google", "USD 5,10"]
      ]
    },
    salud: {
      nombre: "Tu centro de estética",
      link: ["salud.html", "Ver cómo trabajamos con centros de salud"],
      promedio: "USD 2,30",
      caso: ["Caso real: centro de estética", "354", "consultas por WhatsApp recibió NT Estética en 30 días"],
      mensajes: [
        ["Hola! Quería un turno para limpieza facial esta semana.", "Desde Instagram", "USD 1,90"],
        ["¿Cuánto sale el blanqueamiento?", "Desde Facebook", "USD 2,40"],
        ["¿Trabajan con obra social?", "Desde Google", "USD 2,70"]
      ]
    },
    muebles: {
      nombre: "Tu mueblería",
      link: ["muebles.html", "Ver cómo trabajamos con mueblerías"],
      promedio: "USD 3,10",
      caso: ["Caso real: muebles de diseño", "149", "personas interesadas por mes le escriben a Castiza"],
      mensajes: [
        ["¿Hacen placares a medida? Necesito uno de 2,40 m.", "Desde Instagram", "USD 2,80"],
        ["¿El sillón de 3 cuerpos viene en gris?", "Desde Facebook", "USD 3,20"],
        ["¿Hacen envíos a Vaqueros?", "Desde Google", "USD 3,30"]
      ]
    }
  };

  var orden = ["inmobiliarias", "salud", "muebles"];
  var chips = document.querySelectorAll(".chip");
  var chat = document.getElementById("chat");
  var escena = document.getElementById("escena");
  var contador = document.getElementById("contador");
  var reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var timers = [];
  var automatico = !reducir;
  var actual = "inmobiliarias";
  var DURACION = 9000;

  function limpiar() { timers.forEach(clearTimeout); timers = []; }
  function luego(fn, ms) { timers.push(setTimeout(fn, ms)); }

  function burbuja(m) {
    var d = document.createElement("div");
    d.className = "mensaje";
    d.textContent = m[0];
    var o = document.createElement("div");
    o.className = "origen";
    o.innerHTML = "<span></span><span class='costo'></span>";
    o.children[0].textContent = m[1];
    o.children[1].textContent = m[2];
    d.appendChild(o);
    return d;
  }

  function pulso() {
    escena.classList.add("pulso");
    setTimeout(function () { escena.classList.remove("pulso"); }, 350);
  }

  function mostrar(clave) {
    limpiar();
    actual = clave;
    var e = ESCENAS[clave];
    chips.forEach(function (c) {
      var on = c.dataset.rubro === clave;
      c.setAttribute("aria-pressed", on ? "true" : "false");
      var bar = c.querySelector(".progreso");
      bar.classList.remove("corriendo");
      void bar.offsetWidth;
      if (on && automatico) { bar.style.setProperty("--dur", DURACION + "ms"); bar.classList.add("corriendo"); }
    });
    document.getElementById("chat-nombre").textContent = e.nombre;
    document.getElementById("costo-promedio").textContent = e.promedio;
    var link = document.getElementById("link-rubro");
    link.href = e.link[0]; link.textContent = e.link[1];
    document.getElementById("caso-rubro").textContent = e.caso[0];
    document.getElementById("caso-num").textContent = e.caso[1];
    document.getElementById("caso-texto").textContent = e.caso[2];

    chat.innerHTML = "";
    contador.textContent = "0";

    if (reducir) {
      e.mensajes.forEach(function (m) { chat.appendChild(burbuja(m)); });
      contador.textContent = e.mensajes.length;
      return;
    }
    var t = 250;
    e.mensajes.forEach(function (m, i) {
      luego(function () {
        var esc = document.createElement("div");
        esc.className = "escribiendo";
        esc.innerHTML = "<i></i><i></i><i></i>";
        chat.appendChild(esc);
      }, t);
      t += 900;
      luego(function () {
        var esc = chat.querySelector(".escribiendo");
        if (esc) esc.remove();
        chat.appendChild(burbuja(m));
        contador.textContent = i + 1;
        pulso();
      }, t);
      t += 1100;
    });
    if (automatico) {
      luego(function () {
        vueltas++;
        if (vueltas >= orden.length) { automatico = false; }
        mostrar(orden[(orden.indexOf(actual) + 1) % orden.length]);
      }, DURACION);
    }
  }

  /* La rotación automática se detiene si la persona apunta o enfoca los rubros,
     cuando la pestaña queda en segundo plano y después de una vuelta completa */
  function detener() {
    if (!automatico) return;
    automatico = false;
    mostrar(actual);
  }
  var selector = document.querySelector(".selector-rubro");
  selector.addEventListener("pointerenter", detener);
  selector.addEventListener("focusin", detener);
  document.addEventListener("visibilitychange", function () { if (document.hidden) detener(); });
  var vueltas = 0;

  chips.forEach(function (c) {
    c.addEventListener("click", function () {
      automatico = false;          // si la persona elige, dejamos de rotar
      mostrar(c.dataset.rubro);
    });
  });

  /* La luz del fondo sigue al mouse */
  var hero = document.getElementById("inicio");
  if (!reducir && window.matchMedia("(pointer: fine)").matches) {
    hero.addEventListener("pointermove", function (ev) {
      var r = hero.getBoundingClientRect();
      hero.style.setProperty("--mx", ((ev.clientX - r.left) / r.width * 100).toFixed(1) + "%");
      hero.style.setProperty("--my", ((ev.clientY - r.top) / r.height * 100).toFixed(1) + "%");
    });
  }

  /* Los números de Resultados cuentan cuando aparecen */
  var nums = document.querySelectorAll("[data-contar]");
  if (!reducir && "IntersectionObserver" in window) {
    nums.forEach(function (n) { n.textContent = "0"; });
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        var fin = +en.target.dataset.contar, t0 = performance.now(), dur = 1400;
        (function paso(ahora) {
          var p = Math.min(1, (ahora - t0) / dur);
          en.target.textContent = Math.round(fin * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(paso);
        })(t0);
      });
    }, { threshold: 0.4 });
    nums.forEach(function (n) { io.observe(n); });
  }

  mostrar(actual);
})();
