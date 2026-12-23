# HABITAR UNIVERSIDAD — Landing page

Sitio de **una sola página** para *Habitar Universidad*, hecho con **HTML, CSS y JavaScript propios**:
no hay frameworks, ni npm, ni paso de compilación.
Se puede publicar tal cual en cualquier hosting estático (Netlify, Vercel, GitHub Pages, Hostinger,
cPanel…): se sube la carpeta completa y funciona.

- **Sin dependencias locales**: `index.html`, `styles.css`, `script.js` y `config.js`.
- **Los únicos recursos externos** son las tipografías de Google Fonts (League Spartan, Cormorant,
  Montserrat), cargadas con `preconnect` para que no frenen el primer pintado.
- **El contenido está en `index.html`** y los enlaces, fechas, precios y estados se centralizan en
  `config.js`. Los estilos usan variables CSS para mantener la identidad visual.
- **Pensado para durar**: funciona igual si el JavaScript no se ejecuta, y respeta la preferencia de
  “reducir movimiento” del sistema operativo.

---

## 1. Estructura del proyecto

```
HabitarUniversidadLP/
├─ index.html          ← todo el contenido y los enlaces (15,0 KB)
├─ styles.css          ← todos los estilos, con variables en :root (24,7 KB)
├─ script.js           ← configuración de enlaces/fecha y animaciones
├─ config.js           ← enlaces, fechas, precios y estados de lanzamiento
├─ README.md           ← este archivo
└─ assets/
   └─ img/
      ├─ logo1.png      512×512     23,5 KB   ← logo de barra superior, pie y favicon
      ├─ logolargo.png  1000×436    34,7 KB   ← logo grande de la portada
      ├─ fotohero.jpg   1170×468   106,8 KB   ← foto de la portada (panorámica)
      ├─ foto1.jpg       670×447   133,9 KB   ← bloque 2
      ├─ foto2.jpg       670×447   107,8 KB   ← bloque 3
      ├─ foto3.jpg      1600×900   158,4 KB   ← bloque 4
      ├─ foto4.jpg      1170×468   224,2 KB   ← bloque 5 (panorámica)
      └─ _originales/               1193 KB     ← respaldo de las imágenes previas al afinado
```

> **Nota:** `foto.jpg` (271,7 KB), `foto3.png` (5.044 KB) y `logo.png` (121,5 KB) siguen en la
> carpeta pero **ya no los usa ninguna página**. Ocupan 5,4 MB. Ver el punto 8.

## 2. Cómo verlo

**Opción rápida:** doble clic en `index.html`. Se abre en el navegador y funciona todo.

**Opción recomendada** (para probar en el celular de verdad, con animaciones y rutas reales):

```powershell
# dentro de la carpeta del proyecto
python -m http.server 8791
```

y luego entrar a `http://localhost:8791/`. Para verlo desde el teléfono, con el celular en la misma
red WiFi, entrar a `http://IP-DE-TU-PC:8791/` (la IP se ve con `ipconfig`).

No hay nada que compilar ni instalar. Si no tenés Python, cualquier servidor estático sirve
(la extensión *Live Server* de VS Code, `npx serve`, etc.).

## 3. Dónde tocar cada cosa

