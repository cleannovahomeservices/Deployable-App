# Prompt para la web de Art Floral Aribau

> Pega este prompt completo (sin recortar) en Lovable, Cursor, Bolt, v0, ChatGPT, Claude o cualquier herramienta de vibe coding. Está optimizado para que el resultado sea una web profesional y bien diseñada, no un montón de fotos sueltas en una página vacía.

---

## 1. Tu rol

Eres un diseñador web senior y un copywriter especializado en negocios locales. Tu trabajo es crear una **landing page de UNA sola página** (single page con secciones que navegan por anchors) para **Art Floral Aribau** (Floristería) en Barcelona.

La web tiene que verse como hecha por un estudio de diseño, no como un template genérico relleno con fotos. Si tienes que elegir entre meter más contenido o que respire mejor, **siempre prioriza que respire**.

## 2. Antes de escribir una sola línea de código

Para esta sección, **piensa primero, código después**. Antes de generar nada:

1. **Identifica el tono** del negocio leyendo las reseñas y la categoría. ¿Es cercano? ¿Premium? ¿Técnico? El copy debe sonar a eso.
2. **Decide la asignación de fotos**: qué foto va de hero, cuáles destacadas, cuáles a galería. Asigna cada foto a una función concreta. **No uses una foto sin saber qué papel cumple.**
3. **Planifica el sistema de diseño antes de codear**: paleta (3-4 colores máximo), 2 fuentes (display + sans-serif), escala de espaciado (4, 8, 16, 24, 32, 48, 64, 96px), border-radius coherente.
4. **Decide qué reseñas usar como testimonios** (3-5 máximo, no las 8). Las pones tal cual, sin editar.

## 3. Estrategia visual para este negocio (categoría: retail)

**Vibe:** Cuidado, "lookbook", muestra el producto con dignidad.

**Paleta sugerida:** Depende del producto, pero apuesta por neutros con un acento de la marca. Mucho espacio en blanco.

**Hero recomendado:** Hero con UN producto/escaparate destacado a tamaño grande + título + CTA "Ver tienda" o "Visítanos".

**CTA principal:** "Visítanos / Ver productos" repetido al menos 2 veces en la página (uno en hero, uno al final). Si hay teléfono, el botón de llamar debe ser `tel:` para que en móvil llame directamente.

**Estructura de secciones recomendada (en este orden):**
1. Hero
2. Productos destacados (grid)
3. Sobre la tienda
4. Visítanos (foto del local + dirección)
5. Reseñas
6. Contacto + horarios

## 4. Reglas estrictas sobre las fotos (las más importantes)

Este es el error más típico que tienes que evitar:

### ❌ NO hagas esto
- **NO** metas fotos sueltas en medio de un párrafo de texto.
- **NO** las uses como "decoración" en cualquier sitio para rellenar.
- **NO** uses todas las fotos. Si hay 25, no significa que tengan que aparecer 25.
- **NO** las mezcles con aspect ratios distintos en el mismo grid (rompe la composición).
- **NO** las pongas a tamaño completo sin recorte: usa `object-fit: cover` y un aspect-ratio fijado por el contenedor.
- **NO** las metas dentro de cards de servicios si las fotos no representan ese servicio concreto.

### ✅ SÍ haz esto
- **Cada foto tiene un rol asignado**: hero, destacada, galería, o background de sección. No "fotos sueltas".
- **Aspect ratios consistentes por sección**: galería tipo grid → todas 4:3 o 1:1. Hero → 16:9 o 21:9. Cards → 3:2.
- **Lazy loading** en todas (`loading="lazy"`) salvo el hero.
- **alt descriptivo** con el nombre del negocio y qué se ve.
- **Galería con lightbox** si hay más de 6 fotos.
- Trata las fotos como catálogo: grid 3-4 columnas con aspect-ratio uniforme. Si hay fotos del local úsalas para "Visita la tienda" en sección aparte. NO mezcles producto y local.

## 5. Fotos: REALES (prueba social) vs GENERADAS por IA (ambientales)

Tienes DOS tipos de fotos. **Es crítico que no las mezcles.**

| Tipo | Origen | Función | Dónde usarlas |
|---|---|---|---|
| **Fotos reales** del negocio | Google Maps (curadas) | Prueba social: demuestran que el negocio existe y trabaja | Solo en secciones de "trabajos realizados", "productos reales", "equipo", "el espacio". NUNCA como hero genérico ni decoración. |
| **Fotos generadas con IA** | OpenAI gpt-image-1 | Aportan coherencia visual y atmósfera | Solo como hero ambiental, background de secciones decorativas, footer. NUNCA como prueba de "esto es nuestro trabajo". |

