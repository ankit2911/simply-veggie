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
  $('marquee').innerHTML = `<ul class="logo-wall">${C.clients.map(item).join('')}</ul>`;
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
  const badge = (href, icon, small, big) =>
    `<a class="badge" href="${esc(href)}" rel="noopener" target="_blank">${icon}<span><small>${small}</small>${big}</span></a>`;
  const stores = [];
  if (C.app && C.app.ios) stores.push(badge(C.app.ios, `<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path fill="#fff" d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>`, 'Download on the', 'App Store'));
  if (C.app && C.app.android) stores.push(badge(C.app.android, `<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><polygon fill="#00b0ff" points="4,2 4,22 14,12"/><polygon fill="#00e676" points="4,2 14,12 18,8.2"/><polygon fill="#ffd600" points="18,8.2 22,12 18,15.8 14,12"/><polygon fill="#ff3d57" points="4,22 14,12 18,15.8"/></svg>`, 'GET IT ON', 'Google Play'));
  $('stores').innerHTML = stores.join('');
  if (C.app && C.app.pickerAndroid) { const p = $('pickerLink'); p.href = C.app.pickerAndroid; p.target = '_blank'; p.rel = 'noopener'; p.hidden = false; }
  if (!stores.length && !(C.app && C.app.pickerAndroid)) $('footApp').hidden = true;

  // Contact
  const contact = [];
  if (C.contact.phone) contact.push(['📞', 'Call us', C.contact.phone, phoneHref(C.contact.phone)]);
  if (C.contact.email) contact.push(['✉️', 'Email us', C.contact.email, 'mailto:' + C.contact.email]);
  if (C.contact.address) contact.push(['📍', 'Visit us', C.contact.address, '']);
  $('contactGrid').innerHTML = contact
    .map(([ico, label, text, href], i) => `<${href ? 'a href="' + esc(href) + '"' : 'div'} class="glass card contact reveal" style="--d:${i * 70}ms"><span class="ico big">${ico}</span><h3>${esc(label)}</h3><p>${esc(text)}</p></${href ? 'a' : 'div'}>`)
    .join('');

  // Footer
  $('footLegal').textContent = `© ${new Date().getFullYear()} ${C.company} (a unit of ${C.legalName})`;
  const info = [['About us', '#about'], ['Our clients', '#clients'], ['Contact', '#contact'], ...(C.legal || []).map((l) => [l.label, l.href])];
  $('footInfo').innerHTML = info.map(([t, h]) => `<a href="${esc(h)}">${esc(t)}</a>`).join('');
  $('footContact').innerHTML = [
    C.contact.phone && `<a href="${esc(phoneHref(C.contact.phone))}">${esc(C.contact.phone)}</a>`,
    C.contact.email && `<a href="mailto:${esc(C.contact.email)}">${esc(C.contact.email)}</a>`,
    C.contact.address && `<span>${esc(C.contact.address)}</span>`,
  ].filter(Boolean).join('');
  $('tagline').textContent = C.tagline || '';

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
