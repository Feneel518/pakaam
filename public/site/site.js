{
const $ = (s) => [...document.querySelectorAll(s)];
const inr = (n) => '\u20b9' + n.toLocaleString('en-IN');
const boxes = [['3 kg', 599, 799], ['5 kg', 999, 1499], ['10 kg', 1899, 2699]];
const recipes = [{"name": "Aamras", "sub": "Gujarat’s summer in a bowl", "serves": "Serves 4", "ing": ["4 ripe Kesar mangoes", "3 tbsp cold milk", "A pinch of dry ginger", "1 tsp warm ghee"], "steps": ["Wash the mangoes and soak them in cold water for 30 minutes.", "Roll each one between your palms until it feels soft all over.", "Pull off the cap and squeeze the pulp into a bowl. Scrape the seed and skin.", "Whisk until smooth, adding milk only if it is too thick.", "Chill, stir in the ginger and finish with ghee. Serve with hot puris."], "tint": "#FFD9D0", "alt": "Painting of aamras"}, {"name": "Fajeto", "sub": "Mango kadhi, sweet and sour", "serves": "Serves 4", "ing": ["1 cup ripe mango pulp", "1 cup yoghurt", "2 tbsp besan", "2 cups water", "1 tsp ginger-chilli paste", "¼ tsp turmeric, salt", "1 tbsp ghee", "½ tsp each mustard, cumin", "8 curry leaves, 1 dry chilli"], "steps": ["Whisk the yoghurt, besan and water until there are no lumps.", "Add the pulp, ginger-chilli paste, turmeric and salt.", "Simmer on low for 12 to 15 minutes, stirring, until lightly thick.", "Heat the ghee and crackle the mustard, cumin, chilli and curry leaves.", "Pour it over and serve with rice."], "tint": "#CDE7E1", "alt": "Painting of fajeto"}, {"name": "Mango lassi", "sub": "Thick, cold and barely sweet", "serves": "Serves 2", "ing": ["2 ripe Kesar mangoes", "1 cup thick curd", "½ cup cold milk", "1 to 2 tsp sugar", "A pinch of cardamom", "Pistachios and saffron"], "steps": ["Peel the mangoes and cut the flesh off the seed.", "Blend the mango, curd, milk and cardamom until smooth.", "Taste first. Add sugar only if it needs it.", "Pour into clay cups or glasses and top with pistachios and saffron."], "tint": "#D3E6F5", "alt": "Painting of mango lassi"}, {"name": "Amrakhand", "sub": "Mango shrikhand", "serves": "Serves 4", "ing": ["1 kg thick curd", "¾ cup mango pulp", "½ cup powdered sugar", "¼ tsp cardamom", "Saffron in 1 tbsp warm milk", "Pistachios"], "steps": ["Tie the curd in muslin and hang it in the fridge for 6 to 8 hours.", "Tip the thick curd into a bowl and whisk until silky.", "Whisk in the pulp, sugar, cardamom and saffron milk. Taste as you add the sugar.", "Chill for 2 hours, scatter with pistachios and serve with puris."], "tint": "#EBDDF4", "alt": "Painting of amrakhand"}, {"name": "Mango kulfi", "sub": "No ice cream machine needed", "serves": "Makes 8", "ing": ["1 litre full-cream milk", "¼ cup milk powder", "⅓ cup sugar", "1 cup thick mango pulp", "¼ tsp cardamom", "2 tbsp chopped pistachios"], "steps": ["Simmer the milk for 35 to 40 minutes, stirring often, until it is half as much.", "Stir in the milk powder and sugar. Cook for 5 minutes.", "Let it cool completely, or the mango can split the milk.", "Stir in the pulp, cardamom and pistachios. Pour into moulds.", "Add sticks and freeze for 8 hours."], "tint": "#FFDFE3", "alt": "Painting of mango kulfi"}, {"name": "Kachumber", "sub": "A crunchy salad for the hottest day", "serves": "Serves 4", "ing": ["2 firm-ripe mangoes", "1 cucumber", "1 tomato", "1 small red onion", "A handful of coriander", "1 lime", "½ tsp roasted cumin", "2 tbsp roasted peanuts"], "steps": ["Cut the mango, cucumber, tomato and onion into small, even cubes.", "Toss with the coriander, cumin, lime juice and a pinch of chilli.", "Rest for 10 minutes in the fridge.", "Add salt and peanuts just before you eat, so it stays crisp."], "tint": "#FFECB3", "alt": "Painting of kachumber"}, {"name": "Mango sheera", "sub": "Warm semolina halwa", "serves": "Serves 4", "ing": ["1 cup coarse rava", "⅓ cup ghee", "2 cups hot water", "1 cup mango pulp", "½ cup sugar", "¼ tsp cardamom", "Cashews and raisins"], "steps": ["Fry the cashews and raisins in the ghee and lift them out.", "Roast the rava in the same ghee on low for 8 to 10 minutes.", "Add the hot water slowly, as it will splutter. Cover until absorbed.", "Stir in the pulp and sugar. Cook until it leaves the sides of the pan.", "Finish with cardamom, cashews and raisins."], "tint": "#DDE9C8", "alt": "Painting of mango sheera"}, {"name": "Mango bhel", "sub": "Beach-stall snack, ripe-mango version", "serves": "Serves 4", "ing": ["4 cups puffed rice", "1 firm-ripe mango", "1 boiled potato", "1 small red onion", "2 tbsp green chutney", "2 tbsp tamarind chutney", "½ cup sev", "Coriander and lime"], "steps": ["Dry-roast the puffed rice for 3 minutes until crisp. Cool it.", "Cut the mango, potato and onion into small cubes.", "Toss everything except the sev in a big bowl.", "Top with sev, coriander and lime. Eat straight away."], "tint": "#FFDCC0", "alt": "Painting of mango bhel"}, {"name": "Coconut barfi", "sub": "With mango, for sharing", "serves": "Makes 16", "ing": ["2 cups fresh grated coconut", "1 cup thick mango pulp", "¾ cup sugar", "¼ cup milk powder", "1 tbsp ghee", "¼ tsp cardamom"], "steps": ["Warm the ghee and stir the coconut on low for 3 minutes.", "Add the pulp and sugar. Cook for 12 to 15 minutes, stirring.", "Add the milk powder and cardamom. Stir until it leaves the pan.", "Press into a greased tray and scatter with extra coconut.", "Set for 2 hours, then cut. Keeps 4 days in the fridge."], "tint": "#D0EBE3", "alt": "Painting of coconut barfi"}, {"name": "Mango phirni", "sub": "Slow-cooked rice pudding, served cold", "serves": "Serves 4", "ing": ["¼ cup basmati rice", "750 ml full-cream milk", "⅓ cup sugar", "¾ cup mango pulp", "¼ tsp cardamom", "Pistachios, rose petals"], "steps": ["Soak the rice for 30 minutes. Drain and grind it coarsely.", "Bring the milk to a simmer and stir in the rice.", "Cook on low for 15 to 20 minutes, stirring, until creamy.", "Add the sugar and cardamom. Cool completely.", "Fold in the pulp and chill for 3 hours. Top with pistachios."], "tint": "#D9E0F7", "alt": "Painting of mango phirni"}];
let started = false;
// Painted clips. Each file in motion/ is a grid of frames; the last frame equals the still already on the page,
// so if a clip is slow or missing the visitor simply sees the finished painting.
const CLIPS = {"herom": [19, 5, 780, 900, 15], "hero": [21, 3, 1280, 734, 15], "box3": [13, 4, 720, 656, 14], "box5": [13, 4, 720, 656, 14], "box10": [13, 4, 720, 656, 14], "goodies": [19, 3, 1200, 750, 13], "blossom": [11, 4, 640, 522, 11], "green": [12, 4, 640, 522, 11], "week": [13, 4, 640, 522, 12], "door": [13, 4, 640, 522, 14], "society": [17, 4, 900, 684, 13], "gift": [16, 4, 900, 684, 14], "orchard": [13, 3, 1200, 851, 9, 3]};
const moving = document.documentElement.classList.contains('mo');
const wide = () => innerWidth > 980;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
function makeClip(img) {
  const name = img.dataset.m;
  const [n, cols, w, h, fps, loops = 1] = CLIPS[name];
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  canvas.className = img.className; canvas.style.cssText = img.style.cssText;
  canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', img.alt);
  canvas.classList.add('mo-off');
  img.after(canvas);
  const ctx = canvas.getContext('2d');
  const c = { img, canvas, name, first: 'first' in img.dataset, sheet: null, state: 'idle', seen: 0, played: false };
  const draw = (f) => ctx.drawImage(c.sheet, (f % cols) * w, Math.floor(f / cols) * h, w, h, 0, 0, w, h);
  const show = (on) => { canvas.classList.toggle('mo-off', !on); img.classList.toggle('mo-off', on); };
  c.load = () => {
    if (!c.loading) {
      c.loading = (async () => { const s = new Image(); s.src = '/site/motion/' + name + '.webp'; await s.decode(); c.sheet = s; })();
      c.loading.catch(() => { c.failed = true; img.classList.add('go'); });
    }
    return c.loading;
  };
  c.rest = () => { draw(0); show(true); c.state = 'ready'; };
  const run = (from, to, rate) => new Promise((done) => {
    const t0 = performance.now(), count = Math.abs(to - from) + 1, dir = Math.sign(to - from);
    let last = -1;
    const tick = (now) => {
      const k = Math.min(count - 1, Math.floor(Math.max(0, now - t0) / 1000 * rate));
      if (k !== last) { draw(from + dir * k); last = k; }
      if (k >= count - 1) done(); else requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  c.play = async (again) => {
    if (c.state === 'playing') return;
    c.state = 'playing'; c.played = true;
    try {
      await c.load();
      const d = Number(img.dataset.delay || 0);
      if (!again) { if (wide() && d) { draw(0); show(true); await wait(d); } }
      draw(again ? n - 1 : 0); show(true);
      if (c.first) img.classList.add('go');
      if (again && loops === 1) await run(n - 1, 0, fps * 2);
      for (let i = 0; i < loops; i++) await run(0, n - 1, fps);
    } catch (e) { /* the still stays */ }
    img.classList.add('go'); show(false);
    c.state = 'done'; c.ended = performance.now(); c.sheet = null; c.loading = null;
  };
  canvas.addEventListener('click', () => c.play(true)); img.addEventListener('click', () => c.play(true));
  const card = img.closest('.pk-box');
  if (card) card.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && c.state === 'done' && performance.now() - c.ended > 900) c.play(true); });
  return c;
}
if (moving) {
  const clips = [...document.querySelectorAll('[data-m]')].filter((i) => CLIPS[i.dataset.m]).map(makeClip);
  let due = false;
  const check = () => {
    due = false;
    const vh = innerHeight;
    for (const c of clips) {
      if (c.played || c.failed) continue;
      const r = (c.canvas.classList.contains('mo-off') ? c.img : c.canvas).getBoundingClientRect();
      if (!r.width) continue;
      const near = r.top < vh * 2.2 && r.bottom > -vh * .5;
      const inView = r.top + r.height * (c.first ? .1 : .5) < vh && r.bottom > r.height * .25;
      if (!near) continue;
      if (!c.sheet) { c.load().then(check, check); if (inView && !c.seen) c.seen = performance.now(); continue; }
      if (c.state === 'idle' && r.top > vh) c.rest();
      if (!inView) continue;
      // Arrived late over a finished painting: leave it alone, a tap still plays it.
      if (c.state === 'idle' && c.seen && performance.now() - c.seen > (c.first ? 3500 : 900)) { c.played = true; c.state = 'done'; c.ended = 0; c.img.classList.add('go'); continue; }
      c.play();
    }
  };
  const queue = () => { if (!due) { due = true; requestAnimationFrame(check); } };
  addEventListener('scroll', queue, { passive: true }); addEventListener('resize', queue);
  setTimeout(() => clips.forEach((c) => c.first && c.state === 'idle' && c.img.classList.add('go')), 3500);
  check();

  // Headings rise word by word
  const split = (el) => {
    let i = 0;
    const walk = (node) => [...node.childNodes].forEach((k) => {
      if (k.nodeType === 1) return walk(k);
      const f = document.createDocumentFragment();
      k.textContent.split(/(\s+)/).forEach((t) => {
        if (!t.trim()) { f.append(t); return; }
        const a = document.createElement('span'), b = document.createElement('span');
        a.className = 'w'; b.textContent = t; b.style.setProperty('--i', i++); a.append(b); f.append(a);
      });
      k.replaceWith(f);
    });
    walk(el);
  };
  const heads = [...document.querySelectorAll('h1, h2, [data-words]')];
  heads.forEach(split);
  const watch = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('in'); watch.unobserve(e.target); }
  }), { rootMargin: '0px 0px -10% 0px' });
  heads.forEach((h) => watch.observe(h));
  for (const kind of ['wipe', 'photo', 'hop', 'late']) {
    document.querySelectorAll('[data-' + kind + ']').forEach((k) => {
      const row = [...k.parentElement.children].filter((x) => kind in x.dataset);
      k.style.setProperty('--i', innerWidth > 700 || kind === 'hop' ? row.indexOf(k) : 0);
      watch.observe(k);
    });
  }
}

