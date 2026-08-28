import { Renderer, Camera, Transform, Plane, Program, Mesh, Texture } from 'ogl';
import { gsap } from 'gsap';

const vertex = /* glsl */ `
  attribute vec2 uv;
  attribute vec3 position;
  uniform mat4 modelViewMatrix;
  uniform mat4 projectionMatrix;
  uniform float uVelocity;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 p = position;
    // La malla se curva en función de la velocidad del cursor: el plano
    // "arrastra" al moverse, como una tela.
    p.y += sin(p.x * 3.1415926) * uVelocity * 0.055;
    p.x += sin(p.y * 3.1415926) * uVelocity * 0.018;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const fragment = /* glsl */ `
  precision highp float;
  uniform sampler2D tMap;
  uniform float uAlpha;
  uniform float uVelocity;
  uniform float uReveal;
  uniform vec2 uImageSize;
  uniform vec2 uPlaneSize;
  varying vec2 vUv;

  // Encaja la textura tipo object-fit: cover.
  vec2 coverUv(vec2 uv, vec2 plane, vec2 image) {
    vec2 ratio = vec2(
      min((plane.x / plane.y) / (image.x / image.y), 1.0),
      min((plane.y / plane.x) / (image.y / image.x), 1.0)
    );
    return vec2(
      uv.x * ratio.x + (1.0 - ratio.x) * 0.5,
      uv.y * ratio.y + (1.0 - ratio.y) * 0.5
    );
  }

  void main() {
    vec2 uv = coverUv(vUv, uPlaneSize, uImageSize);

    // Aberración cromática proporcional al movimiento.
    float shift = clamp(uVelocity, -1.5, 1.5) * 0.02;
    float r = texture2D(tMap, uv + vec2(shift, 0.0)).r;
    float g = texture2D(tMap, uv).g;
    float b = texture2D(tMap, uv - vec2(shift, 0.0)).b;

    // Apertura vertical tipo cortina al aparecer.
    float curtain = smoothstep(0.0, 1.0, (uReveal - vUv.y + 0.35) * 2.2);

    // Bordes suaves para que el plano no se recorte de forma dura.
    // smoothstep exige edge0 < edge1: la rampa se invierte a mano.
    vec2 d = abs(vUv - 0.5) * 2.0;
    float edge = 1.0 - smoothstep(0.88, 1.0, max(d.x, d.y));

    gl_FragColor = vec4(vec3(r, g, b), uAlpha * edge * curtain);
  }
