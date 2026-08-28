import { gsap } from 'gsap';

let cleanup: (() => void) | null = null;

export function destroyLightbox() {
  cleanup?.();
  cleanup = null;
}

/**
 * Visor a pantalla completa para la galería de cada proyecto.
 * Se controla con clic, flechas del teclado y Escape, y devuelve el foco al
 * elemento que lo abrió al cerrarse.
 */
export function initLightbox() {
  destroyLightbox();

  const triggers = Array.from(document.querySelectorAll<HTMLElement>('[data-lightbox]'));
  if (!triggers.length) return;

  const overlay = document.createElement('div');
  overlay.className = 'lightbox';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Visor de imágenes');
  overlay.hidden = true;
  overlay.innerHTML = `
    <button class="lightbox__close" type="button" aria-label="Cerrar visor">
      <span aria-hidden="true">Cerrar</span>
    </button>
    <button class="lightbox__nav lightbox__nav--prev" type="button" aria-label="Imagen anterior">←</button>
    <figure class="lightbox__figure">
      <img class="lightbox__img" alt="" />
      <figcaption class="lightbox__caption">
        <span class="lightbox__counter"></span>
        <span class="lightbox__text"></span>
      </figcaption>
    </figure>
    <button class="lightbox__nav lightbox__nav--next" type="button" aria-label="Imagen siguiente">→</button>
  `;
  document.body.appendChild(overlay);

  const img = overlay.querySelector<HTMLImageElement>('.lightbox__img')!;
  const counter = overlay.querySelector<HTMLElement>('.lightbox__counter')!;
  const caption = overlay.querySelector<HTMLElement>('.lightbox__text')!;
  const btnClose = overlay.querySelector<HTMLElement>('.lightbox__close')!;
  const btnPrev = overlay.querySelector<HTMLElement>('.lightbox__nav--prev')!;
  const btnNext = overlay.querySelector<HTMLElement>('.lightbox__nav--next')!;

  const slides = triggers.map((el) => {
    const source = el.querySelector('img');
    return {
      src: source?.currentSrc || source?.src || '',
      srcset: source?.srcset || '',
      sizes: '100vw',
      alt: source?.alt || '',
    };
  });

  let index = 0;
  let opener: HTMLElement | null = null;
  let open = false;

  const paint = (dir = 0) => {
    const s = slides[index];
    gsap.killTweensOf(img);
    gsap.fromTo(
      img,
      { autoAlpha: 0, x: dir * 40, scale: 0.985 },
      { autoAlpha: 1, x: 0, scale: 1, duration: 0.6, ease: 'expo.out' }
    );
    img.src = s.src;
    if (s.srcset) {
      img.srcset = s.srcset;
      img.sizes = s.sizes;
    }
    img.alt = s.alt;
    counter.textContent = `${String(index + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    caption.textContent = s.alt;
  };

  const openAt = (i: number, from: HTMLElement) => {
    index = i;
    opener = from;
    open = true;
    overlay.hidden = false;
    document.body.classList.add('is-locked');
    paint();
    gsap.fromTo(overlay, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, ease: 'power2.out' });
    btnClose.focus();
  };

  const close = () => {
    if (!open) return;
    open = false;
    gsap.to(overlay, {
      autoAlpha: 0,
      duration: 0.3,
      ease: 'power2.in',
      onComplete: () => {
        overlay.hidden = true;
        document.body.classList.remove('is-locked');
        opener?.focus();
      },
    });
  };

  const go = (step: number) => {
    index = (index + step + slides.length) % slides.length;
    paint(step);
  };

  const onKey = (e: KeyboardEvent) => {
    if (!open) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') go(1);
    if (e.key === 'ArrowLeft') go(-1);
    if (e.key === 'Tab') {
      // Foco atrapado dentro del visor.
      const focusables = [btnClose, btnPrev, btnNext];
      const i = focusables.indexOf(document.activeElement as HTMLElement);
      e.preventDefault();
      const next = e.shiftKey ? i - 1 : i + 1;
      focusables[(next + focusables.length) % focusables.length].focus();
    }
  };

  const onTriggerClick = (e: Event, i: number, el: HTMLElement) => {
    e.preventDefault();
    openAt(i, el);
  };

  const handlers = triggers.map((el, i) => {
    const fn = (e: Event) => onTriggerClick(e, i, el);
    el.addEventListener('click', fn);
    return { el, fn };
  });

  btnClose.addEventListener('click', close);
  btnPrev.addEventListener('click', () => go(-1));
  btnNext.addEventListener('click', () => go(1));
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });
  document.addEventListener('keydown', onKey);

  cleanup = () => {
    handlers.forEach(({ el, fn }) => el.removeEventListener('click', fn));
    document.removeEventListener('keydown', onKey);
    document.body.classList.remove('is-locked');
    overlay.remove();
  };
}