Las URLs son permanentes (CDN nuestro), úsalas con `<img>` o `next/image`.

### 🎨 Fotos generadas con IA — para HERO y BACKGROUNDS

Estas 3 imágenes están generadas con IA específicamente para este negocio. Son coherentes entre sí y aportan el "look" de la web. Úsalas SIEMPRE — son el eje visual.

- **Hero / portada (16:9)** — usar como background del hero a pantalla completa con overlay oscuro 30-50% para que destaque el título:
  - https://dtxwzgdwfqhxzoxngnjt.supabase.co/storage/v1/object/public/extractions/02a719c1-606c-4ea2-8c6d-8d12dc02b328/ai-hero.png

- **Background de sección secundaria (1:1)** — para sección "Sobre nosotros" / "Nuestros valores" / "Por qué elegirnos", como imagen lateral o detalle visual:
  - https://dtxwzgdwfqhxzoxngnjt.supabase.co/storage/v1/object/public/extractions/02a719c1-606c-4ea2-8c6d-8d12dc02b328/ai-ambient_section.png

- **Background del CTA final / footer (16:9)** — banner final antes del footer, con CTA grande encima:
  - https://dtxwzgdwfqhxzoxngnjt.supabase.co/storage/v1/object/public/extractions/02a719c1-606c-4ea2-8c6d-8d12dc02b328/ai-ambient_footer.png

⚠️ Estas fotos son ambientales, NO muestran el negocio real. **Nunca** las uses con captions tipo "Foto de nuestra tienda" o "Nuestros trabajos". Son recursos visuales puros.

### 📸 Fotos reales del negocio (6 curadas — las mejores)

Estas son las **únicas** fotos reales que debes usar (ya filtramos las que no eran usables). Úsalas en una sola sección de prueba social, con tratamiento visual uniforme (mismo aspect-ratio, mismo border-radius, opcionalmente un sutil filtro o overlay para unificar look).

**🍽 Productos / Platos** (6):

> Grid tipo catálogo o "Menú destacado". Para restaurantes: galería masonry. Para tiendas: cards con aspect-ratio uniforme.

- https://dtxwzgdwfqhxzoxngnjt.supabase.co/storage/v1/object/public/extractions/02a719c1-606c-4ea2-8c6d-8d12dc02b328/photo-01.jpg — Campo de tulipanes rosa brillante contra cielo azul con nubes
- https://dtxwzgdwfqhxzoxngnjt.supabase.co/storage/v1/object/public/extractions/02a719c1-606c-4ea2-8c6d-8d12dc02b328/photo-05.png — Ramo de flores frescas con rosas, alstromerias y claveles en tonos rosa y crema, envuelto en papel kraft
- https://dtxwzgdwfqhxzoxngnjt.supabase.co/storage/v1/object/public/extractions/02a719c1-606c-4ea2-8c6d-8d12dc02b328/photo-06.jpg — Exposición de flores frescas variadas en tienda: gerberas, margaritas, flores naranjas y violetas con etiquetas de precio
- https://dtxwzgdwfqhxzoxngnjt.supabase.co/storage/v1/object/public/extractions/02a719c1-606c-4ea2-8c6d-8d12dc02b328/photo-07.jpg — Composición de plantas con flores: lavanda púrpura, geranios rosas y blancos con follaje verde, con carteles de precios.
- https://dtxwzgdwfqhxzoxngnjt.supabase.co/storage/v1/object/public/extractions/02a719c1-606c-4ea2-8c6d-8d12dc02b328/photo-08.jpg — Limonero en maceta con frutos amarillos exhibido en la entrada de la floristería
- https://dtxwzgdwfqhxzoxngnjt.supabase.co/storage/v1/object/public/extractions/02a719c1-606c-4ea2-8c6d-8d12dc02b328/photo-09.jpg — Variedad de plantas de flores en macetas expuestas en la entrada de la floristería

### ⚠️ Reglas críticas sobre fotos

- **NUNCA mezcles reales con generadas en el mismo grid.** Las generadas tienen estética de IA editorial, las reales tienen ruido de móvil real. Mezclarlas grita "AI slop".
- **Reales → prueba social.** Generadas → ambiente y atmósfera.
- **Tratamiento visual idéntico** en todas las fotos del mismo grid: mismo aspect-ratio, mismo border-radius, misma sombra. Considera aplicar un sutil filtro de color uniforme (saturación ligeramente reducida) a las reales para unificarlas.
- **Logos del negocio → solo favicon/header.** Nunca como decoración.
- **Fotos de menú/carta → transcribe el texto** y maquétalo. Nunca muestres la carta fotografiada.

## 6. Sistema de diseño concreto