`;

interface Instance {
  destroy: () => void;
}

let current: Instance | null = null;

export function destroyWebglHover() {
  current?.destroy();
  current = null;
}

/**
 * Previsualización WebGL del índice de proyectos: un único plano que sigue al
 * cursor con inercia y muestra la portada del proyecto bajo el puntero.
 * Degrada a nada si no hay WebGL, si el puntero es táctil o si el usuario pidió
 * menos movimiento: la lista sigue siendo perfectamente usable.
 */
export function initWebglHover() {
  destroyWebglHover();

  const scope = document.querySelector<HTMLElement>('[data-webgl-scope]');
  const canvas = scope?.querySelector<HTMLCanvasElement>('[data-webgl-canvas]');
  const list = scope?.querySelector<HTMLElement>('[data-index-list]');
  if (!scope || !canvas || !list) return;

  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!fine || calm) return;

  let renderer: Renderer;
  try {
    renderer = new Renderer({
      canvas,
      alpha: true,
      antialias: true,
      dpr: Math.min(window.devicePixelRatio || 1, 2),
    });
  } catch {
    return; // Sin WebGL: la lista funciona igual.
  }

  const gl = renderer.gl;
  gl.clearColor(0, 0, 0, 0);

  const camera = new Camera(gl);
  const scene = new Transform();

  const texture = new Texture(gl, { generateMipmaps: false });

  const program = new Program(gl, {
    vertex,
    fragment,
    transparent: true,
    depthTest: false,
    // La cámara ortográfica invierte el eje Y (top: 0, bottom: alto), lo que
    // invierte el sentido de giro de los triángulos: sin esto se descartan todos.
    cullFace: null,
    uniforms: {
      tMap: { value: texture },
      uAlpha: { value: 0 },
      uVelocity: { value: 0 },
      uReveal: { value: 0 },
      uImageSize: { value: [1, 1] },
      uPlaneSize: { value: [1, 1] },
    },
  });

  const mesh = new Mesh(gl, {
    geometry: new Plane(gl, { widthSegments: 24, heightSegments: 24 }),
    program,
  });
  mesh.setParent(scene);

  let bounds = scope.getBoundingClientRect();
  let planeW = 0;
  let planeH = 0;

  const resize = () => {
    bounds = scope.getBoundingClientRect();
    const w = Math.max(1, Math.round(bounds.width));
    const h = Math.max(1, Math.round(bounds.height));
    renderer.setSize(w, h);
    camera.orthographic({ left: 0, right: w, bottom: h, top: 0, near: -1000, far: 1000 });

    planeW = Math.min(Math.max(w * 0.2, 220), 360);
    planeH = planeW * 1.22;
    mesh.scale.set(planeW, planeH, 1);
    program.uniforms.uPlaneSize.value = [planeW, planeH];
  };

  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(scope);
  window.addEventListener('resize', resize, { passive: true });

  // ------------------------------------------------------------ texturas
  const cache = new Map<string, HTMLImageElement>();
  const items = Array.from(list.querySelectorAll<HTMLElement>('[data-index-item]'));

  const load = (url: string) =>
    new Promise<HTMLImageElement>((resolve, reject) => {
      const hit = cache.get(url);
      if (hit?.complete) return resolve(hit);
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.decoding = 'async';
      img.onload = () => {
        cache.set(url, img);
        resolve(img);
      };
      img.onerror = reject;
      img.src = url;
    });

  // Precarga en segundo plano, sin bloquear nada.
  if ('requestIdleCallback' in window) {
    (window as any).requestIdleCallback(() => {
      items.forEach((el) => {
        const url = el.dataset.tex;
        if (url) load(url).catch(() => {});
      });
    });
  }

  // -------------------------------------------------------------- estado
  const pointer = { x: 0, y: 0 };
  const pos = { x: 0, y: 0 };
  let active = false;
  let velocity = 0;
  let frame = 0;
  let token = 0;

  const show = async (el: HTMLElement) => {
    const url = el.dataset.tex;
    if (!url) return;
    const id = ++token;
    try {
      const img = await load(url);
      if (id !== token) return; // el cursor ya pasó a otra fila
      texture.image = img;
      texture.needsUpdate = true;
      program.uniforms.uImageSize.value = [img.naturalWidth, img.naturalHeight];
    } catch {
      return;
    }

    gsap.killTweensOf(program.uniforms.uAlpha);
    gsap.killTweensOf(program.uniforms.uReveal);
    gsap.to(program.uniforms.uAlpha, { value: 1, duration: 0.5, ease: 'power2.out' });
    gsap.fromTo(
      program.uniforms.uReveal,
      { value: 0 },
      { value: 1.35, duration: 0.85, ease: 'expo.out' }
    );
  };

  const hide = () => {
    token++;
    gsap.killTweensOf(program.uniforms.uAlpha);
    gsap.to(program.uniforms.uAlpha, { value: 0, duration: 0.35, ease: 'power2.out' });
  };

  // Se guardan coordenadas de viewport; la conversión a coordenadas del lienzo
  // se hace en cada fotograma, porque el rectángulo de la sección cambia con el scroll.
  const onMove = (e: PointerEvent) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
  };

  const onEnterItem = (el: HTMLElement) => {
    active = true;
    list.classList.add('is-hovering');
    items.forEach((i) => i.classList.toggle('is-active', i === el));
    show(el);
  };

  const onLeaveList = () => {
    active = false;
    list.classList.remove('is-hovering');
    items.forEach((i) => i.classList.remove('is-active'));
    hide();
  };

  window.addEventListener('pointermove', onMove, { passive: true });
  items.forEach((el) => el.addEventListener('pointerenter', () => onEnterItem(el)));
  list.addEventListener('pointerleave', onLeaveList);

  // ------------------------------------------------------------ render
  let first = true;
  const tick = () => {
    frame = requestAnimationFrame(tick);

    const rect = scope.getBoundingClientRect();
    const targetX = pointer.x - rect.left;
    const targetY = pointer.y - rect.top;

    if (first && active) {
      pos.x = targetX;
      pos.y = targetY;
      first = false;
    }

    const dx = targetX - pos.x;
    const dy = targetY - pos.y;
    pos.x += dx * 0.09;
    pos.y += dy * 0.09;

    const target = Math.max(-2, Math.min(2, dx * 0.035));
    velocity += (target - velocity) * 0.12;
    program.uniforms.uVelocity.value = velocity;

    mesh.position.set(pos.x, pos.y, 0);
    mesh.rotation.z = velocity * 0.05;

    if (program.uniforms.uAlpha.value > 0.001) {
      renderer.render({ scene, camera });
    } else {
      gl.clear(gl.COLOR_BUFFER_BIT);
      first = true;
    }
  };
  tick();

  current = {
    destroy() {
      cancelAnimationFrame(frame);
      ro.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      gsap.killTweensOf(program.uniforms.uAlpha);
      gsap.killTweensOf(program.uniforms.uReveal);
      const ext = gl.getExtension('WEBGL_lose_context');
      ext?.loseContext();
    },
  };
}
