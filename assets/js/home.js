// Loads the robots when they are about to be seen, and lets the dog follow the reader from line to line.
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const load = () => import('../robots/robots.js'), base = new URL('../robots/', import.meta.url).href;

for (const el of $$('.arm, .g1, .hand, .sea')) {
  new IntersectionObserver(async ([e], io) => {
    if (!e.isIntersecting) return; io.disconnect();
    try { (window.__bots ??= {})[el.dataset.robot] = await (await load()).mount(el, { base }); }
    catch (err) { // no WebGL or an old browser: show the figure from the paper
      console.warn(err); const src = el.dataset.figure;
      if (!src) return (el.closest('.demo') ?? el).remove(); const img = new Image(); img.src = src; img.alt = el.dataset.alt ?? ''; el.replaceChildren(img); el.nextElementSibling?.remove();
    }
  }, { rootMargin: '300px' }).observe(el);
}

// ---- the query agent: a ball goes from step to step, and a failed run sends it back ----
const still = matchMedia('(prefers-reduced-motion: reduce)').matches, ROUTES = { easy: ['question', 'tables', 'write', 'check', 'run', 'evidence'], hard: ['question', 'tables', 'write', 'check', 'run', 'write', 'check', 'run', 'evidence'] };
for (const el of $$('.query')) {
  const demo = el.closest('.demo'), ball = $('circle', el), run = $('[data-node=run] text', el), lines = $$('path', el), order = ROUTES.easy; let turn = 0;
  const play = async (name) => {
    const me = ++turn, route = ROUTES[name], tick = (ms, f) => new Promise((done) => { const t0 = performance.now(); (function go(t) { if (me !== turn) return; const k = Math.min(1, Math.max(0, (t - t0) / ms)); f?.(k * k * (3 - 2 * k)); k < 1 ? requestAnimationFrame(go) : done(); })(t0); });
    $$('[data-route]', demo).forEach((b) => b.setAttribute('aria-pressed', b.dataset.route === name)); run.textContent = 'Run'; ball.style.opacity = 0;
    for (const [i, node] of route.entries()) {
      const next = route[i + 1], fails = node === 'run' && next === 'write';
      $$('g', el).forEach((g) => g.toggleAttribute('data-on', g.dataset.node === node)); el.toggleAttribute('data-failed', fails);
      if (fails) run.textContent = 'Run failed';
      await tick(fails ? 900 : 420); if (!next) return;
      const line = lines[fails ? 5 : order.indexOf(node)], length = line.getTotalLength(); if (still) continue;
      $$('g', el).forEach((g) => g.removeAttribute('data-on')); ball.style.opacity = 1;
      await tick(fails ? 900 : 340, (k) => { const p = line.getPointAtLength(k * length); ball.setAttribute('cx', p.x); ball.setAttribute('cy', p.y); });
      ball.style.opacity = 0; run.textContent = 'Run'; el.removeAttribute('data-failed');
    }
  };
  $$('[data-route]', demo).forEach((b) => b.addEventListener('click', () => play(b.dataset.route)));
  if (!still) new IntersectionObserver(([e], io) => { if (e.isIntersecting) { io.disconnect(); play('hard'); } }, { threshold: 0.8 }).observe(el);
}

// ---- top bar ----
const bar = $('.bar'), links = $$('.bar li a'), sections = links.map((a) => $(a.hash));
if (bar) new IntersectionObserver(([e]) => bar.classList.toggle('past', !e.isIntersecting), { rootMargin: '-60px 0px 0px' }).observe($('h1'));

// ---- the lines draw themselves the first time they are seen ----
if (!still) for (const l of $$('.ledge')) { l.classList.add('undrawn'); new IntersectionObserver(([e], io) => { if (e.isIntersecting) { io.disconnect(); l.classList.remove('undrawn'); } }, { rootMargin: '0px 0px -8%' }).observe(l); }

// ---- the dog ----
const ledges = $$('.ledge').filter((l) => !$('.hand', l)), dog = $('.dog'); let bot = null, timer = 0;
/** The line the reader is at: the last one above the middle of the window, or the first one that is visible. */
const current = () => {
  if (scrollY < 40) return ledges[0];
  const y = ledges.map((l) => l.getBoundingClientRect().bottom), top = 110, low = innerHeight - 8;
  let i = y.findLastIndex((v) => v < innerHeight * 0.62); if (i < 0 || y[i] < top) i = y.findIndex((v) => v >= top);
  return i >= 0 && y[i] <= low ? ledges[i] : null;
};
const follow = () => { const to = current(); if (bot && to && to !== dog.parentElement) bot.perch(to); };
const mark = () => {
  let k = -1; if (scrollY > 40) sections.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) k = i; });
  links.forEach((a, i) => (i === k ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  const list = $('.bar ul'); if (!list) return; list.toggleAttribute('data-on', k >= 0); if (k >= 0) { list.style.setProperty('--x', `${links[k].offsetLeft}px`); list.style.setProperty('--w', links[k].offsetWidth); }
};
addEventListener('scroll', () => { mark(); clearTimeout(timer); timer = setTimeout(follow, 140); }, { passive: true });
mark();
try { const to = current(); if (to) to.append(dog); bot = (window.__bots ??= {}).go1 = await (await load()).mount(dog, { base }); follow(); } catch (err) { console.warn(err); dog.remove(); $('.hero-note')?.remove(); }