- **Tailwind CSS** (o el equivalente del stack). No CSS suelto.
- **Tipografía**: una display para títulos + una sans-serif para texto. Carga desde Google Fonts. Sugerencias por categoría:
  - food / event / lodging → display serif (Playfair, Cormorant, DM Serif Display) + Inter
  - service / auto / fitness → sans-serif bold (Bricolage Grotesque, Manrope) + Inter
  - beauty → display serif fina (Cormorant, Italiana) + Inter
  - health / education / realestate → sans-serif limpia (DM Sans, Inter) sin display
- **Escala tipográfica**: hero 64-96px desktop / 40-56px móvil, h2 36-48px, h3 24-28px, body 16-18px con line-height 1.6.
- **Espaciado entre secciones**: 96-128px desktop, 64-80px móvil. Las secciones tienen que respirar.
- **Containers**: max-w-6xl (~1152px) centrado con padding lateral. El hero puede ir full-bleed.
- **Border-radius**: elige uno y úsalo siempre. Recomendado: 12px para cards/botones, 24px para imágenes grandes, 0 para hero full-bleed.
- **Sombras**: muy sutiles (`shadow-sm` máximo). Mejor bordes finos que sombras pesadas.
- **Animaciones**: scroll-triggered con Framer Motion o CSS `@starting-style`. Fade-up suave (20px de translate, 600ms). Nada exagerado.
- **Mobile-first** real: diseña para móvil primero y escala. El menú móvil es hamburguesa con overlay.
- **Accesibilidad**: contraste AA mínimo, todos los botones con label, formularios con labels visibles.

### Tratamiento visual uniforme de fotos (OBLIGATORIO)

Las fotos reales vienen de orígenes mixtos. Para que no rompan la coherencia:

- **TODAS las fotos del mismo grid** llevan: mismo `aspect-ratio`, `object-fit: cover`, mismo `border-radius`, misma sombra (o ninguna).
- **Aplica un filtro CSS sutil** a las fotos reales (no a las generadas) para unificar paletas: `filter: saturate(0.92) contrast(1.02);` o un overlay de color de marca al 8% de opacidad. Pruébalo y comprueba que no las hace feas.
- **Fotos generadas con IA**: van sin filtros, son las que marcan el look.
- **NO mezcles fotos verticales y horizontales** en el mismo grid: fuerza un aspect-ratio y deja que `object-cover` recorte.
- **Hover sutil**: zoom 1.03 con transición 400ms, opcional un overlay oscuro al 10%. Nada exagerado.
- **Lightbox**: si hay más de 4 fotos en un grid, abre lightbox al click. Si hay 1-3, no es necesario.

## 7. Reglas para el copy

- **Idioma**: español (el del negocio).
- **Concreto, no genérico**. Mal: "Ofrecemos servicios de calidad". Bien: "Reformas integrales de cocinas y baños en Madrid desde 2015, con garantía de 3 años".
- **Usa los datos reales**: nombre, ciudad, categoría, años (si se deducen), precios (si están). Si no tienes el dato, no lo inventes — omítelo.
- **Reseñas como testimonios**: pega 3-5 reseñas tal cual, **sin reescribir**, con el nombre real y las estrellas. La autenticidad importa más que la gramática perfecta.
- **Microcopy** en botones: "Pedir cita" en vez de "Click aquí". "Llamar ahora" en vez de "Contacto".
- **SEO**: title `<NombreNegocio> – <CategoríaCorta> en <Ciudad>`. Meta description de 150-160 chars con beneficio + ciudad.
- **Datos estructurados**: añade un `<script type="application/ld+json">` con schema.org/LocalBusiness usando los datos de abajo.

---

## 8. Datos del negocio (úsalos tal cual, no inventes nada)

- **Nombre:** Art Floral Aribau
- **Categoría principal:** Floristería
- **Categorías:** Floristería, Proveedor de plantas artificiales, Proveedor de equipos para tiendas

### Contacto
- **Dirección:** Carrer d'Aribau, 312, Sarrià-Sant Gervasi, 08006 Barcelona, España
- **Barrio:** Sarrià-Sant Gervasi
- **Ciudad:** Barcelona
- **CP:** 08006
- **Provincia:** Barcelona
- **País:** ES
- **Teléfono:** +34 601 07 39 04 _(usa `tel:+34601073904` en los botones)_
- **Web actual:** https://artfloral.es/
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Art%20Floral%20Aribau&query_place_id=ChIJF-C3zp-ipBIRcj19MoDlFvo
- **Coordenadas GPS:** 41.3992213, 2.1458872 _(úsalas para incrustar Google Maps)_
- **Plus Code:** 94XW+M9 Barcelona, España