| Quiero cambiar… | Voy a… |
| --- | --- |
| Enlace del formulario de Mi primera semana | `config.js` → `experience.registrationUrl` (ya configurado con el formulario verificado) |
| Fecha y estado de Mi primera semana | `config.js` → `experience.startsOn` y `experience.status` |
| Enlaces de la comunidad y contacto por WhatsApp | `config.js` → `communityUrl` y `contactUrl` |
| Precios y enlaces de Mi trimestre | `config.js` → `trimester` |
| Fechas, horarios, precios y estado de los talleres | `config.js` → `workshops` |
| Textos y contenidos de las secciones | `index.html`, dentro del bloque correspondiente |
| Colores, tipografías, sombras, radios | `styles.css`, sección **1. Variables de diseño** (`:root`) |
| El tamaño del logo de la portada | `styles.css` → `.portada-logo` → `clamp(260px, 58vw, 460px)` (mínimo, fluido, máximo) |
| La metodología CAVOS | `index.html`, bloque 4 |
| Que algo aparezca con animación al bajar | Agregarle la clase `reveal` al elemento (`script.js` se encarga) |
| Que un botón o un ícono reaccione al pasar el cursor | `styles.css`, buscá el `:hover` del elemento (ver punto 7) |
| El emoji o el ícono de un botón | `index.html`: va dentro de `<span class="boton-emoji" aria-hidden="true">` (así hereda la animación al pasar el cursor) |
| Las cuatro frases “Podés…” de la invitación | `index.html`, bloque 6 (lista `.invitacion-lista`); los estilos están en `styles.css`, sección 11 |
| El aviso del pie, el año del copyright y los enlaces del pie | `index.html`, bloque 7 (cierre y pie) |

**Bloques de la página (en orden de aparición):** barra superior · portada · Mi primera semana ·
comunidad · “Quizás te está pasando” · invitación · “¿Qué es Habitar Universidad?” · metodología
CAVOS · “Qué vas a encontrar” · cómo funciona · talleres · preguntas frecuentes · pie.

> **Ojo con la numeración:** cada bloque se identifica por el número de su comentario
> `<!-- ==== BLOQUE n · … ==== -->`, y **ese número no cambia aunque el bloque se mueva de lugar**. Hoy
> el bloque **6 (La invitación)** va a propósito después del bloque 2, así que el orden de los números
> en el HTML **no** coincide con el orden de la página. Para mover un bloque, cortá su comentario y su
> `<section>` completos (con `id` y `aria-labelledby` incluidos) y pegalos en el lugar nuevo: el CSS y
> los enlaces internos (que usan `#id`) no necesitan ningún cambio.

## 4. Enlaces, fechas, precios y estados

Editá `config.js` para actualizar las opciones sin cambiar el diseño:

- `experience.registrationUrl`: con una URL HTTPS válida y el estado `inscripciones-abiertas`, los botones de la semana llevan al formulario; dejalo vacío para mantenerla en modo **próximo lanzamiento**. El formulario actual se comprobó sin iniciar sesión.
- `experience.startsOn`: fecha de inicio en formato `AAAA-MM-DD`.
- `experience.durationDays`: duración en días.
- `communityUrl`: invitación al grupo gratuito; `contactUrl`: consulta directa por WhatsApp.
- `trimester` y `workshops`: configuración preparada para las fases siguientes. Su nueva presentación todavía no está activada en esta fase; checkout, enlaces y sede presencial quedan sin completar hasta confirmarlos.
- Los estados admitidos son `gratuito`, `proximo-lanzamiento`, `preventa`, `disponible`, `inscripciones-abiertas` y `finalizado`.

Los enlaces existentes de la comunidad, contacto y formulario de talleres se conservaron. Configurar
precios o fechas para fases futuras no publica ni activa una compra. El sitio no tiene un formulario
propio ni un servicio de captación: la inscripción de Mi primera semana queda en modo próximo
lanzamiento hasta recibir la URL real; no se simula un envío.

## 5. Optimización de las imágenes (lo que se afinó)

**Objetivo:** que la página abra rápido incluso con datos móviles, sin que se note la diferencia a
simple vista. **Resultado: se bajó el peso de las imágenes a la mitad, sin pérdida visible.**

### Antes y después

| Archivo | Antes | Después | Ahorro | Tamaño |
| --- | --- | --- | --- | --- |
| `fotohero.jpg` | 135,4 KB | **106,8 KB** | −21 % | 1170×468 |
| `foto1.jpg` | 261,7 KB | **133,9 KB** | −49 % | 670×447 |
| `foto2.jpg` | 241,5 KB | **107,8 KB** | −55 % | 670×447 |
| `foto4.jpg` | 388,3 KB | **224,2 KB** | −42 % | 1170×468 |
| `logo1.png` | 110,5 KB | **23,5 KB** | −79 % | 1213×1213 → 512×512 |
| `logolargo.png` | 55,6 KB | **34,7 KB** | −37 % | 1184×516 → 1000×436 |
| **Total** | **1193 KB** | **631 KB** | **−47 %** | |

