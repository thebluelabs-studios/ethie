/* Ethie's wardrobe page: lists items/catalogue.json. Everything is built with textContent, never HTML strings. */
(() => {
  const grid = document.getElementById('shop-grid');
  const later = document.getElementById('later-grid');
  const KIND = { style: 'colour style', clothes: 'clothes', accessory: 'accessory', move: 'move' };
  const FORM = { anime: 'true form', classic: 'classic' };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  };

  // Moves preview with the same numbers Ethie uses
  const animateMove = (img, move) => {
    if (reduced || !img.animate) return null;
    const frames = move.steps.map((s) => ({
      offset: s.at,
      transform: `translate(${s.x || 0}%, ${s.y || 0}%) rotate(${s.rot || 0}deg) scale(${s.sx || 1}, ${s.sy || 1})`
    }));
    return img.animate(frames, { duration: move.ms, iterations: Infinity, easing: 'ease-in-out' });
  };

  const card = (item) => {
    const c = el('article', 'item-card');
    c.dataset.kind = item.kind;
    const pic = el('div', 'item-pic');
    const img = el('img');
    img.src = item.img;
    img.alt = `Ethie with ${item.name}`;
    img.loading = 'lazy';
    img.width = 300;
    img.height = 300;
    pic.appendChild(img);
    if (item.move) {
      const anim = animateMove(img, item.move);
      if (anim) {
        anim.pause();
        c.addEventListener('mouseenter', () => anim.play());
        c.addEventListener('mouseleave', () => { anim.pause(); anim.currentTime = 0; });
        c.addEventListener('focusin', () => anim.play());
      }
    }
    c.appendChild(pic);

    const tags = el('div', 'item-tags');
    tags.append(el('span', 'tag tag-free', 'free for life'), el('span', 'tag', KIND[item.kind] || item.kind));
    if (item.kind !== 'style' && item.kind !== 'move') tags.append(el('span', 'tag', FORM[item.forms[0]]));
    if (item.kind === 'style') tags.append(el('span', 'tag', 'both forms'));
    c.append(tags, el('h3', '', item.name), el('p', '', item.note || ''));

    const get = el('a', 'btn btn-small item-get', 'get it free');
    get.href = item.file;
    get.setAttribute('download', `${item.id}.ethie`);
    get.addEventListener('click', () => {
      get.textContent = 'downloaded! open the file';
      setTimeout(() => (get.textContent = 'get it free'), 5000);
    });
    c.appendChild(get);
    return c;
  };

  const filter = (kind) => {
    document.querySelectorAll('.shop-filters .chip').forEach((b) => b.classList.toggle('on', b.dataset.kind === kind));
    grid.querySelectorAll('.item-card').forEach((c) => (c.hidden = kind !== 'all' && c.dataset.kind !== kind));
  };
  document.querySelectorAll('.shop-filters .chip').forEach((b) => b.addEventListener('click', () => filter(b.dataset.kind)));

  fetch('items/catalogue.json', { cache: 'no-cache' })
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
    .then((cat) => {
      cat.items.forEach((i) => grid.appendChild(card(i)));
      (cat.comingLater || []).forEach((l) => {
        const c = el('div', 'later-card');
        c.append(el('span', 'tag', 'coming later'), el('h3', '', l.name), el('p', '', l.note));
        later.appendChild(c);
      });
      const want = location.hash.match(/^#(style|clothes|accessory|move)$/);
      if (want) filter(want[1]);
    })
    .catch(() => grid.appendChild(el('p', 'sub', "couldn't load the wardrobe. refresh to try again.")));
})();