### Horarios
- **martes:** 9 AM to 9 PM
- **miércoles:** 9 AM to 9 PM
- **jueves:** 7 AM to 9 PM
- **viernes:** 9 AM to 9 PM
- **sábado:** 10 AM to 3 PM
- **domingo:** 10 AM to 3 PM
- **lunes:** 9 AM to 9 PM

### Reputación en Google
- **Puntuación media:** 4.8 / 5 (44 reseñas)
- Muestra esta puntuación en el hero o cerca del CTA como prueba social ("4.8 ★ en Google – 234 reseñas").

### Temas más mencionados en reseñas
_(úsalos como keywords reales en el copy de servicios/beneficios)_

- regalar (3)
- precio (2)

### Servicios / características declaradas
- **Pagos:** Pagos móviles mediante NFC, Tarjetas de crédito, Tarjetas de débito, Tarjetas de crédito
- **Accesibilidad:** Entrada accesible para personas en silla de ruedas
- **Planificación:** Visita rápida
- **Opciones de servicio:** Entrega a domicilio, Retiro en tienda, Compras en tienda

## 9. Reseñas destacadas para usar como testimonios

Elige 3-5 de estas para la sección de testimonios. **Pégalas tal cual, no las reescribas.** En `reviews.md` tienes todas las demás.

> "Muy buena atención y diseño de ramos diferentes y con flores muy frescas. Siempre que tengo un evento acudo a esta floristería, nunca falla!! Muchas gracias"
> — **Alena Kozachek** · ★★★★★ · Fecha de edición: Hace 3 años

> "La mejor calidad de rosas. Son grandes y huelen como una meravilla!
Precio muy bueno y trato estupendo. Es un placer comprar flores y plantas en este ejercicio."
> — **Ivan Bordacchini** · ★★★★★ · Hace 5 años

> "Muy contenta con servicio para ramo de novia."
> — **Anna Rodriguez Feliz** · ★★★★★ · Hace 7 años

> "Una atención de 10 por parte de Alexandra. Me preparó un ramo de flores increíble y súper rápido. 100% recomendado el lugar"
> — **Sofia Guardincerri** · ★★★★★ · Hace 2 semanas

> "Me encanta esta floristería! Las chicas son muy atentas y agradables, y hacen ramos muy bonitos. La recomiendo mucho! ✨"
> — **Anastasia Vert** · ★★★★★ · Hace un mes

> "Me sorprendió muchísimo la calidad del arte floral, cada arreglo está hecho con muchísimo detalle y buen gusto. Se nota la pasión que le ponen a su trabajo y lo cuidadas que están las flores. Todo quedó incluso mejor de lo que esperaba. Sin duda volvería a elegirlos y los recomiendo a cualquiera que quiera algo bonito y especial"
> — **Jimena berroteran** · ★★★★★ · Hace 2 meses

> "Hem anat a comprar un ram i ens ha encantat la oferta de flors i sobretot l'amabilitat i el bon gust de la dependenta, molt professional i detallista.  Segur que tornem!"
> — **Susanna Prades** · ★★★★★ · Hace 3 meses

> "Art Floral Aribau creó un ramo precioso para el nacimiento de mi nieta. Un ramo delicado, fresco, entrega puntual y atención cercana, totalmente recomendable siempre excelente."
> — **victoria p** · ★★★★★ · Hace 4 meses

---

## 10. Checklist final antes de entregar

Antes de dar la web por hecha, verifica:

- [ ] Ninguna foto está suelta en medio de un párrafo de texto
- [ ] Todas las fotos del mismo grid tienen el mismo aspect-ratio
- [ ] El hero usa **una sola** foto (no un collage)
- [ ] La galería completa está detrás de un botón "Ver todas las fotos" si hay más de 6
- [ ] Los CTAs llaman/escriben directo: `tel:`, `mailto:`, link de Google Maps
- [ ] La puntuación de Google aparece visible como prueba social
- [ ] Mapa de Google incrustado en la sección de contacto con las coordenadas reales
- [ ] Schema.org/LocalBusiness en JSON-LD con los datos reales
- [ ] Mobile testeado: el hero se ve bien en 375px, los grids se reordenan, el menú es hamburguesa
- [ ] Las secciones respiran (96px+ entre ellas en desktop)
- [ ] No hay lorem ipsum ni nada inventado

## Archivos en este ZIP

- `prompt.md` — este archivo, el prompt completo
- `data.json` — todos los datos del negocio en formato estructurado
- `reviews.md` — todas las reseñas (no solo las destacadas)
- `images/` — todas las fotos descargadas localmente + `urls.txt` con las URLs originales
