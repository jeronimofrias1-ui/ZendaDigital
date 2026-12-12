/* Zenda Digital — versión libro.
   Motor de páginas en 3D adaptado del "journal spread carousel" (React) a JavaScript sin dependencias.
   Cada "pliego" es una doble página: el contenido ocupa las dos hojas y se dobla en el lomo.
   Las coordenadas x / y / w van en % del pliego completo; las letras usan --u (1 % del ancho del libro). */
(function () {
  "use strict";

  /* ---------- Contenido ---------- */
  function b(x, y, w, cls, html, extra) {
    return '<div class="b ' + (cls || "") + '" style="left:' + x + "%;top:" + y + "%;" + (w ? "width:" + w + "%;" : "") + (extra || "") + '">' + html + "</div>";
  }
  function telefono(cx, cy) {
    return '<div class="b tel" style="width:calc(var(--u) * 17);height:calc(var(--u) * 33);left:calc(' + cx + '% - var(--u) * 8.5);top:calc(' + cy + '% - var(--u) * 16.5);transform:rotate(-4deg)">' +
      '<div class="tel-in"><div class="tel-barra">Consultas de tu negocio</div><div class="tel-chat">' +
      '<div class="burbuja">Hola! ¿El lote de San Lorenzo sigue disponible?<i>USD 3,90</i></div>' +
      '<div class="burbuja">Quería un turno para el jueves.<i>USD 2,10</i></div>' +
      '<div class="burbuja">¿Hacen placares a medida?<i>USD 4,60</i></div>' +
      '</div><div class="tel-resumen">Costo promedio por consulta<b>USD 3,40</b></div></div></div>';
  }
  function anillo(cx, cy, d) {
    return '<div class="b anillo-l" style="width:calc(var(--u) * ' + d + ');height:calc(var(--u) * ' + d + ');left:calc(' + cx + '% - var(--u) * ' + d / 2 + ');top:calc(' + cy + '% - var(--u) * ' + d / 2 + ')"></div>';
  }

  var PLIEGOS = [
    {
      fondo: "s-oscuro",
      etiqueta: "Zenda Digital",
      titulo: "Te conseguimos clientes por internet.",
      texto: "Hacemos los anuncios de tu negocio en Instagram, Facebook y Google. Te llegan consultas por WhatsApp y cada mes sabés cuánto te costó cada una.",
      html:
        '<img class="b" src="assets/logo-zenda-blanco.png" alt="" style="left:5%;top:7%;width:7%">' +
        b(5, 31, 38, "lbl", "Publicidad en Instagram, Facebook y Google") +
        b(5, 37, 38, "t-xl", "Te conseguimos clientes por internet.") +
        b(5, 82, 36, "t-s suave", "Agencia de Salta. Te atienden los dueños.") +
        anillo(75, 50, 31) + telefono(75, 52) +
        b(84, 92, 14, "t-xs suave", "Ejemplo ilustrativo", "text-align:right")
    },
    {
      fondo: "s-claro",
      etiqueta: "Así funciona",
      titulo: "Del anuncio a la venta, en tres pasos.",
      texto: "No buscamos “me gusta”. Hacemos los anuncios, filtramos las consultas y te mostramos cuánto costó cada una.",
      mas: ["#contacto-wa", "Pedir una reunión sin cargo"],
      html:
        b(5, 10, 38, "lbl", "Así funciona") +
        b(5, 17, 38, "t-l", "Del anuncio a la venta, en tres pasos.") +
        b(5, 72, 36, "t-s suave", "No buscamos “me gusta”. Nuestro trabajo es que vendas más.") +
        b(56, 7, 38, "tarjeta", '<span class="n">1</span><div class="t-m">Hacemos tus anuncios</div><div class="t-xs suave">Con tus fotos y videos, para quien puede comprarte en tu zona.</div>', "transform:rotate(-1.5deg)") +
        b(58, 37, 38, "tarjeta", '<span class="n">2</span><div class="t-m">Te llegan consultas</div><div class="t-xs suave">Por WhatsApp, filtradas y ordenadas en una planilla.</div>', "transform:rotate(1deg)") +
        b(56, 67, 38, "tarjeta", '<span class="n">3</span><div class="t-m">Ves cuánto costó cada una</div><div class="t-xs suave">Cada mes. Lo que no trae clientes, lo cambiamos.</div>', "transform:rotate(-.5deg)")
    },
    {
      fondo: "s-marino",
      etiqueta: "Caso real: salud y estética",
      titulo: "NT Estética: 354 consultas en 30 días.",
      texto: "Anuncios en Instagram y Facebook que llevan directo a WhatsApp para pedir turno.",
      mas: ["salud.html", "Ver cómo trabajamos con centros de salud"],
      html:
        b(5, 10, 38, "lbl", "Caso real: salud y estética") +
        b(5, 16, 38, "t-m", "NT Estética") +
        b(4, 34, 44, "t-num brillo", "354") +
        b(5, 76, 36, "t-s suave", "consultas por WhatsApp en 30 días") +
        b(57, 12, 32, "burbuja", "Hola, ¿tienen turno esta semana?", "transform:scale(1.25);transform-origin:left top") +
        b(60, 30, 32, "burbuja", "¿Cuánto sale la limpieza facial?", "transform:scale(1.25);transform-origin:left top") +
        b(57, 48, 32, "burbuja", "¿Atienden los sábados?", "transform:scale(1.25);transform-origin:left top") +
        b(60, 64, 32, "burbuja", "Quiero reservar para el viernes.", "transform:scale(1.25);transform-origin:left top") +
        b(80, 88, 16, "t-xs suave", "Mensajes de ejemplo", "text-align:right")
    },
    {
      fondo: "s-claro",
      etiqueta: "Caso real: inmobiliaria",
      titulo: "Javier Aliaga: 84 personas le escribieron en el primer mes.",
      texto: "Campañas que llevan a quien busca propiedad en su zona directo a la conversación por WhatsApp.",
      mas: ["inmobiliarias.html", "Ver cómo trabajamos con inmobiliarias"],
      html:
        '<svg class="b" viewBox="0 0 24 24" fill="none" stroke="#1E2552" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" style="left:6%;top:10%;width:14%"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9v12h14V9"/><path d="M10 21v-6h4v6"/></svg>' +
        b(5, 48, 38, "lbl", "Caso real: inmobiliaria") +
        b(5, 54, 38, "t-l", "Javier Aliaga") +
        b(5, 70, 36, "t-s suave", "Campañas en Instagram y Facebook que llevan a WhatsApp.") +
        b(57, 16, 40, "t-num", "84") +
        b(58, 62, 34, "t-s suave", "personas le escribieron en el primer mes de campaña.")
    },
    {
      fondo: "s-petroleo",
      etiqueta: "Caso real: muebles de diseño",
      titulo: "Castiza: 149 personas interesadas por mes.",
      texto: "El 96% de los mensajes vino de solo 4 productos. Ahí pusimos la inversión y apagamos lo que no traía consultas.",
      mas: ["muebles.html", "Ver cómo trabajamos con mueblerías"],
      html:
        b(5, 10, 38, "lbl", "Caso real: muebles de diseño") +
        b(5, 16, 38, "t-m", "Castiza") +
        b(4, 34, 44, "t-num brillo", "149") +
        b(5, 76, 36, "t-s suave", "personas interesadas por mes") +
        b(58, 14, 34, "papel", "<b>96%</b><span class='t-s'>de los mensajes vino de 4 productos. Ahí pusimos la plata.</span>", "transform:rotate(2deg)") +
        b(60, 58, 30, "papel", "<span class='t-s'>Lo que no traía consultas, lo apagamos.</span>", "transform:rotate(-2.5deg)")
    },
    {
      fondo: "s-claro",
      etiqueta: "Planes",
      titulo: "Elegís cuánto del camino hacemos juntos.",
      texto: "Esencial desde USD 250, Crecimiento desde USD 450 y Hasta la venta desde USD 800 por mes. La inversión en anuncios va aparte: recomendamos desde USD 400 por mes en cada red.",
      mas: ["index.html#planes", "Ver los planes en detalle"],
      html:
        b(5, 10, 38, "lbl", "Planes") +
        b(5, 17, 38, "t-l", "Elegís cuánto del camino hacemos juntos.") +
        b(5, 66, 36, "t-xs suave", "La inversión en anuncios va aparte: desde USD 400 por mes en cada red. No producimos fotos ni videos: te decimos qué grabar.") +
        b(55, 6, 40, "tarjeta", '<div class="t-m">Esencial</div><div class="precio">desde USD 250</div><div class="t-xs suave">Una red, medición e informe mensual.</div>') +
        b(55, 36, 40, "tarjeta destacada", '<div class="t-m">Crecimiento<span class="sello-l">Recomendado</span></div><div class="precio">desde USD 450</div><div class="t-xs">Instagram, Facebook y Google, ajustes cada 15 días.</div>') +
        b(55, 66, 40, "tarjeta", '<div class="t-m">Hasta la venta</div><div class="precio">desde USD 800</div><div class="t-xs suave">Todo lo anterior, más respuestas con IA y costo por venta.</div>')
    },
    {
      fondo: "s-marino",
      etiqueta: "Nosotros",
      titulo: "Dos socios. Sin intermediarios.",
      texto: "Somos Jero y Dano, de Salta. Quien te atiende es quien hace tus anuncios, y lo que no funciona lo cambiamos o lo apagamos.",
      html:
        b(5, 10, 38, "lbl", "Nosotros") +
        b(5, 17, 38, "t-l", "Dos socios. Sin intermediarios.") +
        b(5, 52, 38, "t-s", '<ul class="puntos-l" style="margin:0;padding:0;list-style:none"><li>Quien te atiende es quien hace tus anuncios.</li><li>Sabés en qué se va cada peso.</li><li>Lo que no funciona, lo cambiamos.</li></ul>') +
        '<figure class="b polaroid cinta" style="left:55%;top:9%;width:19%;transform:rotate(-5deg)"><img src="assets/jeronimo.jpg" alt=""><figcaption>Jero</figcaption></figure>' +
        '<figure class="b polaroid" style="left:75%;top:30%;width:19%;transform:rotate(5deg)"><img src="assets/daniel.jpg" alt=""><figcaption>Dano</figcaption></figure>'
    },
    {
      fondo: "s-oscuro",
      etiqueta: "Reunión sin cargo",
      titulo: "Veamos si podemos ayudarte.",
      texto: "Una videollamada de 30 minutos, sin cargo. Si encaja, te decimos cómo traerte más clientes.",
      mas: ["#contacto-wa", "Escribirnos por WhatsApp"],
      html:
        b(5, 10, 38, "lbl", "Reunión sin cargo") +
        b(5, 30, 38, "t-xl", "Veamos si podemos ayudarte.") +
        b(5, 72, 36, "t-s suave", "30 minutos por videollamada. Si encaja, te decimos cómo traerte más clientes.") +
        anillo(75, 48, 34) +
        '<img class="b" src="assets/logo-zenda-blanco.png" alt="" style="left:69%;top:33%;width:12%">' +
        b(62, 86, 26, "t-xs suave", "Salta, Argentina", "text-align:center")
    }
  ];

  /* ---------- Geometría (igual que el componente original) ---------- */
  var OPEN = 5, SIDE = 80, FOLD = 174;
  function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }
  function spreadAspect(sw, sh) { return sw < 640 && sh > sw ? 0.86 : 1.25; }
  function spreadWidth(sw, sh) {
    if (sw <= 0 || sh <= 0) return 0;
    var narrow = sw < 640;
    return Math.round(Math.min(sw * (narrow ? 0.84 : 0.56), sh * 0.9 * spreadAspect(sw, sh), 980));
  }
  function poseFor(p, w) {
    var d = Math.abs(p), a = d < 1 ? d : 1, s = p < 0 ? -1 : 1, out = d > 1 ? d - 1 : 0;
    var x = s * (a * (w * 0.5 + w * 0.03) + out * w * 0.055);
    var z = -(a * w * 0.42 + out * w * 0.06);
    var fold = a * a;
    var left = p > 0 ? OPEN + (FOLD - OPEN) * fold : OPEN + (SIDE - OPEN) * a;
    var right = p < 0 ? -(OPEN + (FOLD - OPEN) * fold) : -(OPEN + (SIDE - OPEN) * a);
    function shade(deg) { return clamp((Math.abs(deg) - OPEN) / 95, 0, 0.62); }
    return { x: x, z: z, left: left, right: right, shadeLeft: shade(left), shadeRight: shade(right), opacity: clamp(7.2 - d, 0, 1), hidden: d > 7.2 };
  }
  function settle(pos, v, n) { return clamp(Math.round(pos + clamp(v * 0.18, -1.5, 1.5)), 0, Math.max(0, n - 1)); }
  function durationFor(steps) { return steps <= 0 ? 0 : Math.round(560 * Math.sqrt(Math.min(steps, 12))); }
  function easeInOut(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

  /* ---------- Armado ---------- */
  var root = document.getElementById("libro");
  var stage = root.querySelector(".jsc-stage");
  var scene = root.querySelector(".jsc-scene");
  var n = PLIEGOS.length;
  var items = [], pages = [];

  PLIEGOS.forEach(function (p, i) {
    var item = document.createElement("div");
    item.className = "jsc-item";
    item.dataset.i = i;
    item.setAttribute("aria-hidden", "true");
    ["l", "r"].forEach(function (side) {
      var pg = document.createElement("div");
      pg.className = "jsc-page";
      pg.dataset.side = side;
      pg.innerHTML = '<div class="jsc-sheet ' + p.fondo + '">' + p.html + '</div><div class="jsc-gutter"></div><div class="jsc-shade"></div>';
      item.appendChild(pg);
      pages.push(pg);
    });
    scene.appendChild(item);
    items.push(item);
  });
  scene.querySelectorAll("img").forEach(function (im) { im.draggable = false; im.decoding = "async"; });

  var leyenda = {
    etiqueta: document.getElementById("ley-etiqueta"),
    titulo: document.getElementById("ley-titulo"),
    texto: document.getElementById("ley-texto"),
    mas: document.getElementById("ley-mas"),
    zona: document.getElementById("leyenda")
  };
  var contador = document.getElementById("contador");
  var prev = document.getElementById("anterior");
  var next = document.getElementById("siguiente");
  var marcas = document.getElementById("marcas");
  PLIEGOS.forEach(function (p, i) {
    var bt = document.createElement("button");
    bt.type = "button";
    bt.setAttribute("aria-label", "Ir a la página " + (i + 1) + ": " + p.etiqueta);
    bt.addEventListener("click", function () { parar(); go(i); });
    marcas.appendChild(bt);
  });

  /* ---------- Estado ---------- */
  var width = 0, pos = 0, target = 0, tween = null, raf = 0, drag = null, tocado = false;
  var reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function paint() {
    if (!width) return;
    for (var i = 0; i < n; i++) {
      var el = items[i], q = poseFor(i - pos, width);
      if (q.hidden) { el.style.visibility = "hidden"; continue; }
      el.style.visibility = "visible";
      el.style.opacity = q.opacity;
      el.style.transform = "translate3d(" + q.x.toFixed(2) + "px,0," + q.z.toFixed(2) + "px)";
      var l = pages[i * 2], r = pages[i * 2 + 1];
      l.style.transform = "rotateY(" + q.left.toFixed(2) + "deg)";
      l.style.setProperty("--jsc-s", q.shadeLeft.toFixed(3));
      r.style.transform = "rotateY(" + q.right.toFixed(2) + "deg)";
      r.style.setProperty("--jsc-s", q.shadeRight.toFixed(3));
    }
  }
  function frame(t) {
    raf = 0;
    if (tween) {
      var k = tween.dur > 0 ? clamp((t - tween.t0) / tween.dur, 0, 1) : 1;
      pos = tween.from + (tween.to - tween.from) * tween.ease(k);
      if (k >= 1) tween = null;
    }
    paint();
    if (tween) raf = requestAnimationFrame(frame);
  }
  function kick() { if (!raf) raf = requestAnimationFrame(frame); }

  function mostrarLeyenda(i) {
    var p = PLIEGOS[i];
    leyenda.etiqueta.textContent = p.etiqueta;
    leyenda.titulo.textContent = p.titulo;
    leyenda.texto.textContent = p.texto;
    if (p.mas) {
      leyenda.mas.hidden = false;
      leyenda.mas.textContent = p.mas[1];
      leyenda.mas.href = p.mas[0] === "#contacto-wa" ? document.getElementById("cta-wa").href : p.mas[0];
      if (p.mas[0] === "#contacto-wa") { leyenda.mas.target = "_blank"; leyenda.mas.rel = "noopener"; }
      else { leyenda.mas.removeAttribute("target"); leyenda.mas.removeAttribute("rel"); }
    } else {
      leyenda.mas.hidden = true;
    }
    contador.textContent = (i + 1) + " / " + n;
    prev.disabled = i === 0;
    next.disabled = i === n - 1;
    marcas.querySelectorAll("button").forEach(function (bt, k) { bt.setAttribute("aria-current", k === i ? "true" : "false"); });
    items.forEach(function (it, k) { it.setAttribute("aria-hidden", k === i ? "false" : "true"); });
  }

  function go(to, ease) {
    var nxt = clamp(to, 0, n - 1);
    if (nxt !== target) { target = nxt; mostrarLeyenda(nxt); }
    var dur = reducir ? 0 : durationFor(Math.abs(nxt - pos));
    tween = { from: pos, to: nxt, t0: performance.now(), dur: dur, ease: ease || easeInOut };
    kick();
  }

  /* La leyenda se anuncia en lectores de pantalla solo cuando la persona maneja el libro */
  function parar() {
    if (tocado) return;
    tocado = true;
    var pz = document.getElementById("pausa");
    if (pz) pz.hidden = true;
    leyenda.zona.setAttribute("aria-live", "polite");
  }

  /* ---------- Medidas ---------- */
  new ResizeObserver(function (entries) {
    var r = entries[0].contentRect;
    width = spreadWidth(r.width, r.height);
    root.style.setProperty("--jsc-w", width + "px");
    root.style.setProperty("--jsc-h", Math.round(width / spreadAspect(r.width, r.height)) + "px");
    paint();
  }).observe(stage);

  /* ---------- Arrastre, clic, teclado y trackpad ---------- */
  stage.addEventListener("pointerdown", function (e) {
    if (e.button !== 0) return;
    parar();
    tween = null;
    drag = { id: e.pointerId, x: e.clientX, from: pos, lastX: e.clientX, lastT: e.timeStamp, v: 0, moved: false };
  });
  stage.addEventListener("pointermove", function (e) {
    if (!drag || drag.id !== e.pointerId || !width) return;
    var dx = e.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) > 6) {
      drag.moved = true;
      stage.setAttribute("data-drag", "");
      stage.setPointerCapture(e.pointerId);
    }
    if (!drag.moved) return;
    var dt = Math.max(1, e.timeStamp - drag.lastT);
    drag.v = drag.v * 0.6 + (-(e.clientX - drag.lastX) / (width * 0.42) / (dt / 1000)) * 0.4;
    drag.lastX = e.clientX;
    drag.lastT = e.timeStamp;
    pos = clamp(drag.from - dx / (width * 0.42), -0.3, n - 0.7);
    kick();
  });
  function soltar(e) {
    if (!drag || drag.id !== e.pointerId) return;
    var d = drag;
    drag = null;
    stage.removeAttribute("data-drag");
    if (d.moved) { go(settle(pos, d.v, n), easeOut); return; }
    var hit = e.target.closest("[data-i]");
    go(hit ? Number(hit.dataset.i) : target);
  }
  stage.addEventListener("pointerup", soltar);
  stage.addEventListener("pointercancel", soltar);

  root.addEventListener("keydown", function (e) {
    var map = { ArrowRight: 1, ArrowDown: 1, PageDown: 1, ArrowLeft: -1, ArrowUp: -1, PageUp: -1 };
    if (e.key in map) go(target + map[e.key]);
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(n - 1);
    else return;
    e.preventDefault();
    parar();
  });

  var rueda = { acc: 0, at: 0 };
  stage.addEventListener("wheel", function (e) {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    rueda.acc += e.deltaX;
    if (Math.abs(rueda.acc) < 40 || e.timeStamp - rueda.at < 320) return;
    parar();
    rueda.at = e.timeStamp;
    go(target + (rueda.acc > 0 ? 1 : -1));
    rueda.acc = 0;
  }, { passive: true });

  prev.addEventListener("click", function () { parar(); go(target - 1); });
  next.addEventListener("click", function () { parar(); go(target + 1); });

  /* ---------- Pase automático: una sola vuelta, se detiene al primer toque,
     al pasar el mouse o enfocar, fuera de pantalla y con la pestaña oculta ---------- */
  if (!reducir) {
    var visible = true;
    new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(root);
    var pausa = document.getElementById("pausa");
    pausa.hidden = false;
    pausa.addEventListener("click", parar);
    root.addEventListener("focusin", parar);
    var reloj = setInterval(function () {
      if (tocado || !visible || document.hidden || drag) return;
      if (target >= n - 1) { clearInterval(reloj); pausa.hidden = true; return; }
      go(target + 1);
    }, 6000);
  }

  mostrarLeyenda(0);
  paint();
})();
