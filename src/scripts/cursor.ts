import { gsap } from 'gsap';

let bound = false;
let raf = 0;

/**
 * Cursor personalizado: un punto que sigue al puntero al instante y un anillo
 * con inercia que se agranda y muestra una etiqueta sobre elementos marcados
 * con `data-cursor-label`. Se monta una sola vez por sesión.
 */
export function initCursor() {
  const root = document.querySelector<HTMLElement>('[data-cursor]');
  const dot = document.querySelector<HTMLElement>('[data-cursor-dot]');
  const ring = document.querySelector<HTMLElement>('[data-cursor-ring]');
  const text = document.querySelector<HTMLElement>('[data-cursor-text]');
  if (!root || !dot || !ring || !text) return;

  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!fine) return;

  const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  const ringPos = { ...pointer };

  const setDotX = gsap.quickSetter(dot, 'x', 'px');
  const setDotY = gsap.quickSetter(dot, 'y', 'px');
  const setRingX = gsap.quickSetter(ring, 'x', 'px');
  const setRingY = gsap.quickSetter(ring, 'y', 'px');

  if (!bound) {
    window.addEventListener(
      'pointermove',
      (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        root.classList.add('is-active');
      },
      { passive: true }
    );

    window.addEventListener('pointerdown', () => gsap.to(ring, { scale: 0.82, duration: 0.25 }));
    window.addEventListener('pointerup', () => gsap.to(ring, { scale: 1, duration: 0.35 }));
    document.addEventListener('mouseleave', () => root.classList.remove('is-active'));

    const loop = () => {
      ringPos.x += (pointer.x - ringPos.x) * 0.16;
      ringPos.y += (pointer.y - ringPos.y) * 0.16;
      setDotX(pointer.x);
      setDotY(pointer.y);
      setRingX(ringPos.x);
      setRingY(ringPos.y);
      raf = requestAnimationFrame(loop);
    };
    cancelAnimationFrame(raf);
    loop();

    // Delegación: sigue funcionando aunque el contenido cambie entre páginas.
    document.addEventListener('pointerover', onOver, true);
    document.addEventListener('pointerout', onOut, true);

    bound = true;
  }

  function onOver(e: Event) {
    const target = (e.target as HTMLElement)?.closest?.('[data-cursor-label], a, button');
    if (!target) return;
    const label = target.getAttribute('data-cursor-label');
    if (label) {
      text!.textContent = label;
      root!.classList.add('is-hover');
    } else {
      root!.classList.add('is-link');
    }
  }

  function onOut(e: Event) {
    const target = (e.target as HTMLElement)?.closest?.('[data-cursor-label], a, button');
    if (!target) return;
    root!.classList.remove('is-hover', 'is-link');
  }
}