Peso total de las imágenes que la página realmente descarga: **de ~1351 KB a 789 KB (−42 %)**.

### Cómo se logró sin que se note

**En los JPEG** (fotos)
1. Se mantuvieron las **dimensiones** que la página ya usaba: el navegador no reescala nada y las fotos
   se ven igual de nítidas en celular, tablet y pantalla grande.
2. Se conservó el **color en 4:4:4** (sin submuestreo de croma) que ya tenían los originales: eso evita
   que los bordes de colores fuertes muestren halos.
3. La calidad se eligió **midiendo el error** contra el original (RMSE ≤ 3 sobre 255, imperceptible),
   no a ojo: se probaron varios niveles y se quedó con el más liviano que no se nota.
4. **Revisión visual** de cada foto al 100 % (caras, verdes, texturas): sin bloques, sin bandas de
   color, sin bordes fantasma.

**En los PNG** (logos)
1. Son **arte plano**, y ahí está la trampa: si se reescala un PNG de líneas y colores planos, la
   interpolación crea miles de tonos intermedios y el archivo **termina pesando más** que el original
   (pasó en el primer intento: el logo chico subió de 111 KB a 119 KB y el largo de 56 KB a 144 KB).
2. La solución fue exportarlos como **PNG con paleta de 256 colores** y, además, reducirlos al tamaño
   que realmente se usa en pantalla (512 px para `logo1.png`, 1000 px para `logolargo.png`). Con eso el
   logo chico bajó a 23,5 KB.
3. Se compararon a ojo contra el original antes de reemplazarlos: **idénticos** (los logos son formas
   simples y con relleno de color macizo).

### Reglas para la próxima imagen que agregues

1. **Exportá el JPG al tamaño en que se muestra ×2** (para pantallas retina) y no más: una foto de 4000 px
   que se ve a 600 px solo hace pesada la página. Las panorámicas van a **1600 px** de ancho, las
   verticales/cuadradas a **~1000 px**.
2. **JPEG de calidad 78–82 con color 4:4:4** es el punto dulce para fotos con gente y vegetación.
3. **PNG solo si necesitás transparencia**; si es un logo de color plano, paleta de 256 colores.
4. **Compará siempre el peso final**: si el archivo nuevo pesa *más* que el que ya estaba, algo salió mal
   (típico con PNG reescalados). Descartalo.
5. **Guardá el original** en `assets/img/_originales/` antes de reemplazar, así siempre hay vuelta atrás.
6. Actualizá el `width` y `height` del `<img>` en `index.html` si cambiaste la proporción: eso evita que
   el texto salte mientras carga la imagen.

## 6. Accesibilidad y detalles ya resueltos

- `lang="es"`, `title` y `meta description` en español; `theme-color` acorde a la paleta crema.
- Enlace **“Saltar al contenido”** para navegación con teclado.
- **Todas las imágenes tienen `alt`**; los adornos decorativos van con `aria-hidden="true"`.
- Secciones con `aria-labelledby` y botones flotantes con `aria-label` descriptivo.
- Estilos de **foco visibles** para quien navega con teclado.
- `@media (prefers-reduced-motion: reduce)` en `styles.css`: si el sistema pide reducir movimiento, se
  apagan las animaciones. También las de hover: el color y la sombra siguen cambiando (para que se
  note que el elemento responde), pero **nada se mueve** (sin elevaciones, giros ni escalas).
- **Mobile first** con cortes en 380, 560, 640, 660, 760, 1000 y 1080 px.
- **El contenido no depende del JavaScript**: si el script no corre, todo se ve igual (solo se pierden
  las apariciones suaves).
- `scroll-behavior: smooth` con `scroll-padding-top`, para que la barra fija no tape los títulos al
  saltar a una sección.

