(() => {
  const tray = document.querySelector('.tray'), pan = tray.parentNode, box = document.querySelector('.press');
  const discs = [...tray.querySelectorAll('i')], btn = box.querySelector('button'), say = box.querySelector('.say'), num = box.querySelector('.num');
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches; let timers = [], armed = true;
  box.hidden = false; say.setAttribute('aria-live', 'polite');
  const show = () => { const n = discs.filter(d => d.classList.contains('on')).length, end = n === 18;
    const text = end ? box.dataset.done : box.dataset.ask; if (say.textContent !== text) say.textContent = text;
    num.textContent = end ? '' : box.dataset.n.replace('{n}', n); btn.textContent = end ? box.dataset.again : box.dataset.all; };
  const press = d => { if (!d.classList.contains('on')) { d.classList.add('on'); show(); } };
  const stop = () => { timers.forEach(clearTimeout); timers = []; };
  tray.addEventListener('click', e => { if (e.target.matches('i')) press(e.target); });
  if (matchMedia('(hover:hover)').matches) tray.addEventListener('pointerover', e => { if (armed && e.target.matches('i')) press(e.target); });
  btn.addEventListener('click', () => { stop();
    if (discs.every(d => d.classList.contains('on'))) { discs.forEach(d => d.classList.remove('on')); armed = false; setTimeout(() => armed = true, 400); return show(); }
    discs.filter(d => !d.classList.contains('on')).forEach((d, i) => timers.push(setTimeout(press, calm ? 0 : i * 55, d))); });
  // chi scorre senza toccare vede comunque la teglia riempirsi
  addEventListener('scroll', () => { if (calm || !armed) return; const n = Math.min(18, Math.floor(scrollY / innerHeight * 32)); for (let i = 0; i < n; i++) press(discs[i]); }, { passive: true });
  if (pan.scrollWidth > pan.clientWidth) pan.scrollLeft = 150;
  // un solo esempio all'arrivo
  if (!calm) [8, 2, 14].forEach((k, i) => timers.push(setTimeout(press, 900 + i * 260, discs[k])));
  show();
})();
