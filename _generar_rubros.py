# Genera inmobiliarias.html, salud.html y muebles.html con el mismo diseño.
# Editá los textos acá y corré: python3 _generar_rubros.py
import html

E = html.escape

COMUN_NECESITAS = [
    ("Inversión en anuncios", "Desde USD 400 por mes en cada red. Va aparte de nuestros honorarios y se la pagás directo a Instagram, Facebook o Google."),
    ("Tus propias fotos y videos", "Nosotros no producimos contenido, pero te decimos qué grabar para que los anuncios funcionen."),
    ("Alguien que responda", "Una persona que conteste las consultas el mismo día."),
]

PAGINAS = {
  "inmobiliarias": dict(
    titulo_pagina="Inmobiliarias y desarrollos",
    rubro="Desarrolladoras, constructoras e inmobiliarias",
    palabra="m²",
    h1="Más gente interesada en tus lotes, casas y departamentos.",
    bajada="Mostramos tus propiedades en Instagram, Facebook y Google a personas que están buscando comprar en tu zona. Las consultas te llegan por WhatsApp o formulario, filtradas por presupuesto, para que tu equipo hable solo con quien puede comprar.",
    problemas=[
      ("Te escriben muchos curiosos", "Preguntan el precio y desaparecen. Tu equipo pierde horas respondiendo a gente que no va a comprar."),
      ("No sabés qué anuncio vende", "Publicás todas las propiedades igual y no sabés cuál trae compradores de verdad."),
      ("Las ventas tardan meses", "Una propiedad no se vende en un día. Si nadie sigue al interesado, se enfría y compra en otro lado."),
    ],
    como_titulo="Del anuncio a la visita.",
    como_bajada="Nuestro trabajo termina cuando el interesado está frente a la propiedad, no cuando hace clic.",
    pasos=[
      ("Un anuncio por propiedad", "Con las fotos y videos que nos pasás, armamos un anuncio para cada lote, casa o emprendimiento, con su precio."),
      ("Formularios que filtran", "Antes de pasarte el contacto, preguntamos presupuesto, zona y forma de pago."),
      ("Planilla de interesados", "Cada consulta queda anotada con su estado: nueva, contactada, visita, cerrada."),
      ("Informe mensual", "Cuántos interesados llegaron, cuántos visitaron y cuánto costó cada uno."),
    ],
    casos_titulo="Lo que consiguen inmobiliarias como la tuya.",
    casos=[
      dict(rubro="Inmobiliaria en Córdoba", nombre="Javier Aliaga", cifra="84", texto="personas le escribieron en el primer mes", costo_label="Cada mensaje le costó", costo=None),
      # Completar para mostrar: cifra y texto de Potreros de la Cruz
      dict(rubro="Desarrollo de lotes en Salta", nombre="Potreros de la Cruz", cifra=None, texto="consultas por formulario en un mes", costo_label="Cada consulta le costó", costo=None),
    ],
    contacto_titulo="Contanos qué querés vender.",
    contacto_bajada="En una reunión de 30 minutos vemos tus propiedades y te decimos cómo traerte más interesados.",
    tipo_label="¿Qué vendés?",
    tipos=["Lotes o terrenos", "Casas o departamentos", "Un emprendimiento o desarrollo", "Construcción a medida", "Otro"],
  ),
  "salud": dict(
    titulo_pagina="Clínicas y centros de estética",
    rubro="Clínicas, consultorios y centros de estética",
    palabra="turnos",
    h1="Más turnos para tu consultorio o centro de estética.",
    bajada="Mostramos tus tratamientos en Instagram y Facebook a personas de tu zona que los están buscando. Te escriben por WhatsApp para pedir turno, y cada mes sabés cuánto te costó cada consulta.",
    problemas=[
      ("Agenda con huecos", "Hay días y horarios que no se llenan, y cada turno vacío es plata que no entra."),
      ("Promociones que nadie ve", "Armás una promo, la subís a Instagram y llega a los mismos seguidores de siempre."),
      ("Consultas que no terminan en turno", "Te preguntan precio por WhatsApp y nunca reservan."),
    ],
    como_titulo="De la consulta al turno.",
    como_bajada="Llenamos tu agenda con personas de tu zona interesadas en tus tratamientos.",
    pasos=[
      ("Un anuncio por tratamiento", "Con tus fotos y videos, armamos un anuncio para cada especialidad o tratamiento."),
      ("Días especiales", "Armamos jornadas con fecha y precio especial para llenar los días más flojos de la agenda."),
      ("Respuestas rápidas", "Dejamos listas las respuestas de WhatsApp para que la consulta termine en un turno."),
      ("Informe mensual", "Cuántas consultas llegaron, por qué tratamiento y cuánto costó cada una."),
    ],
    casos_titulo="Lo que consiguen centros como el tuyo.",
    casos=[
      dict(rubro="Estética en Córdoba", nombre="NT Estética", cifra="354", texto="consultas por WhatsApp en 30 días", costo_label="Cada consulta le costó", costo=None),
      # Completar para mostrar: cifra de Amaec
      dict(rubro="Salud y estética en Córdoba", nombre="Amaec", cifra=None, texto="consultas para odontología en un mes", costo_label="Cada consulta le costó", costo=None),
    ],
    contacto_titulo="Contanos qué tratamientos ofrecés.",
    contacto_bajada="En una reunión de 30 minutos vemos tu agenda y te decimos cómo llenar los huecos.",
    tipo_label="¿Qué tipo de centro tenés?",
    tipos=["Centro de estética", "Consultorio odontológico", "Clínica o centro médico", "Kinesiología o rehabilitación", "Otro"],
  ),
  "muebles": dict(
    titulo_pagina="Mueblerías y amoblamientos",
    rubro="Mueblerías, fábricas de muebles y amoblamientos",
    palabra="a medida",
    h1="Vendé más muebles con anuncios que muestran lo que hacés.",
    bajada="Mostramos tus productos en Instagram, Facebook y Google a gente de tu zona que está por amueblar su casa u oficina. Te escriben por WhatsApp preguntando por un mueble concreto, con ganas de comprar.",
    problemas=[
      ("Muchos “me gusta”, pocas ventas", "Las publicaciones gustan, pero los que dan “me gusta” no son los que compran."),
      ("Mostrás todo y no sabés qué vende", "Subís todo el catálogo y la plata se reparte entre productos que nadie pregunta."),
      ("Preguntan el precio y no vuelven", "Llegan mensajes, pero muchos se pierden entre la consulta y la venta."),
    ],
    como_titulo="De la foto al mueble vendido.",
    como_bajada="Ponemos la plata en los productos que más se venden y te ayudamos a cerrar cada consulta.",
    pasos=[
      ("Anuncios por producto", "Elegimos tus muebles estrella y, con tus fotos y videos, armamos un anuncio para cada uno."),
      ("Llegamos a quien está amueblando", "Gente de tu zona que se mudó, está construyendo o busca muebles en este momento."),
      ("Nos quedamos con lo que funciona", "Medimos qué producto trae más mensajes y le damos más presupuesto. El resto, lo apagamos."),
      ("Te ayudamos a responder", "Te damos mensajes de WhatsApp para pasar de “¿precio?” a la venta."),
    ],
    casos_titulo="Lo que consiguen mueblerías como la tuya.",
    casos=[
      dict(rubro="Muebles de diseño en Córdoba", nombre="Castiza", cifra="149", texto="personas interesadas por mes", costo_label="Cada interesado le costó", costo=None),
      dict(rubro="Muebles de diseño en Córdoba", nombre="Castiza", cifra="96%", texto="de los mensajes vinieron de solo 4 productos: ahí pusimos la plata", costo_label=None, costo=None),
    ],
    contacto_titulo="Contanos qué fabricás o vendés.",
    contacto_bajada="En una reunión de 30 minutos vemos tu catálogo y te decimos qué productos conviene mostrar primero.",
    tipo_label="¿Qué tipo de negocio tenés?",
    tipos=["Mueblería", "Fábrica de muebles", "Amoblamientos a medida", "Diseño de interiores", "Otro"],
  ),
}

