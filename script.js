/* ============================================================
   HABITAR UNIVERSIDAD — Landing page
   Animaciones de aparición al hacer scroll (sin dependencias).
   Si JS no se ejecuta, el contenido igual se muestra completo.
============================================================ */
(function () {
  'use strict';

  var config = window.HABITAR_CONFIG;

  function actualizarEnlaces(selector, valor, abrirNuevaPestana) {
    if (!valor) { return false; }

    var url;
    try {
      url = new URL(valor);
    } catch (error) {
      console.error('URL no válida en config.js:', valor, error);
      return false;
    }

    if (url.protocol !== 'https:' && url.protocol !== 'http:') {
      console.error('La URL debe usar HTTP o HTTPS en config.js:', valor);
      return false;
    }

    Array.prototype.forEach.call(document.querySelectorAll(selector), function (enlace) {
      enlace.href = url.href;
      if (abrirNuevaPestana) {
        enlace.target = '_blank';
        enlace.rel = 'noopener noreferrer';
      }
    });
    return true;
  }

  if (config) {
    actualizarEnlaces('[data-community-link]', config.communityUrl, true);
    actualizarEnlaces('[data-contact-link]', config.contactUrl, true);

    if (config.experience) {
      var fecha = new Date(config.experience.startsOn + 'T12:00:00Z');
      if (!Number.isNaN(fecha.getTime())) {
        var fechaFormateada = new Intl.DateTimeFormat('es-AR', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
          timeZone: 'UTC'
        }).format(fecha);

        Array.prototype.forEach.call(document.querySelectorAll('[data-experience-date]'), function (elemento) {
          elemento.textContent = fechaFormateada;
          elemento.dateTime = config.experience.startsOn;
        });
      } else {
        console.error('Fecha de inicio no válida en config.js:', config.experience.startsOn);
      }

      if (Number.isInteger(config.experience.durationDays) && config.experience.durationDays > 0) {
        Array.prototype.forEach.call(document.querySelectorAll('[data-experience-duration]'), function (elemento) {
          elemento.textContent = config.experience.durationDays;
        });
      } else {
        console.error('La duración debe ser un número entero positivo en config.js:', config.experience.durationDays);
      }

      var estadosConInscripcion = ['gratuito', 'preventa', 'disponible', 'inscripciones-abiertas'];
      var estadoConInscripcion = estadosConInscripcion.indexOf(config.experience.status) !== -1;
      var inscripcionActiva = estadoConInscripcion && actualizarEnlaces(
        '[data-experience-cta]',
        config.experience.registrationUrl,
        true
      );

      var estado = document.querySelector('[data-experience-status]');
      if (estado) {
        var estados = {
          gratuito: 'Gratis',
          'proximo-lanzamiento': 'Próximo lanzamiento',
          preventa: 'Preventa',
          disponible: 'Disponible',
          'inscripciones-abiertas': 'Inscripciones abiertas',
          finalizado: 'Finalizado'
        };
        var textoEstado = estados[config.experience.status];
        var estadoPermitido = config.statusOptions && config.statusOptions.indexOf(config.experience.status) !== -1;
        if (textoEstado && estadoPermitido) {
          if (inscripcionActiva) {
            estado.textContent = textoEstado;
          } else if (config.experience.status === 'finalizado') {
            estado.textContent = textoEstado;
          } else {
            estado.textContent = textoEstado + ' · enlace de inscripción pendiente';
          }
        } else {
          console.error('Estado no reconocido en config.js:', config.experience.status);
        }
      }
    }
  }

  if (config) {
    var ofertas = {
      trimester: config.trimester,
      onlineWorkshop: config.workshops && config.workshops.online,
      inPersonWorkshop: config.workshops && config.workshops.inPerson,
      individualSupport: config.individualSupport
    };

    function leerValor(path) {
      return path.split('.').reduce(function (objeto, clave) {
        return objeto && objeto[clave];
      }, config);
    }

    function formatearFechas(fechas) {
      if (!Array.isArray(fechas) || fechas.length === 0) {
        console.error('Se requiere al menos una fecha válida en config.js:', fechas);
        return null;
      }

      var valores = fechas.map(function (valor) {
        return new Date(valor + 'T12:00:00Z');
      });
      if (valores.some(function (fecha) { return Number.isNaN(fecha.getTime()); })) {
        console.error('Hay una fecha no válida en config.js:', fechas);
        return null;
      }

      var primero = valores[0];
      var mismoMes = valores.every(function (fecha) {
        return fecha.getUTCMonth() === primero.getUTCMonth() &&
          fecha.getUTCFullYear() === primero.getUTCFullYear();
      });

      if (mismoMes) {
        var dias = valores.map(function (fecha) { return String(fecha.getUTCDate()); });
        var listaDias = dias.length > 1
          ? dias.slice(0, -1).join(', ') + ' y ' + dias[dias.length - 1]
          : dias[0];
        var mes = new Intl.DateTimeFormat('es-AR', {
          month: 'long',
          timeZone: 'UTC'
        }).format(primero);
        return listaDias + ' de ' + mes + ' de ' + primero.getUTCFullYear();
      }

      var formateador = new Intl.DateTimeFormat('es-AR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC'
      });
      return valores.map(formateador.format).join(', ');
    }

    function formatearValor(path, valor) {
      if (path.slice(-5) === 'dates') {
        return formatearFechas(valor);
      }
      if (typeof valor === 'number' && /(?:price|Price)$/.test(path)) {
        return 'ARS ' + new Intl.NumberFormat('es-AR', {
          maximumFractionDigits: 0
        }).format(valor);
      }
      if (typeof valor === 'string' || typeof valor === 'number') {
        return String(valor);
      }
      console.error('Valor de oferta no compatible en config.js:', path, valor);
      return null;
    }

    function etiquetaEstado(estado) {
      var etiquetas = {
        gratuito: 'Gratis',
        'proximo-lanzamiento': 'Próximamente',
        preventa: 'Preventa',
        disponible: 'Disponible',
        'inscripciones-abiertas': 'Inscripciones abiertas',
        finalizado: 'Finalizado'
      };
      if (!config.statusOptions || config.statusOptions.indexOf(estado) === -1 || !etiquetas[estado]) {
        console.error('Estado de oferta no reconocido en config.js:', estado);
        return null;
      }
      return etiquetas[estado];
    }

    Object.keys(ofertas).forEach(function (clave) {
      var oferta = ofertas[clave];
      var tarjeta = document.querySelector('[data-offer-card="' + clave + '"]');
      if (!oferta || !tarjeta) { return; }

      var imagen = tarjeta.querySelector('[data-offer-image]');
      if (imagen && oferta.image) {
        imagen.src = oferta.image;
        if (oferta.imageAlt) { imagen.alt = oferta.imageAlt; }
      }

      var boton = tarjeta.querySelector('[data-offer-cta]');
      if (boton && oferta.ctaLabel) {
        boton.textContent = oferta.ctaLabel;
      }

      var mensaje = config.offerMessages && config.offerMessages[clave];
      if (boton && mensaje && config.whatsappPhone) {
        if (/^\d+$/.test(config.whatsappPhone)) {
          var enlaceWhatsApp = new URL('https://wa.me/' + config.whatsappPhone);
          enlaceWhatsApp.searchParams.set('text', mensaje);
          boton.href = enlaceWhatsApp.toString();
        } else {
          console.error('El teléfono de WhatsApp debe contener solo dígitos en config.js.');
        }
      } else if (boton && !mensaje) {
        console.error('Falta el mensaje de WhatsApp para la propuesta:', clave);
      }

      var estado = tarjeta.querySelector('[data-offer-status]');
      if (estado) {
        var textoEstado = etiquetaEstado(oferta.status);
        if (textoEstado) { estado.textContent = textoEstado; }
      }
    });

    Array.prototype.forEach.call(document.querySelectorAll('[data-workshop-status]'), function (estado) {
      var textoEstado = config.workshops && etiquetaEstado(config.workshops.status);
      if (textoEstado) { estado.textContent = textoEstado; }
    });

    Array.prototype.forEach.call(document.querySelectorAll('[data-offer-value]'), function (elemento) {
      var path = elemento.getAttribute('data-offer-value');
      var valor = leerValor(path);
      var texto = formatearValor(path, valor);
      if (texto !== null) { elemento.textContent = texto; }
    });
  }

  var carrusel = document.querySelector('[data-carousel]');
  if (carrusel) {
    var pista = carrusel.querySelector('[data-carousel-track]');
    var ventana = carrusel.querySelector('[data-carousel-viewport]');
    var alternarReproduccion = carrusel.querySelector('[data-carousel-toggle]');
    var diapositivasOriginales = Array.prototype.slice.call(
      pista.querySelectorAll(':scope > .carrusel-diapositiva')
    );
    var indicadores = Array.prototype.slice.call(
      carrusel.querySelectorAll('[data-carousel-dot]')
    );
    var movimientoReducido = window.matchMedia('(prefers-reduced-motion: reduce)');
    var indiceActual = 0;
    var pausaManual = false;
    var pausaPorFoco = false;
    var pausaPorPuntero = false;
    var visible = true;
    var temporizador;
    var inicioToque = null;

    diapositivasOriginales.slice(0, 2).forEach(function (diapositiva) {
      var duplicada = diapositiva.cloneNode(true);
      duplicada.setAttribute('aria-hidden', 'true');
      duplicada.setAttribute('inert', '');
      duplicada.querySelector('img').alt = '';
      pista.appendChild(duplicada);
    });

    function cantidadVisible() {
      if (window.matchMedia('(min-width: 1000px)').matches) { return 3; }
      if (window.matchMedia('(min-width: 700px)').matches) { return 2; }
      return 1;
    }

    function estaPausado() {
      return pausaManual || pausaPorFoco || pausaPorPuntero || movimientoReducido.matches;
    }

    function actualizarControles() {
      var pausado = estaPausado();
      alternarReproduccion.disabled = movimientoReducido.matches;
      alternarReproduccion.setAttribute('aria-pressed', String(pausado));

      if (movimientoReducido.matches) {
        alternarReproduccion.textContent = 'Movimiento reducido';
        alternarReproduccion.setAttribute('aria-label', 'Reproducción automática desactivada por preferencia de movimiento reducido');
      } else {
        alternarReproduccion.textContent = pausado ? 'Reanudar' : 'Pausar';
        alternarReproduccion.setAttribute('aria-label', pausado
          ? 'Reanudar reproducción automática'
          : 'Pausar reproducción automática');
      }
    }

    function programarAvance() {
      window.clearTimeout(temporizador);
      if (!visible || estaPausado()) { return; }
      temporizador = window.setTimeout(function () {
        mostrarDiapositiva(indiceActual + 1);
      }, 6000);
    }

    function mostrarDiapositiva(indice) {
      indiceActual = (indice + diapositivasOriginales.length) % diapositivasOriginales.length;
      var activa = diapositivasOriginales[indiceActual];
      var desplazamiento = activa.offsetLeft - diapositivasOriginales[0].offsetLeft;
      pista.style.transform = 'translateX(-' + desplazamiento + 'px)';

      diapositivasOriginales.forEach(function (diapositiva, posicion) {
        var distancia = (posicion - indiceActual + diapositivasOriginales.length) % diapositivasOriginales.length;
        var estaVisible = distancia < cantidadVisible();
        diapositiva.setAttribute('aria-hidden', String(!estaVisible));
      });

      indicadores.forEach(function (indicador, posicion) {
        if (posicion === indiceActual) {
          indicador.setAttribute('aria-current', 'true');
        } else {
          indicador.removeAttribute('aria-current');
        }
      });

      actualizarControles();
      programarAvance();
    }

    function moverAdelante() {
      mostrarDiapositiva(indiceActual + 1);
    }

    function moverAtras() {
      mostrarDiapositiva(indiceActual - 1);
    }

    carrusel.querySelector('[data-carousel-prev]').addEventListener('click', moverAtras);
    carrusel.querySelector('[data-carousel-next]').addEventListener('click', moverAdelante);
    indicadores.forEach(function (indicador) {
      indicador.addEventListener('click', function () {
        mostrarDiapositiva(Number(indicador.getAttribute('data-carousel-dot')));
      });
    });

    alternarReproduccion.addEventListener('click', function (evento) {
      if (evento.detail > 0) {
        pausaManual = !pausaManual;
      } else if (pausaPorFoco) {
        pausaPorFoco = false;
        pausaManual = false;
      } else {
        pausaManual = !pausaManual;
      }
      actualizarControles();
      programarAvance();
    });

    carrusel.addEventListener('focusin', function () {
      pausaPorFoco = true;
      window.clearTimeout(temporizador);
      actualizarControles();
    });

    carrusel.addEventListener('pointerenter', function (evento) {
      if (evento.pointerType === 'touch') { return; }
      pausaPorPuntero = true;
      window.clearTimeout(temporizador);
      actualizarControles();
    });

    carrusel.addEventListener('pointerleave', function (evento) {
      if (evento.pointerType === 'touch') { return; }
      pausaPorPuntero = false;
      actualizarControles();
      programarAvance();
    });

    ventana.addEventListener('pointerdown', function (evento) {
      if (evento.pointerType === 'touch') {
        inicioToque = { x: evento.clientX, y: evento.clientY };
      }
    }, { passive: true });

    ventana.addEventListener('pointerup', function (evento) {
      if (!inicioToque || evento.pointerType !== 'touch') { return; }
      var cambioX = evento.clientX - inicioToque.x;
      var cambioY = evento.clientY - inicioToque.y;
      inicioToque = null;
      if (Math.abs(cambioX) < 45 || Math.abs(cambioX) < Math.abs(cambioY)) { return; }
      if (cambioX < 0) { moverAdelante(); } else { moverAtras(); }
    }, { passive: true });

    ventana.addEventListener('pointercancel', function () { inicioToque = null; });

    document.addEventListener('visibilitychange', function () {
      visible = !document.hidden;
      programarAvance();
    });

    window.addEventListener('resize', function () {
      mostrarDiapositiva(indiceActual);
    });

    if ('IntersectionObserver' in window) {
      var observadorCarrusel = new IntersectionObserver(function (entradas) {
        visible = entradas.some(function (entrada) { return entrada.isIntersecting; });
        programarAvance();
      }, { threshold: 0.1 });
      observadorCarrusel.observe(carrusel);
    }

    if (typeof movimientoReducido.addEventListener === 'function') {
      movimientoReducido.addEventListener('change', function () {
        actualizarControles();
        programarAvance();
      });
    } else if (typeof movimientoReducido.addListener === 'function') {
      movimientoReducido.addListener(function () {
        actualizarControles();
        programarAvance();
      });
    }

    mostrarDiapositiva(0);
    carrusel.classList.add('is-ready');
  }

  // Marca en <html> para activar las transiciones (fallback accesible).
  document.documentElement.classList.add('js');

  var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  if (items.length === 0) { return; }

  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('visible'); });
    return;
  }

  var observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      var el = entrada.target;
      if (!entrada.isIntersecting) { return; }

      // Retraso escalonado: las tarjetas de una grilla aparecen de a una.
      var padres = el.parentElement ? el.parentElement.children : [];
      var hermanos = Array.prototype.filter.call(padres, function (n) {
        return n.classList && n.classList.contains('reveal');
      });
      var i = hermanos.indexOf(el);
      el.style.setProperty('--retraso', (i * 90) + 'ms');

      observador.unobserve(el);
      el.classList.add('visible');
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  items.forEach(function (el) { observador.observe(el); });
})();