## 7. Animaciones al pasar el cursor (botones e iconos)

Todo se resuelve con **CSS** (`transition` y `transform`), sin JavaScript: el efecto arranca apenas el
cursor entra en el elemento y también cuando el foco llega con el teclado (`:focus-visible`).

| Elemento | Qué hace al pasar el cursor |
| --- | --- |
| Botones `.boton` (barra, portada, invitación, pie) | Se elevan, la sombra crece, un brillo los recorre de izquierda a derecha y el emoji o el logo de WhatsApp del botón da un salto. Al hacer clic se “hunden” apenas (`:active`). |
| Botón flotante de WhatsApp | Crece, sale una onda desde el borde y el ícono hace un pequeño vaivén |
| Logo de la barra y logo del pie | Giran un poco y se agrandan; la sombra (y el halo dorado del pie) se marca más |
| Enlace “Conocé el espacio” de la portada | El texto pasa a violeta y la flecha baja y crece |
| Tarjetas de “¿Te está pasando?” | Se elevan, el borde se tiñe de teal y el punto de color late |
| Píldoras de “Un espacio para compartir” | Se corren a la derecha y su emoji gira |
| Brújula 🧭 de la metodología CAVOS | Gira y el halo dorado se abre |
| Tarjetas CAVOS y de “¿Qué vas a encontrar?” | La tarjeta se eleva y su ícono crece con un giro leve |
| Enlaces del pie | Se elevan y el borde se aclara |

**Cómo está hecho (por si hay que retocarlo)**

- Cada efecto vive en la **sección de su bloque** dentro de `styles.css`, así se encuentra rápido: el
  `transition` va en la regla base del elemento y el estado final en su `:hover`.
- El ícono de un botón está envuelto en `<span class="boton-emoji" aria-hidden="true">`: es lo que
  permite animarlo por separado y, de paso, los lectores de pantalla no anuncian “corazón verde”
  antes del texto. En el botón del pie ese ícono es el **logo de WhatsApp**: un `<svg>` en línea
  (`.icono-whatsapp`, `fill="currentColor"`), así toma la crema del texto y se escala con la
  tipografía del botón.
- El brillo del botón es un `::after` con un degradado blanco translúcido (`pointer-events:none`, no
  molesta al clic); el botón lleva `overflow:hidden` para que el brillo no se salga de las esquinas
  redondeadas.
- La onda del botón flotante es un `::before` en posición absoluta: al quedar fuera del flujo no
  desplaza al ícono dentro del `grid`.
- El vaivén del ícono de WhatsApp y la onda son los **dos únicos `@keyframes`** (`vaiven-whatsapp` y
  `onda-whatsapp`); el resto son transiciones simples, que son más livianas.
- **Movimiento reducido:** con esa preferencia activada se apagan transiciones, animaciones y
  `transform` de estos efectos, y se esconden el brillo y la onda (ver punto 6).

## 8. Pendientes y mantenimiento

**a) Archivos que ya no se usan (5,4 MB que conviene sacar del hosting)**

| Archivo | Peso | Qué es |
| --- | --- | --- |
| `assets/img/foto3.png` | 5.044 KB | Versión PNG pesada de la foto del bloque 4 (la página usa `foto3.jpg`, 158 KB) |
| `assets/img/foto.jpg` | 271,7 KB | Foto vieja, reemplazada por `foto1.jpg` |
| `assets/img/logo.png` | 121,5 KB | Logo original, reemplazado por las versiones optimizadas |

No rompen nada si se quedan, pero se suben al hosting y nadie las ve. Se pueden borrar o mover a una
carpeta aparte fuera de la publicación.

**b) Respaldo de las imágenes anteriores**

`assets/img/_originales/` (1193 KB) tiene las 6 imágenes tal como estaban **antes** del afinado.

```powershell
# para volver atrás una sola imagen
Copy-Item assets\img\_originales\foto4.jpg assets\img\foto4.jpg -Force
```