HEAD = """<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Zenda Digital — {titulo}</title>
<meta name="description" content="{desc}">
<link rel="icon" href="assets/logo-zenda.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Unbounded:wght@500;600;700&display=swap">
<link rel="stylesheet" href="style.css">
</head>
<body>
<a class="saltar" href="#contenido">Saltar al contenido</a>

<header class="encabezado">
  <div class="contenedor">
    <a href="index.html" aria-label="Zenda Digital, inicio"><img src="assets/logo-zenda-blanco.png" alt="Zenda Digital"></a>
    <nav class="nav" aria-label="Principal">
      <a href="index.html">Inicio</a>
      <a href="#resultados">Resultados</a>
      <a href="#como">Cómo trabajamos</a>
      <a class="boton boton-primario" href="#contacto">Hablemos</a>
    </nav>
  </div>
</header>
"""

PIE = """
<footer class="pie">
  <div class="contenedor">
    <div class="marca"><img src="assets/logo-zenda-blanco.png" alt="Zenda Digital"><span>© 2026 Zenda Digital. Salta, Argentina.</span></div>
    <nav aria-label="Rubros">
      <a href="inmobiliarias.html">Inmobiliarias</a>
      <a href="muebles.html">Muebles</a>
      <a href="salud.html">Salud y estética</a>
    </nav>
  </div>
</footer>

<script src="script.js"></script>
</body>
</html>
"""

