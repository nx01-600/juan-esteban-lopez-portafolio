import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import SplitType from 'split-type';
import { initCursor } from './cursor';
import { initWebglHover, destroyWebglHover } from './webgl-hover';
import { initLightbox, destroyLightbox } from './lightbox';

gsap.registerPlugin(ScrollTrigger);

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lenis: Lenis | null = null;
let splits: SplitType[] = [];
let resizeTimer = 0;

/* ========================================================== Scroll suave */

function initLenis() {
  if (calm()) return;
  if (lenis) return;

  lenis = new Lenis({
    duration: 1.05,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.6,
  });

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

/**
 * Lleva la página al principio tras una navegación.
 *
 * `window.scrollTo` por sí solo no basta: Lenis guarda su propia posición
 * (`animatedScroll`/`targetScroll`) y la vuelve a escribir en el siguiente
 * fotograma, devolviendo al visitante a la altura equivalente de la ficha nueva.
 * Hay que reajustarlo al alto del documento recién insertado y llevarlo a cero.
 */
function resetScroll() {
  // El menú enlaza a secciones de la portada (`/#perfil`, `/#contacto`...).
  // Si el destino apunta a una, hay que colocarse ahí y no en el tope.
  let anchor: Element | null = null;
  if (location.hash.length > 1) {
    try {
      anchor = document.querySelector(location.hash);
    } catch {
      /* un hash que no es un selector válido se ignora */
    }
  }

  // El alto del documento acaba de cambiar: Lenis tiene que volver a medirlo
  // antes de moverse, o recorta el destino contra los límites anteriores.
  lenis?.resize();

  if (anchor) {
    if (lenis) lenis.scrollTo(anchor as HTMLElement, { immediate: true, force: true });
    else anchor.scrollIntoView({ behavior: 'auto', block: 'start' });
    return;
  }

  window.scrollTo(0, 0);
  // `force` porque el scroll puede estar detenido (preloader o menú abierto).
  lenis?.scrollTo(0, { immediate: true, force: true });
}

function scrollTo(target: string | HTMLElement, offset = 0) {
  if (lenis) lenis.scrollTo(target, { offset, duration: 1.2 });
  else {
    const el = typeof target === 'string' ? document.querySelector(target) : target;
    el?.scrollIntoView({ behavior: 'auto', block: 'start' });
  }
}

/* ============================================================ Tipografía */

/** Divide en líneas y palabras para poder revelar el texto por máscara. */
function splitText(scope: ParentNode = document) {
  const targets = Array.from(
    scope.querySelectorAll<HTMLElement>('[data-split], [data-hero-split]')
  );
  targets.forEach((el) => {
    const split = new SplitType(el, { types: 'lines,words', tagName: 'span' });
    splits.push(split);
    el.classList.add('is-split');
  });
}

function clearSplits() {
  splits.forEach((s) => s.revert());
  splits = [];
}

/* ============================================================= Revelados */

function initReveals() {
  // Texto por líneas
  document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
    const words = el.querySelectorAll('.word');
    if (!words.length) return;
    if (calm()) {
      gsap.set(words, { yPercent: 0, opacity: 1 });
      return;
    }
    gsap.fromTo(
      words,
      { yPercent: 118, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 1.05,
        ease: 'expo.out',
        stagger: { each: 0.028 },
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      }
    );
  });

  // Bloques simples
  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el, i) => {
    el.classList.add('fade-up');
    ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once: true,
      onEnter: () => {
        gsap.delayedCall(calm() ? 0 : (i % 4) * 0.06, () => el.classList.add('is-in'));
      },
    });
  });

  // Imágenes con máscara
  document.querySelectorAll<HTMLElement>('[data-reveal-media]').forEach((el) => {
    el.classList.add('reveal-media');
    ScrollTrigger.create({
      trigger: el,
      start: 'top 92%',
      once: true,
      onEnter: () => el.classList.add('is-in'),
    });
  });

  // Líneas que se dibujan
  document.querySelectorAll<HTMLElement>('[data-rule]').forEach((el) => {
    gsap.fromTo(
      el,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1.4,
        ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 95%', once: true },
      }
    );
  });
}

/* ============================================================= Parallax */

function initParallax() {
  if (calm()) return;

  document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
    const strength = parseFloat(el.dataset.parallax || '12');
    gsap.fromTo(
      el,
      { yPercent: -strength / 2 },
      {
        yPercent: strength / 2,
        ease: 'none',
        scrollTrigger: { trigger: el.parentElement || el, start: 'top bottom', end: 'bottom top', scrub: true },
      }
    );
  });

  // Zoom lento del héroe al hacer scroll
  document.querySelectorAll<HTMLElement>('[data-hero-media]').forEach((el) => {
    gsap.to(el, {
      scale: 1.16,
      yPercent: 8,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
    });
  });
}

/* ================================================== Galería horizontal */