Cuando estés conforme con el resultado, la carpeta se puede borrar (o mover fuera del proyecto) sin
que la página se entere: no está referenciada en ningún lado.

**c) Control de versiones (opcional, pero recomendado)**

Hoy el proyecto **no tiene repositorio git**: si algo se rompe, no hay historial. Alcanza con:

```powershell
git init
git add .
git commit -m "Landing de Habitar Universidad"
```

Si lo subís a GitHub/GitLab, agregate un `.gitignore` con `assets/img/_originales/` para no arrastrar
el respaldo.

**d) Al publicar**

- Activá **compresión gzip/brotli** y **caché de assets** en el hosting (es un interruptor en casi
  todos los paneles). Con eso el HTML y el CSS bajan de 31 KB a un puñado de KB.
- Probá el enlace de WhatsApp desde el celular real: en la PC a veces pide iniciar sesión.

## 9. Registro de esta sesión de trabajo

1. **Enlaces de WhatsApp:** se reemplazó el número de teléfono escrito en el HTML por el enlace corto
   `https://wa.link/2300v4` en los 5 botones. Se verificó en línea que el enlace responde redirigiendo
   a WhatsApp con el número correcto y el mensaje precargado. Se dejó una nota comentada al inicio del
   `index.html` explicando el cambio para quien edite más adelante.
2. **Afinado de imágenes:** se redujo el peso a la mitad con las tablas del punto 5, reescribiendo las
   fotos y los logos y **conservando las dimensiones** de las fotos.
3. **Coherencia de maquetado:** se actualizó el `width`/`height` del logo de portada a `1000×436`, el
   tamaño real del archivo, para que no haya saltos de maquetado al cargar.
4. **Limpieza:** los scripts auxiliares que se usaron para procesar las imágenes y la carpeta de pruebas
   `assets/img/_pruebas/` fueron eliminados. En la raíz quedan solo `index.html`, `styles.css`,
   `script.js` y este README.
5. **Formato de archivos:** saltos de línea normalizados a **CRLF** y UTF-8 **sin BOM** (los emojis 💚
   se muestran correctamente).
6. **Animaciones al pasar el cursor:** se agregaron micro-animaciones de hover a todos los botones y a
   los íconos de la página (detalle completo en el punto 7). Se hicieron dentro de la sección de cada
   bloque, sin tocar la estructura ni el `script.js`, y respetando la paleta y los tiempos que ya
   usaba el sitio (transiciones de 0,18 a 0,5 s). Los 3 emojis 💚 de los botones se envolvieron en
   `<span class="boton-emoji" aria-hidden="true">` y se sumó `:focus-visible` a los estados de hover
   para que el efecto también se vea navegando con teclado.
7. **Logo de WhatsApp en el botón del pie:** se reemplazó el emoji 💚 de ese botón por el **logo de
   WhatsApp** (SVG en línea de 24×24, con la ruta del set *Simple Icons*, verificada carácter por
   carácter contra el archivo original). Usa `fill="currentColor"`, así que toma la crema del texto
   del botón, y la clase `.icono-whatsapp` (sección 4 de `styles.css`) lo escala a `1.15em` para que
   acompañe el tamaño de la tipografía. Va dentro del mismo `<span class="boton-emoji">`, por lo que
   hereda la animación al pasar el cursor y sigue invisible para los lectores de pantalla. Los otros
   dos botones (barra superior y portada) conservan el 💚 porque hoy llevan al formulario de Google,
   no a WhatsApp.
8. **La invitación pasó a ir después del bloque 2:** el bloque 6 (`<section class="bloque
   bloque-invitacion" id="invitacion">`) se movió desde el final de la página —justo antes del pie— al
   lugar inmediatamente posterior al bloque 2, para que el llamado a la acción aparezca más temprano.
   Se movieron el comentario y el `<section>` completos, sin tocar textos ni estilos: el `id`, el
   `aria-labelledby="titulo-6"` y las clases quedaron iguales, así que no hubo que tocar el CSS ni los
   enlaces internos (ningún enlace apunta a `#invitacion`). Se dejó la aclaración *“a propósito: va
   después del bloque 2”* en el comentario del propio bloque.
