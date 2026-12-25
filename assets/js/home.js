// Loads the robots when they are about to be seen, and lets the dog follow the reader from line to line.
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const load = () => import('../robots/robots.js'), base = new URL('../robots/', import.meta.url).href;

for (const el of $$('.arm, .g1')) {
  new IntersectionObserver(async ([e], io) => {
    if (!e.isIntersecting) return; io.disconnect();
    try { (window.__bots ??= {})[el.dataset.robot] = await (await load()).mount(el, { base }); }
    catch (err) { // no WebGL or an old browser: show the figure from the paper
      console.warn(err); const src = el.dataset.figure;
      if (!src) return el.remove(); const img = new Image(); img.src = src; img.alt = el.dataset.alt ?? ''; el.replaceChildren(img); el.nextElementSibling?.remove();
    }
  }, { rootMargin: '300px' }).observe(el);
}

// ---- top bar ----
const bar = $('.bar'), links = $$('.bar li a'), sections = links.map((a) => $(a.hash));
new IntersectionObserver(([e]) => bar.classList.toggle('past', !e.isIntersecting), { rootMargin: '-60px 0px 0px' }).observe($('h1'));

// ---- the dog ----
const ledges = $$('.ledge'), dog = $('.dog'); let bot = null, timer = 0;
/** The line the reader is at: the last one above the middle of the window, or the first one that is visible. */
const current = () => {
  if (scrollY < 40) return ledges[0];
  const y = ledges.map((l) => l.getBoundingClientRect().bottom), top = 110, low = innerHeight - 8;
  let i = y.findLastIndex((v) => v < innerHeight * 0.62); if (i < 0 || y[i] < top) i = y.findIndex((v) => v >= top);
  return i >= 0 && y[i] <= low ? ledges[i] : null;
};
const follow = () => { const to = current(); if (bot && to && to !== dog.parentElement) bot.perch(to); };
const mark = () => {
  let k = -1; sections.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) k = i; });
  links.forEach((a, i) => (i === k ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
};
addEventListener('scroll', () => { mark(); clearTimeout(timer); timer = setTimeout(follow, 140); }, { passive: true });
mark();
try { const to = current(); if (to) to.append(dog); bot = (window.__bots ??= {}).go1 = await (await load()).mount(dog, { base }); follow(); } catch (err) { console.warn(err); dog.remove(); $('.hero-note')?.remove(); }
