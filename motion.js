/* Animaciones con Motion (motion.dev), cargado desde jsDelivr.
   Si Motion no carga, la página se ve completa igual: nada queda oculto. */
import { animate, inView, scroll, stagger, press, hover } from "https://cdn.jsdelivr.net/npm/motion@15.0.2/+esm";

const reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const raiz = document.documentElement;

function listo() { raiz.classList.remove("motion-espera"); }

if (reducir) {
  listo();
} else {
  /* 1. Entrada del inicio: el título palabra por palabra, después el resto */
  const h1 = document.querySelector(".v2-hero h1");
  if (h1) {
    const palabras = h1.textContent.trim().split(/\s+/);
    h1.setAttribute("aria-label", h1.textContent.trim());
    h1.innerHTML = palabras
      .map(p => `<span class="m-palabra" aria-hidden="true"><span>${p}</span></span>`)
      .join(" ");
  }
  listo();

  animate(".m-palabra > span",
    { y: ["110%", "0%"], opacity: [0, 1] },
    { type: "spring", bounce: 0.25, duration: 0.9, delay: stagger(0.07) });

  animate(".v2-hero .bajada, .selector-rubro, .caso-flotante, .v2-hero .acciones",
    { y: [24, 0], opacity: [0, 1] },
    { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: stagger(0.1, { startDelay: 0.45 }) });

  animate(".v2-escena .anillo",
    { scale: [0.6, 1], opacity: [0, 1] },
    { type: "spring", bounce: 0.35, duration: 1.2, delay: 0.3 });

  animate(".v2-escena .telefono",
    { y: [120, 10], rotate: [8, -3], opacity: [0, 1] },
    { type: "spring", bounce: 0.3, duration: 1.1, delay: 0.5 });

  /* 2. Al bajar, el teléfono sube y se endereza un poco */
  const escena = document.querySelector(".v2-escena");
  if (escena && window.matchMedia("(min-width: 961px)").matches) {
    scroll(
      animate(".v2-escena .telefono", { y: [10, -60], rotate: [-3, 2] }, { ease: "linear" }),
      { target: escena, offset: ["start start", "end start"] }
    );
  }

  /* 3. Tarjetas que entran en cascada cuando aparecen en pantalla */
  const grupos = [".cifras", ".tres-pasos", ".planes-cortos", ".duo"];
  grupos.forEach(sel => {
    document.querySelectorAll(sel).forEach(grupo => {
      const hijos = Array.from(grupo.children);
      for (const h of hijos) h.style.opacity = "0";
      inView(grupo, () => {
        animate(hijos,
          { y: [40, 0], opacity: [0, 1] },
          { type: "spring", bounce: 0.2, duration: 0.8, delay: stagger(0.12) });
      }, { amount: 0.25 });
    });
  });

  /* 4. Botones y opciones responden al tocarlos */
  press(".boton, .chip", (el) => {
    animate(el, { scale: 0.95 }, { type: "spring", stiffness: 600, damping: 25 });
    return () => animate(el, { scale: 1 }, { type: "spring", stiffness: 500, damping: 18 });
  });

  /* 5. Las tarjetas de planes se levantan con el mouse */
  if (window.matchMedia("(pointer: fine)").matches) {
    hover(".plan-corto, .cifra-caso", (el) => {
      animate(el, { y: -6 }, { type: "spring", bounce: 0.3, duration: 0.4 });
      return () => animate(el, { y: 0 }, { type: "spring", bounce: 0.3, duration: 0.4 });
    });
  }
}
