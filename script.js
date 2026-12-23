(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  $('#y').textContent = new Date().getFullYear();

  // theme toggle (remembered)
  const root = document.documentElement;
  const saved = localStorage.getItem('theme');
  if (saved) root.dataset.theme = saved;
  $('#theme').onclick = () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', root.dataset.theme);
  };

  // mobile menu
  const menu = $('#menu');
  $('#burger').onclick = () => menu.classList.toggle('open');
  $$('#menu a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));

  // scroll progress, nav shadow, back-to-top
  const onScroll = () => {
    const h = document.documentElement;
    $('#progress').style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
    $('#nav').classList.toggle('scrolled', h.scrollTop > 20);
    $('#totop').classList.toggle('show', h.scrollTop > 600);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  $('#totop').onclick = () => scrollTo({ top: 0, behavior: 'smooth' });

  // cursor glow
  const glow = $('#glow');
  addEventListener('pointermove', e => { glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px'; });

  // reveal on scroll
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .12 });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 3) * 90 + 'ms'; io.observe(el); });

  // 3D tilt on cards + hero code box
  if (!reduce && matchMedia('(hover:hover)').matches) {
    const tilt = (el, max) => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        el.style.transform = `perspective(800px) rotateY(${x * max}deg) rotateX(${-y * max}deg) translateY(-4px)`;
      });
      el.addEventListener('pointerleave', () => el.style.transform = '');
    };
    $$('.card').forEach(c => tilt(c, 7));
    tilt($('.code'), 10);
  }

  // key-features modals
  $$('[data-modal]').forEach(b => b.onclick = () => document.getElementById(b.dataset.modal).showModal());
  $$('dialog').forEach(d => {
    $('.close', d).onclick = () => d.close();
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
  });

  // copy email
  $('#copy').onclick = async () => {
    const mail = 'harshumr.mr@gmail.com';
    try { await navigator.clipboard.writeText(mail); } catch {
      const t = document.createElement('textarea'); t.value = mail; document.body.append(t); t.select(); document.execCommand('copy'); t.remove();
    }
    const toast = $('#toast'); toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 1800);
  };
})();