const roll = (el, to) => {
  const from = Number(el.textContent.replace(/\D/g, ''));
  if (!moving || !started || from === to) { el.textContent = inr(to); return; }
  const t0 = performance.now();
  const step = (now) => { const k = Math.min(1, Math.max(0, now - t0) / 500), e = 1 - (1 - k) ** 3; if (el.goal !== to) return; el.textContent = inr(Math.round(from + (to - from) * e)); if (k < 1) requestAnimationFrame(step); };
  el.goal = to; requestAnimationFrame(step);
};
function area(k) {
  $('.pk-area').forEach((b, i) => { const on = i === k; b.setAttribute('aria-pressed', on); b.style.background = on ? '#14251A' : 'transparent'; b.style.color = on ? '#FFF8E6' : '#14251A'; });
  boxes.forEach((b, i) => {
    const price = b[1 + k];
    roll($('.pk-price')[i], price);
    roll($('.pk-rest')[i], price - 199);
    $('.pk-hold')[i].href = 'https://wa.me/919099064667?text=' + encodeURIComponent('Hi Pakaam, please hold a ' + b[0] + ' box for me. Delivery: ' + (k ? 'another city' : 'Valsad and nearby') + '. I would like to pay the \u20b9199 deposit.');
  });
}
function recipe(k) {
  const r = recipes[k];
  $('.pk-pick').forEach((b, i) => { b.setAttribute('aria-pressed', i === k); b.style.borderBottomColor = i === k ? '#14251A' : 'transparent'; });
  const img = $('.pk-cimg')[0], thumb = $('.pk-pick img')[k];
  const next = () => { img.src = thumb.src; img.alt = r.alt; };
  if (moving && started) {
    // The new painting opens from the side of the thumbnail that was tapped
    $('.pk-over').forEach((o) => o.remove());
    const a = img.getBoundingClientRect(), b = thumb.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, (b.left + b.width / 2 - a.left) / a.width * 100));
    const over = new Image(); over.src = thumb.src; over.alt = ''; over.className = 'pk-over';
    over.style.cssText = 'position:absolute;inset:0;width:100%;height:100%';
    img.after(over);
    over.animate([{ clipPath: `circle(0% at ${x}% 0%)` }, { clipPath: `circle(150% at ${x}% 0%)` }], { duration: 750, easing: 'cubic-bezier(.5,0,.2,1)' }).finished.then(() => { next(); return img.decode(); }).catch(() => {}).then(() => over.remove());
    $('.pk-cname').forEach((e) => e.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(-10% -5% -20% 0)' }], { duration: 600, easing: 'cubic-bezier(.3,.7,.2,1)' }));
  } else next();
  $('.pk-cname').forEach((e) => { e.textContent = r.name; });
  $('.pk-csub')[0].textContent = r.sub + '. ' + r.serves + '.';
  const fill = (s, a) => $(s)[0].replaceChildren(...a.map((t) => { const li = document.createElement('li'); li.textContent = t; return li; }));
  fill('.pk-cing', r.ing); fill('.pk-csteps', r.steps);
  if (moving && started) $('.pk-cing li, .pk-csteps li').forEach((li, i) => li.animate([{ opacity: 0, transform: 'translateX(18px)' }, { opacity: 1, transform: 'none' }], { duration: 350, delay: 120 + i * 35, easing: 'ease-out', fill: 'backwards' }));
  $('#recipes')[0].style.background = r.tint;
}
$('.pk-area').forEach((b, i) => b.addEventListener('click', () => area(i)));
$('.pk-pick').forEach((b, i) => b.addEventListener('click', () => recipe(i)));
area(0); recipe(0); started = true;
}
