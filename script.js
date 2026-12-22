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