function initHorizontal() {
  const section = document.querySelector<HTMLElement>('[data-horizontal]');
  const track = section?.querySelector<HTMLElement>('[data-horizontal-track]');
  const bar = section?.querySelector<HTMLElement>('[data-horizontal-bar]');
  if (!section || !track) return;

  if (calm() || window.matchMedia('(max-width: 860px)').matches) {
    section.classList.add('is-stacked');
    return;
  }

  const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 64);

  gsap.to(track, {
    x: () => -distance(),
    ease: 'none',
    scrollTrigger: {
      trigger: section,
      pin: true,
      scrub: 1,
      start: 'top top',
      end: () => `+=${distance()}`,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        if (bar) gsap.set(bar, { scaleX: self.progress });
      },
    },
  });
}

/* ================================================ Contadores y marquesina */

function initCounters() {
  document.querySelectorAll<HTMLElement>('[data-counter]').forEach((el) => {
    const target = parseFloat(el.dataset.counter || '0');
    const obj = { v: 0 };
    ScrollTrigger.create({
      trigger: el,
      start: 'top 92%',
      once: true,
      onEnter: () => {
        gsap.to(obj, {
          v: target,
          duration: calm() ? 0 : 1.6,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = String(Math.round(obj.v)).padStart(2, '0');
          },
        });
      },
    });
  });
}

/* ==================================================== Reloj y progreso */

function initClock() {
  const el = document.querySelector<HTMLElement>('[data-clock]');
  if (!el) return;
  const fmt = new Intl.DateTimeFormat('es-CO', {
    timeZone: 'America/Bogota',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
  const paint = () => {
    el.textContent = `${fmt.format(new Date())} GMT-5`;
  };
  paint();
  const id = window.setInterval(paint, 1000);
  document.addEventListener('astro:before-swap', () => clearInterval(id), { once: true });
}

function initProgress() {
  const bar = document.querySelector<HTMLElement>('.progress__bar');
  if (!bar) return;
  gsap.set(bar, { scaleX: 0 });
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => gsap.set(bar, { scaleX: self.progress }),
  });
}

/* ================================================================= Nav */

function initNav() {
  const nav = document.querySelector<HTMLElement>('[data-nav]');
  const toggle = document.querySelector<HTMLElement>('[data-menu-toggle]');
  const menu = document.querySelector<HTMLElement>('[data-menu]');

  if (nav) {
    let hidden = false;
    ScrollTrigger.create({
      start: '80px top',
      end: 'max',
      onUpdate: (self) => {
        const down = self.direction === 1 && self.scroll() > 220;
        if (down !== hidden) {
          hidden = down;
          gsap.to(nav, { yPercent: down ? -140 : 0, duration: 0.55, ease: 'expo.out' });
        }
      },
    });
  }

  if (toggle && menu) {
    let open = false;
    const setOpen = (next: boolean) => {
      open = next;
      toggle.setAttribute('aria-expanded', String(open));
      document.body.toggleAttribute('data-menu-open', open);
      document.body.classList.toggle('is-locked', open);
      if (open) menu.hidden = false;

      gsap.to(menu, {
        clipPath: open ? 'inset(0 0 0% 0)' : 'inset(0 0 100% 0)',
        duration: 0.8,
        ease: 'expo.inOut',
        onComplete: () => {
          if (!open) menu.hidden = true;
        },
      });

      const links = menu.querySelectorAll('[data-menu-link]');
      if (open) {
        gsap.fromTo(
          links,
          { yPercent: 60, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.7, ease: 'expo.out', stagger: 0.03, delay: 0.18 }
        );
      }
    };

    toggle.addEventListener('click', () => setOpen(!open));
    menu.querySelectorAll('[data-menu-link]').forEach((l) =>
      l.addEventListener('click', () => setOpen(false))
    );
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && open) setOpen(false);
    });
  }

  document.querySelector<HTMLElement>('[data-scroll-top]')?.addEventListener('click', () => {
    scrollTo(document.body, 0);
  });

  // Anclas internas con scroll suave
  document.querySelectorAll<HTMLAnchorElement>('a[href*="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const url = new URL(a.href, location.href);
      if (url.pathname !== location.pathname || !url.hash) return;
      const target = document.querySelector(url.hash);
      if (!target) return;
      e.preventDefault();
      scrollTo(target as HTMLElement, -40);
      history.pushState(null, '', url.hash);
    });
  });
}

/* =========================================================== Magnetismo */

function initMagnetic() {
  if (calm()) return;
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    const strength = parseFloat(el.dataset.magnetic || '0.32');
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      gsap.to(el, {
        x: (e.clientX - (r.left + r.width / 2)) * strength,
        y: (e.clientY - (r.top + r.height / 2)) * strength,
        duration: 0.7,
        ease: 'power3.out',
      });
    };
    const reset = () => gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.4)' });
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', reset);
  });
}

/* =========================================================== Preloader */

