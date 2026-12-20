/* FrenchExam.ie New Year Sale, 2026–27.
   Runs from Sat 26 December 2026 to the end of Wed 6 January 2027 (Irish time).
   NEWYEAR   = €20 off the full course
   NEWYEAR20 = 20% off the PDF books and the Teacher Toolkit (not printed books, not the Oral Pack)
   Before 26 December and from 7 January nothing shows, so this file can be left in place.
   To preview it on the live site before the sale starts, add ?nysale to any page address.
   Include on a page with: <script src="/new-year-sale.js" defer></script> */
(function () {
  var start = new Date('2026-12-26T00:00:00Z'); // midnight in Ireland (GMT in winter)
  var end = new Date('2027-01-07T00:00:00Z');   // end of Wednesday 6 January
  var preview = /[?&]nysale\b/.test(location.search);
  var now = new Date();
  if (!preview && (now < start || now >= end)) return;

  var css = '' +
    '.ny-bar{background:linear-gradient(90deg,#13213f 0%,#1f3a5f 55%,#5c1424 100%);color:#fff;text-align:center;padding:11px 16px;font:500 .92rem/1.55 "DM Sans",Arial,sans-serif}' +
    '.ny-bar strong{color:#fff;font-weight:700}' +
    '.ny-tag{display:inline-block;background:#c5a46d;color:#13213f;font-weight:800;letter-spacing:.06em;text-transform:uppercase;font-size:.72rem;border-radius:999px;padding:3px 10px;margin-right:8px;vertical-align:1px}' +
    '.ny-deal{white-space:nowrap}' +
    '.ny-code{display:inline-block;font:700 .85rem/1.3 "DM Sans",Arial,sans-serif;letter-spacing:.06em;background:rgba(255,255,255,.14);color:#f3dfb5;border:1px dashed rgba(243,223,181,.7);border-radius:6px;padding:1px 8px;margin:0 2px;cursor:pointer}' +
    '.ny-code:hover{background:rgba(255,255,255,.24)}' +
    '.ny-code.ny-copied{background:#c5a46d;color:#13213f;border-style:solid}' +
    '.ny-bar a{color:#e2c88f;font-weight:700;text-decoration:underline;text-underline-offset:3px;white-space:nowrap}' +
    '.ny-sep{opacity:.5;margin:0 8px}' +
    '.ny-clock{display:inline-block;background:rgba(255,255,255,.12);border-radius:999px;padding:2px 12px;margin-left:8px;white-space:nowrap;font-variant-numeric:tabular-nums}' +
    '.ny-clock b{color:#f3dfb5}' +
    '@media (max-width:760px){.ny-bar{font-size:.8rem;padding:9px 10px}.ny-sep{display:none}.ny-deal{display:block;margin:3px 0}.ny-clock{margin:4px 0 0}}';

  var html =
    '<span class="ny-tag">New Year Sale</span>' +
    '<span class="ny-deal"><strong>€20 off the course</strong> with <span class="ny-code" data-code="NEWYEAR">NEWYEAR</span> <a href="/#pricing">Enrol &rarr;</a></span>' +
    '<span class="ny-sep">·</span>' +
    '<span class="ny-deal"><strong>20% off PDF books</strong> with <span class="ny-code" data-code="NEWYEAR20">NEWYEAR20</span> <a href="/shop.html">Shop &rarr;</a></span>' +
    '<span class="ny-clock" aria-live="off">Ends in <b class="ny-left">…</b></span>';

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function tick(el) {
    var ms = end - new Date();
    if (ms <= 0) { var bar = document.querySelector('.ny-bar'); if (bar && !preview) bar.remove(); return; }
    var mins = Math.floor(ms / 60000);
    var d = Math.floor(mins / 1440), h = Math.floor((mins % 1440) / 60), m = mins % 60;
    var s = Math.floor((ms % 60000) / 1000);
    if (d >= 1) el.textContent = d + (d === 1 ? ' day ' : ' days ') + h + 'h ' + pad(m) + 'm';
    else el.textContent = pad(h) + ':' + pad(m) + ':' + pad(s) + ' (ends midnight tonight)';
  }

  function copyCode(span) {
    var code = span.getAttribute('data-code');
    var done = function () {
      span.classList.add('ny-copied');
      span.textContent = 'Copied!';
      setTimeout(function () { span.classList.remove('ny-copied'); span.textContent = code; }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).then(done, function () {});
    if (window.gtag) gtag('event', 'new_year_sale_code_copy', { code: code });
  }

  function init() {
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    var bar = document.createElement('div');
    bar.className = 'ny-bar';
    bar.innerHTML = html;
    var stripe = document.querySelector('.tricolore-stripe');
    if (stripe && stripe.parentNode === document.body) stripe.insertAdjacentElement('afterend', bar);
    else document.body.insertBefore(bar, document.body.firstChild);

    bar.querySelectorAll('.ny-code').forEach(function (span) {
      span.setAttribute('title', 'Click to copy');
      span.addEventListener('click', function () { copyCode(span); });
    });
    var left = bar.querySelector('.ny-left');
    tick(left);
    setInterval(function () { tick(left); }, 1000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