def pagina(clave, d):
    o = [HEAD.format(titulo=E(d["titulo_pagina"]), desc=E(d["bajada"]))]
    o.append('<main id="contenido">\n')
    # hero
    o.append(f'''<section class="hero-rubro oscuro">
  <div class="anillo-fondo" aria-hidden="true"></div>
  <span class="palabra" aria-hidden="true">{E(d["palabra"])}</span>
  <div class="contenedor">
    <p class="miga"><a href="index.html">Zenda Digital</a> / {E(d["rubro"])}</p>
    <h1 class="titulo-xl">{E(d["h1"])}</h1>
    <p class="bajada">{E(d["bajada"])}</p>
    <div class="acciones">
      <a class="boton boton-primario" href="#contacto">Quiero una reunión sin cargo</a>
      <a class="boton boton-secundario" href="#resultados">Ver resultados</a>
    </div>
  </div>
</section>
''')
    # problemas
    o.append('''<section class="seccion problemas">
  <div class="contenedor">
    <div class="seccion-cabeza"><h2 class="titulo-l">¿Te pasa esto?</h2></div>
    <ul class="lista-problemas">
''')
    for t, p in d["problemas"]:
        o.append(f'      <li><h3>{E(t)}</h3><p>{E(p)}</p></li>\n')
    o.append('    </ul>\n  </div>\n</section>\n')
    # cómo
    o.append(f'''<section class="seccion recorrido" id="como">
  <div class="contenedor">
    <div class="seccion-cabeza">
      <p class="antetitulo">Cómo trabajamos</p>
      <h2 class="titulo-l">{E(d["como_titulo"])}</h2>
      <p class="bajada">{E(d["como_bajada"])}</p>
    </div>
    <ol class="pasos pasos-4">
''')
    for i, (t, p) in enumerate(d["pasos"], 1):
        o.append(f'      <li class="paso"><span class="nodo">{i}</span><h3>{E(t)}</h3><p>{E(p)}</p></li>\n')
    o.append('    </ol>\n  </div>\n</section>\n')
    # casos
    o.append(f'''<section class="seccion casos-rubro oscuro" id="resultados">
  <div class="contenedor">
    <div class="seccion-cabeza">
      <p class="antetitulo">Resultados</p>
      <h2 class="titulo-l">{E(d["casos_titulo"])}</h2>
      <p class="bajada">Cuántas consultas recibieron y cuánto les costó cada una.</p>
    </div>
    <div class="lista-casos">
''')
    for c in d["casos"]:
        if not c["cifra"]:
            continue
        costo = ""
        if c["costo_label"] and c["costo"]:
            costo = f'<p class="costo-caso">{E(c["costo_label"])}<b>{E(c["costo"])}</b></p>'
        o.append(f'''      <article class="caso-rubro">
        <p class="rubro">{E(c["rubro"])}</p>
        <h3>{E(c["nombre"])}</h3>
        <p class="cifra">{E(c["cifra"])}</p>
        <p>{E(c["texto"])}</p>
        {costo}
      </article>
''')
    o.append('    </div>\n  </div>\n</section>\n')
    # qué necesitás
    o.append('''<section class="seccion problemas">
  <div class="contenedor">
    <div class="seccion-cabeza"><h2 class="titulo-l">Qué necesitás para arrancar</h2></div>
    <ul class="lista-problemas">
''')
    for t, p in COMUN_NECESITAS:
        o.append(f'      <li><h3>{E(t)}</h3><p>{E(p)}</p></li>\n')
    o.append('    </ul>\n  </div>\n</section>\n')
    # contacto
    opciones = "".join(f"<option>{E(t)}</option>" for t in d["tipos"])
    o.append(f'''<section class="seccion contacto oscuro" id="contacto">
  <div class="contenedor">
    <div>
      <p class="antetitulo">Reunión sin cargo</p>
      <h2 class="titulo-l">{E(d["contacto_titulo"])}</h2>
      <p class="bajada">{E(d["contacto_bajada"])}</p>
      <a class="whatsapp" data-whatsapp href="#" target="_blank" rel="noopener">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20 12a8 8 0 0 1-11.8 7L4 20l1.1-4A8 8 0 1 1 20 12Z"/></svg>
        O escribinos directo por WhatsApp
      </a>
    </div>
    <form class="formulario" data-saludo="Hola Zenda, vengo de la página de {E(d["titulo_pagina"].lower())}.">
      <label>Nombre y empresa <span class="requerido">(obligatorio)</span><input name="nombre" data-etiqueta="Nombre y empresa" required autocomplete="organization"></label>
      <label>{E(d["tipo_label"])}<select name="tipo" data-etiqueta="{E(d["tipo_label"].strip("¿?"))}">{opciones}</select></label>
      <label>Contanos en una línea qué necesitás<input name="mensaje" data-etiqueta="Lo que necesito"></label>
      <button class="boton boton-primario" type="submit">Escribirles por WhatsApp</button>
      <p class="aviso" role="status"></p>
    </form>
  </div>
</section>
''')
    o.append('</main>\n')
    o.append(PIE)
    return "".join(o)

for clave, d in PAGINAS.items():
    with open(f"{clave}.html", "w", encoding="utf-8") as f:
        f.write(pagina(clave, d))
    print("ok", clave)
