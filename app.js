// Fills the page from content.js. No build step, no libraries.
(function () {
  const C = window.SV_CONTENT;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const phoneHref = (p) => 'tel:+91' + String(p).replace(/\D/g, '').slice(-10);

  // Order buttons all follow the one URL in content.js
  // IS_PROD comes from env.js (made by apply-env.js). No env.js means live, so a plain upload is safe.
  const isProd = !(window.SV_ENV && window.SV_ENV.IS_PROD === false);
  const orderUrl = isProd ? C.orderUrls.prod : C.orderUrls.dev;
  document.querySelectorAll('.js-order').forEach((a) => { a.href = orderUrl; });

  // Hero
  $('heroEyebrow').textContent = C.hero.eyebrow;
  $('heroTitle').innerHTML = C.hero.title;
  $('heroText').textContent = C.hero.text;
  $('chipA').textContent = C.hero.chips[0];
  $('chipB').textContent = C.hero.chips[1];
  $('stats').innerHTML = C.stats
    .map((x) => `<div class="stat ${x.tone === 'orange' ? 'o' : ''}"><b>${esc(x.value)}</b><span>${esc(x.label)}</span></div>`)
    .join('');
  $('orderTitle').innerHTML = C.orderCard.title;
  $('orderText').textContent = C.orderCard.text;
  $('tiles').innerHTML = C.categories
    .map((c) => `<div class="tile"><span class="ico">${c.icon}</span><span>${esc(c.name)}</span></div>`)
    .join('');

  // Clients: logo if given, else the name as text. Duplicated once for a seamless loop.
  const item = (c) => (c.logo
    ? `<li class="logo" title="${esc(c.name)}"><img src="${esc(c.logo)}" alt="${esc(c.name)}" loading="lazy" /></li>`
    : `<li class="name">${esc(c.name)}</li>`);
  const half = Math.ceil(C.clients.length / 2);
  const rows = [C.clients.slice(0, half), C.clients.slice(half)].filter((r) => r.length);
  $('marquee').innerHTML = rows
    .map((r, i) => `<ul class="track ${i % 2 ? 'rev' : ''}">${[...r, ...r].map(item).join('')}</ul>`)
    .join('');
  if (!C.clients.length) $('clients').hidden = true;

  // Values, steps
  $('values').innerHTML = C.values
    .map((v, i) => `<article class="glass card reveal" style="--d:${i * 70}ms"><span class="ico big">${v.icon}</span><h3>${esc(v.title)}</h3><p>${esc(v.text)}</p></article>`)
    .join('');
  $('steps').innerHTML = C.steps
    .map((s, i) => `<li class="glass step reveal" style="--d:${i * 90}ms"><span class="num">${i + 1}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`)
    .join('');

  // About
  $('aboutTitle').textContent = C.about.title;
  $('aboutText').innerHTML = C.about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('');

  // Team and partners: only when filled in
  function optional(id, gridId, list, render) {
    const show = Array.isArray(list) && list.length > 0;
    $(id).hidden = !show;
    document.querySelectorAll(`[data-optional="${id}"]`).forEach((a) => { a.hidden = !show; });
    if (show) $(gridId).innerHTML = list.map(render).join('');
  }
  optional('team', 'teamGrid', C.team, (m, i) => `
    <article class="glass card person reveal" style="--d:${i * 70}ms">
      ${m.photo ? `<img src="${esc(m.photo)}" alt="${esc(m.name)}" loading="lazy" />` : `<span class="avatar">${esc(m.name.charAt(0))}</span>`}
      <h3>${esc(m.name)}</h3><p>${esc(m.role || '')}</p>
    </article>`);
  optional('partners', 'partnersGrid', C.partners, (p, i) => `
    <article class="glass card partner reveal" style="--d:${i * 70}ms">
      ${p.logo ? `<img src="${esc(p.logo)}" alt="${esc(p.name)}" loading="lazy" />` : `<h3>${esc(p.name)}</h3>`}
      ${p.text ? `<p>${esc(p.text)}</p>` : ''}
    </article>`);

  // App store buttons (only when links are given)
  const stores = [];
  if (C.app && C.app.ios) stores.push(`<a class="store" href="${esc(C.app.ios)}" rel="noopener">Download on the App Store</a>`);
  if (C.app && C.app.android) stores.push(`<a class="store" href="${esc(C.app.android)}" rel="noopener">Get it on Google Play</a>`);
  $('stores').innerHTML = stores.join('');

  // Contact
  const contact = [];
  if (C.contact.phone) contact.push(['📞', 'Call us', C.contact.phone, phoneHref(C.contact.phone)]);
  if (C.contact.email) contact.push(['✉️', 'Email us', C.contact.email, 'mailto:' + C.contact.email]);
  if (C.contact.address) contact.push(['📍', 'Visit us', C.contact.address, '']);
  $('contactGrid').innerHTML = contact
    .map(([ico, label, text, href], i) => `<${href ? 'a href="' + esc(href) + '"' : 'div'} class="glass card contact reveal" style="--d:${i * 70}ms"><span class="ico big">${ico}</span><h3>${esc(label)}</h3><p>${esc(text)}</p></${href ? 'a' : 'div'}>`)
    .join('');

  // Footer
  $('footLegal').textContent = `© ${new Date().getFullYear()} ${C.company}, a unit of ${C.legalName}`;
  $('footLinks').innerHTML = (C.legal || []).map((l) => `<a href="${esc(l.href)}">${esc(l.label)}</a>`).join('');

  // Nav gets a firmer glass once the page scrolls
  const nav = $('nav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Gentle reveal on scroll
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('in'));
  }
})();