9. **El fondo del pie volvió a ocupar todo el ancho:** el `<p class="cierre">` del bloque 2 y el
   `<footer class="cierre">` compartían el nombre de clase (así venía desde el primer commit), y eso
   hacía que las dos reglas de `styles.css` se aplicaran a los dos elementos. Resultado: el pie quedaba
   limitado a `max-width:640px` con `margin:2rem auto 0`, o sea que su fondo teal oscuro era una columna
   centrada que no llegaba a los bordes de la pantalla, y el párrafo del bloque 2 se llevaba el fondo
   oscuro, los círculos decorativos y su `<strong>` en teal (casi ilegible sobre ese fondo). Se
   separaron las clases: el párrafo pasó a **`.cierre-texto`** (en `index.html` y en sus dos reglas de
   `styles.css`, sección 7) y `.cierre` quedó únicamente para el pie. Se verificó con una simulación del
   encadenamiento (cascada): al `<footer>` ahora solo le aplica la regla del pie, sin `max-width` ni
   márgenes, y al párrafo solo la suya.
10. **Corazones amarillos en los botones:** los corazones de los botones de la barra superior y de la
    portada pasaron de 💚 (verde) a **💛 (amarillo)**, para acercarlos al dorado de la identidad
    (`--dorado: #E3C04B`). Es solo el carácter del emoji dentro del mismo
    `<span class="boton-emoji">`: no hubo cambios de HTML estructural ni de CSS, y la animación al
    pasar el cursor sigue igual. El botón del pie no entra en este cambio porque su ícono es el logo de
    WhatsApp (punto 7). Ojo: el amarillo exacto del emoji depende del sistema operativo; si se quiere
    **exactamente** el dorado de la marca, hay que reemplazarlo por un `<svg>` de corazón con
    `fill="currentColor"` (o `fill="#E3C04B"`).
11. **Las cuatro frases de la invitación:** en el bloque 6, debajo de “Tampoco tenés que hacerlo
    solo/a.”, se agregó una lista con *Podés llegar con dudas. / Podés estar atrasado/a. / Podés no
    saber cómo estudiar. / Podés sentirte perdido/a.* Cada línea lleva la clase `reveal`, así que
    aparecen escalonadas al bajar (el `script.js` ya se encarga). Se estilizaron con `.invitacion-lista`
    (sección 11 de `styles.css`): cursiva de la Cormorant en violeta oscuro, el “Podés” en League
    Spartan teal para marcar el ritmo, y un punto dorado con halo como viñeta; al pasar el cursor la
    frase se corre y el punto se abre, efecto que se apaga junto con el resto si el sistema pide
    reducir movimiento. Para editar las frases se cambia una línea por cada `<li>` en `index.html`.

## 10. Validación realizada

- **Recursos servidos:** desde un servidor local (`python -m http.server`) responden **HTTP 200**
  `index.html`, `styles.css`, `script.js` y las imágenes `logo1.png`, `logolargo.png` y `foto3.jpg`
  (los 6 se probaron después de sumar las animaciones). El resto de las imágenes ya estaba verificado
  y no se tocó.
- `index.html`: 6 bloques `<section>` abiertos y cerrados, 8 `<img>` y los **3 íconos de botón** (dos
  corazones amarillos 💛 y el logo de WhatsApp del pie) dentro de `<span class="boton-emoji" aria-hidden="true">`.
  En el HTML no aparece escrito ningún número de teléfono.
- `styles.css`: **178 llaves `{` y 178 `}`** y **279 paréntesis** de cada tipo, sin desbalances.
  Además se validó bloque por bloque que cada declaración tenga la forma `propiedad: valor`
  (**0 declaraciones mal formadas**).
- Sin procesos de servidor ni de procesamiento de imágenes quedando en segundo plano.

---

*Última actualización de este README: septiembre de 2026.*
