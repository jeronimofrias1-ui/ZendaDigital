/* Inicio interactivo: el teléfono muestra el recorrido de una persona según el rubro elegido.
   1) ve un anuncio real del cliente, 2) toca el botón de WhatsApp, 3) le escribe al negocio.
   Los anuncios son de clientes reales; los mensajes y los costos son de ejemplo. */
(function () {
  var ESCENAS = {
    inmobiliarias: {
      anuncio: "assets/anuncios/javier-aliaga.jpg", ancho: 231, alto: 465,
      boton: [80.6, 94.8],              /* dónde está el botón de WhatsApp en la imagen, en % */
      negocio: "Javier Aliaga Inmobiliaria",
      mensaje: "Hola! Vi la casa en Unquillo. ¿Sigue disponible?",
      respuesta: "¡Hola! Sí, está disponible. ¿Querés coordinar una visita esta semana?",
      costo: "USD 3,90",
      link: ["inmobiliarias.html", "Ver cómo trabajamos con inmobiliarias"],
      caso: ["Caso real: inmobiliaria", "84", "personas le escribieron a Javier Aliaga en el primer mes"]
    },
    salud: {
      anuncio: "assets/anuncios/nt.jpg", ancho: 231, alto: 462,
      boton: [80.2, 95.6],
      negocio: "NT Estética y Salud",
      mensaje: "Hola! Quería información sobre la toxina botulínica.",
      respuesta: "¡Hola! Claro. ¿Te paso los turnos disponibles de esta semana?",
      costo: "USD 2,10",
      link: ["salud.html", "Ver cómo trabajamos con centros de salud"],
      caso: ["Caso real: centro de estética", "354", "consultas por WhatsApp recibió NT Estética en 30 días"]
    },
    muebles: {
      anuncio: "assets/anuncios/castiza.jpg", ancho: 201, alto: 405,
      boton: [80.6, 95.1],
      negocio: "Castiza",
      mensaje: "Hola! Me interesa el sillón del anuncio. ¿Qué precio tiene?",
      respuesta: "¡Hola! Te paso precio y colores disponibles.",
      costo: "USD 2,80",
      link: ["muebles.html", "Ver cómo trabajamos con mueblerías"],
      caso: ["Caso real: muebles de diseño", "149", "personas interesadas por mes le escriben a Castiza"]
    }
  };

  var orden = ["inmobiliarias", "salud", "muebles"];
  var chips = document.querySelectorAll(".chip");
  var escena = document.getElementById("escena");
  var pantalla = escena.querySelector(".pantalla");
  var chat = document.getElementById("chat");
  var img = document.getElementById("anuncio-img");
  var marco = document.getElementById("anuncio-marco");
  var toque = document.getElementById("toque");
  var pasos = document.querySelectorAll("#recorrido li");
  var desc = document.getElementById("escena-desc");
  var reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var timers = [];
  var automatico = !reducir;
  var actual = "inmobiliarias";
  var DURACION = 10500;

  /* Precargar los anuncios para que el cambio sea instantáneo */
  orden.forEach(function (k) { var i = new Image(); i.src = ESCENAS[k].anuncio; });

  function limpiar() { timers.forEach(clearTimeout); timers = []; }
  function luego(fn, ms) { timers.push(setTimeout(fn, ms)); }

  function paso(n) {
    pasos.forEach(function (li) {
      var p = +li.dataset.paso;
      li.classList.toggle("activo", p === n);
      li.classList.toggle("hecho", p < n);
    });
  }

  function burbuja(texto, saliente) {
    var d = document.createElement("div");
    d.className = "mensaje" + (saliente ? " saliente" : "");
    d.textContent = texto;
    var h = document.createElement("span");
    h.className = "hora";
    h.textContent = "ahora";
    d.appendChild(h);
    return d;
  }
  function nota(texto, cls) {
    var d = document.createElement("div");
    d.className = cls || "chat-nota";
    d.textContent = texto;
    return d;
  }
  function escribiendo() {
    var e = document.createElement("div");
    e.className = "escribiendo";
    e.innerHTML = "<i></i><i></i><i></i>";
    return e;
  }
  function costo(e) {
    var c = nota("Esta consulta te costó", "costo-etiqueta");
    var b = document.createElement("b");
    b.textContent = e.costo;
    c.appendChild(b);
    return c;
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
    var link = document.getElementById("link-rubro");
    link.href = e.link[0]; link.textContent = e.link[1];
    document.getElementById("caso-rubro").textContent = e.caso[0];
    document.getElementById("caso-num").textContent = e.caso[1];
    document.getElementById("caso-texto").textContent = e.caso[2];
    desc.textContent = "Ejemplo con un anuncio real de " + e.negocio + ": la persona ve el anuncio, toca el botón de WhatsApp y escribe: “" + e.mensaje + "”";

    /* Pantalla 1: el anuncio */
    img.src = e.anuncio;
    marco.style.aspectRatio = e.ancho + " / " + e.alto;
    toque.style.left = e.boton[0] + "%";
    toque.style.top = e.boton[1] + "%";
    toque.classList.remove("activo");
    document.getElementById("chat-nombre").textContent = e.negocio;
    document.getElementById("chat-inicial").textContent = e.negocio.charAt(0);
    chat.innerHTML = "";

    if (reducir) {
      pantalla.dataset.vista = "chat";
      chat.appendChild(nota("Llegó desde el anuncio"));
      chat.appendChild(burbuja(e.mensaje, true));
      chat.appendChild(burbuja(e.respuesta, false));
      chat.appendChild(costo(e));
      paso(4);
      return;
    }

    pantalla.dataset.vista = "anuncio";
    paso(1);
    /* 2: toca WhatsApp */
    luego(function () { paso(2); void toque.offsetWidth; toque.classList.add("activo"); }, 2200);
    /* 3: se abre WhatsApp y escribe */
    luego(function () { pantalla.dataset.vista = "chat"; paso(3); chat.appendChild(nota("Llegó desde el anuncio")); }, 3200);
    luego(function () { chat.appendChild(burbuja(e.mensaje, true)); pulso(); }, 4100);
    luego(function () { chat.appendChild(escribiendo()); }, 5000);
    luego(function () {
      var esc = chat.querySelector(".escribiendo");
      if (esc) esc.remove();
      chat.appendChild(burbuja(e.respuesta, false));
    }, 6200);
    luego(function () { chat.appendChild(costo(e)); paso(4); pulso(); }, 7000);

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
      automatico = false;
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
        (function avanzar(ahora) {
          var p = Math.min(1, (ahora - t0) / dur);
          en.target.textContent = Math.round(fin * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(avanzar);
        })(t0);
      });
    }, { threshold: 0.4 });
    nums.forEach(function (n) { io.observe(n); });
  }

  mostrar(actual);
})();