function runPreloader(): Promise<void> {
  const pre = document.querySelector<HTMLElement>('[data-preloader]');
  if (!pre) return Promise.resolve();

  const count = pre.querySelector<HTMLElement>('[data-count]');
  const line = pre.querySelector<HTMLElement>('[data-preloader-line]');
  const items = pre.querySelectorAll<HTMLElement>('.preloader__ticker li');

  document.body.classList.add('is-locked');

  if (calm()) {
    pre.remove();
    document.body.classList.remove('is-locked');
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    const obj = { v: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        pre.remove();
        document.body.classList.remove('is-locked');
        ScrollTrigger.refresh();
        resolve();
      },
    });

    items.forEach((li, i) => {
      tl.to(li, { opacity: 1, duration: 0.001 }, i * 0.16)
        .to(li, { opacity: 0, duration: 0.001 }, i * 0.16 + 0.155);
    });

    tl.to(
      obj,
      {
        v: 100,
        duration: 1.5,
        ease: 'power2.inOut',
        onUpdate: () => {
          if (count) count.textContent = String(Math.round(obj.v)).padStart(3, '0');
        },
      },
      0
    )
      .fromTo(line, { scaleX: 0 }, { scaleX: 1, duration: 1.5, ease: 'power2.inOut' }, 0)
      .to(pre.querySelector('.preloader__inner'), { opacity: 0, duration: 0.4, ease: 'power2.in' }, '>-0.05')
      .to(pre, { yPercent: -100, duration: 1.05, ease: 'expo.inOut' }, '<0.1');
  });
}

/** Entrada del héroe: se ejecuta después del preloader o de inmediato. */
function heroIntro() {
  const els = document.querySelectorAll<HTMLElement>('[data-hero-el]');
  if (!els.length) return;
  if (calm()) {
    gsap.set(els, { opacity: 1, y: 0 });
    return;
  }
  gsap.fromTo(
    els,
    { yPercent: 60, opacity: 0 },
    { yPercent: 0, opacity: 1, duration: 1.3, ease: 'expo.out', stagger: 0.075 }
  );

  const words = document.querySelectorAll('[data-hero-split] .word');
  if (words.length) {
    gsap.fromTo(
      words,
      { yPercent: 120, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 1.25, ease: 'expo.out', stagger: 0.035 }
    );
  }
}

/* ================================================ Transiciones de página */

function initTransitions() {
  const curtain = document.querySelector<HTMLElement>('.transition-curtain');
  if (!curtain) return;

  document.addEventListener('astro:before-preparation', () => {
    gsap.set(curtain, { transformOrigin: 'bottom center' });
    gsap.to(curtain, { scaleY: 1, duration: 0.55, ease: 'expo.inOut' });
  });

  document.addEventListener('astro:after-swap', () => {
    resetScroll();
    gsap.set(curtain, { transformOrigin: 'top center' });
    gsap.to(curtain, { scaleY: 0, duration: 0.7, ease: 'expo.inOut', delay: 0.05 });
  });
}

/* ================================================================= Boot */

function teardown() {
  ScrollTrigger.getAll().forEach((t) => t.kill());
  destroyWebglHover();
  destroyLightbox();
  clearSplits();
}

/**
 * Ejecuta un módulo sin que un fallo suyo tumbe el resto del arranque.
 * Un error en, por ejemplo, WebGL no debe impedir que aparezca el contenido.
 */
function safe(name: string, fn: () => void) {
  try {
    fn();
  } catch (err) {
    console.error(`[portafolio] fallo en "${name}"`, err);
    document.documentElement.dataset.bootError = name;
  }
}

async function boot() {
  safe('lenis', initLenis);
  safe('cursor', initCursor);

  try {
    await document.fonts?.ready;
  } catch {
    /* las fuentes de reserva ya están aplicadas */
  }

  safe('split', () => splitText());
  safe('reveals', initReveals);
  safe('parallax', initParallax);
  safe('horizontal', initHorizontal);
  safe('counters', initCounters);
  safe('clock', initClock);
  safe('progress', initProgress);
  safe('nav', initNav);
  safe('magnetic', initMagnetic);
  safe('webgl', initWebglHover);
  safe('lightbox', initLightbox);

  ScrollTrigger.refresh();

  const intro = document.body.dataset.intro === 'true';
  if (intro) {
    try {
      await runPreloader();
    } catch (err) {
      console.error('[portafolio] fallo en el preloader', err);
      document.querySelector('[data-preloader]')?.remove();
      document.body.classList.remove('is-locked');
    }
  }
  safe('heroIntro', heroIntro);
}

// Re-división de líneas al cambiar el ancho de la ventana.
window.addEventListener(
  'resize',
  () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      clearSplits();
      splitText();
      document.querySelectorAll('[data-split] .word').forEach((w) => {
        gsap.set(w, { yPercent: 0, opacity: 1 });
      });
      ScrollTrigger.refresh();
    }, 220);
  },
  { passive: true }
);

initTransitions();
document.addEventListener('astro:before-swap', teardown);
// `astro:page-load` se dispara también en la primera carga, así que basta con esto.
document.addEventListener('astro:page-load', boot);
