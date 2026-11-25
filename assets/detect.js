// Live "object detection" overlay on the homepage's Mars rover image.
// Boxes sweep in and lock onto the rover, then jitter slightly like a real detector running frame to frame.
// Box positions are in image coordinates (0–1). They are mapped through the same background-size: cover and
// background-position the CSS uses for .intro.has-bg, so they stay on the rover at any screen size.
// Visitors with "reduce motion" on get the locked boxes with no animation.
(() => {
  const hero = document.querySelector('.intro.has-bg');
  if (!hero) return;

  const ASPECT = 1536 / 1024; // mars-bg.webp and mars-bg-sm.webp are both 3:2
  const OBJECTS = [ // [left, top, right, bottom] in the image
    { cls: 'rover', conf: 0.97, box: [0.706, 0.422, 0.952, 0.654], kind: 'main' },
  ];
  const JITTER = 0.0022;   // how far each edge wanders per frame, as a fraction of the image
  const FRAME_MS = 110;    // detector "frame" rate for the jitter (about 9 per second)
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const layer = document.createElement('div');
  layer.className = 'detect';
  layer.setAttribute('aria-hidden', 'true');
  hero.prepend(layer);

  const make = (cls) => { const el = document.createElement('div'); el.className = cls; layer.append(el); return el; };
  const dets = OBJECTS.map(o => {
    const el = make(`det ${o.kind}`);
    el.innerHTML = `<span class="tag"><span>${o.cls} <b>${o.conf.toFixed(2)}</b></span></span>`;
    return { ...o, el, conf_el: el.querySelector('b'), now: [...o.box] };
  });
  const hud = make('det-hud');
  hud.innerHTML = '<i></i><span>yolov11 · <b>30.0</b> fps · 1 object</span>';
  const fps_el = hud.querySelector('b');

  // Where the background image actually sits inside the hero right now (reads the image layer's
  // background-size and background-position, so it follows the CSS at every breakpoint).
  function imageRect() {
    const W = hero.clientWidth, H = hero.clientHeight, cs = getComputedStyle(hero);
    const last = (v) => v.split(',').pop().trim().split(/\s+/);
    const size = last(cs.backgroundSize), pos = last(cs.backgroundPosition);
    const len = (v, ref) => (!v || v === 'auto' ? null : v.endsWith('%') ? parseFloat(v) / 100 * ref : parseFloat(v));
    let rw, rh;
    if (size[0] === 'cover' || size[0] === 'contain') {
      rw = (size[0] === 'cover' ? Math.max : Math.min)(W, H * ASPECT); rh = rw / ASPECT;
    } else {
      rw = len(size[0], W); rh = len(size[1], H);
      if (rw == null) rw = rh * ASPECT;
      if (rh == null) rh = rw / ASPECT;
    }
    const pct = (v) => (v && v.endsWith('%') ? parseFloat(v) / 100 : 0.5);
    return { W, x: (W - rw) * pct(pos[0]), y: (H - rh) * pct(pos[1]), w: rw, h: rh };
  }

  const px = (r, b) => ({ left: r.x + b[0] * r.w, top: r.y + b[1] * r.h,
                          width: (b[2] - b[0]) * r.w, height: (b[3] - b[1]) * r.h });
  const put = (el, p) => Object.assign(el.style, { left: `${p.left}px`, top: `${p.top}px`,
                                                   width: `${p.width}px`, height: `${p.height}px` });

  function place() {
    const r = imageRect();
    for (const d of dets) put(d.el, px(r, d.now));
    // The readout sits under the rover box, kept inside the screen.
    const main = px(r, dets[0].now);
    const right = Math.min(main.left + main.width, r.W - 12);
    hud.style.left = `${Math.max(12, right - hud.offsetWidth)}px`;
    hud.style.top = `${main.top + main.height + 10}px`;
  }

  const show = (el) => el.classList.add('on');

  if (still) {
    dets.forEach(d => show(d.el)); show(hud); place();
    new ResizeObserver(place).observe(hero);
    return;
  }

  // 1. A sensor sweep, 2. candidate boxes converging on the rover, 3. lock-on, 4. live jitter.
  place();
  new ResizeObserver(place).observe(hero);
  layer.classList.add('sweep');

  setTimeout(() => {
    const r = imageRect(), target = px(r, dets[0].box);
    const ghosts = [0, 1, 2, 3].map(() => {
      const g = make('det ghost');
      const k = () => (Math.random() - 0.5) * 0.35;
      put(g, { left: target.left + k() * target.width, top: target.top + k() * target.height,
               width: target.width * (1 + k()), height: target.height * (1 + k()) });
      return g;
    });
    requestAnimationFrame(() => requestAnimationFrame(() => {
      ghosts.forEach(g => { g.classList.add('on'); put(g, target); });
    }));
    setTimeout(() => ghosts.forEach(g => g.remove()), 650);
  }, 500);

  setTimeout(() => show(dets[0].el), 1050);
  setTimeout(() => { show(hud); place(); ready = true; start(); }, 1400);

  let timer = null, visible = true, ready = false;
  const wobble = () => (Math.random() - 0.5) * 2 * JITTER;
  function frame() {
    for (const d of dets) {
      d.now = d.box.map(v => v + wobble());
      d.conf_el.textContent = Math.min(0.99, d.conf + (Math.random() - 0.5) * 0.03).toFixed(2);
    }
    fps_el.textContent = (29.3 + Math.random() * 1.4).toFixed(1);
    place();
  }
  function start() { if (ready && !timer && visible && !document.hidden) timer = setInterval(frame, FRAME_MS); }
  function stop() { clearInterval(timer); timer = null; }

  // Only run while the hero is on screen and the tab is open.
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop(); }).observe(hero);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
})();
