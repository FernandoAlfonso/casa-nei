/**
 * Casa Nei - Controlador del Botón Flotante Expandible (Speed Dial / FAB)
 * Gestiona la apertura, cierre y accesibilidad del menú flotante de redes sociales.
 * @module social-fab
 */
(function () {
  'use strict';

  /**
   * Inicializa los eventos y el estado accesible del Speed Dial de redes sociales.
   * @returns {void}
   */
  function initSocialFab() {
    const container = document.getElementById('social-fab');
    const trigger = document.getElementById('social-fab-trigger');
    const menu = document.getElementById('social-fab-menu');

    if (!container || !trigger || !menu) {
      return;
    }

    const links = Array.from(menu.querySelectorAll('.social-fab__link'));

    /**
     * Actualiza el estado abierto/cerrado del menú y sus atributos ARIA.
     * @param {boolean} isOpen - Indica si el menú debe abrirse.
     * @param {{ returnFocus?: boolean }} [options={}] - Opciones de transición de foco.
     * @returns {void}
     */
    function setOpen(isOpen, options = {}) {
      const nextState = Boolean(isOpen);

      container.classList.toggle('is-open', nextState);
      container.setAttribute('data-open', String(nextState));

      trigger.setAttribute('aria-expanded', String(nextState));
      trigger.setAttribute(
        'aria-label',
        nextState ? 'Cerrar redes sociales' : 'Abrir redes sociales'
      );

      menu.setAttribute('aria-hidden', String(!nextState));

      links.forEach((link) => {
        link.setAttribute('tabindex', nextState ? '0' : '-1');
      });

      if (!nextState && options.returnFocus) {
        trigger.focus();
      }
    }

    // Estado inicial cerrado y accesible
    setOpen(false);

    // Alternar menú al hacer clic en el botón principal
    trigger.addEventListener('click', () => {
      const isCurrentlyOpen = container.classList.contains('is-open');
      setOpen(!isCurrentlyOpen);
    });

    // Cerrar al hacer clic fuera del componente
    document.addEventListener('click', (event) => {
      if (!container.classList.contains('is-open')) {
        return;
      }

      if (event.target instanceof Node && !container.contains(event.target)) {
        setOpen(false);
      }
    });

    // Cerrar al presionar Escape y devolver el foco al disparador
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && container.classList.contains('is-open')) {
        setOpen(false, { returnFocus: true });
      }
    });

    // Recoger el menú después de pulsar una red social
    links.forEach((link) => {
      link.addEventListener('click', () => {
        setOpen(false);
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSocialFab);
  } else {
    initSocialFab();
  }
})();
