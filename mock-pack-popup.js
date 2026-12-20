/* FrenchExam.ie Mock Revision Pack offer, 7 January to 31 March 2027.
   During those dates, the site's freebies pop-up (the home page one and the one on every other page)
   offers the free Mock Revision Pack instead, and signs people up to the MailerLite form
   "Mock Revision Pack (website)" (group: Mock Revision Pack). Outside those dates nothing changes.
   To preview it before 7 January, add ?mockpack to any page address.
   Include AFTER freebies-popup.js: <script src="/mock-pack-popup.js" defer></script> */
(function () {
  var start = new Date('2027-01-07T00:00:00Z');
  var end = new Date('2027-04-01T00:00:00Z');
  var preview = /[?&]mockpack\b/.test(location.search);
  var now = new Date();
  if (!preview && (now < start || now >= end)) return;

  var ACTION = 'https://assets.mailerlite.com/jsonp/2489675/forms/207390977191576674/subscribe';
  var BADGE = '📚 Free download for the mocks';
  var TITLE = 'Free French Mock Revision Pack';
  var TEXT = 'A two-week revision plan, grammar, written and oral checklists, the mistakes examiners see every year, and exam technique tips. Six pages, free from Madame Nicola, an SEC examiner.';
  var BUTTON = 'Send me the pack';
  var OK = '<a href="/downloads/leaving-cert-french-mock-revision-pack.pdf" target="_blank" rel="noopener" style="display:inline-block;margin:8px 0 6px;background:#c5a46d;color:#1f3a5f;font-weight:700;text-decoration:none;border-radius:999px;padding:12px 22px">Download your pack (PDF) &rarr;</a><br>Check your inbox too and confirm your email for more tips.';

  function swap(root, sel) {
    if (!root) return;
    var q = function (s) { return root.querySelector(s); };
    var badge = q(sel.badge), title = q(sel.title), text = q(sel.text), form = q(sel.form), ok = q(sel.ok);
    if (badge) badge.textContent = BADGE;
    if (title) title.textContent = TITLE;
    if (text) text.textContent = TEXT;
    if (form) {
      form.action = ACTION;
      var btn = form.querySelector('button[type="submit"]');
      if (btn) btn.textContent = BUTTON;
      // the pop-ups reset the button text after an error; keep ours
      form.addEventListener('submit', function () { setTimeout(function () { if (btn && !btn.disabled) btn.textContent = BUTTON; }, 50); });
      var err = form.querySelector('[role="alert"]');
      if (err && window.MutationObserver) new MutationObserver(function () { if (btn && !btn.disabled) btn.textContent = BUTTON; }).observe(err, { attributes: true, childList: true });
    }
    if (ok) { var p = ok.querySelector('p'); if (p) p.innerHTML = OK; }
  }

  function run() {
    // home page pop-up
    swap(document.getElementById('freebiesPopup'), { badge: '.popup-badge', title: 'h2', text: 'h2 + p', form: 'form', ok: '#freebiesSuccess' });
    // pop-up on every other page (added by freebies-popup.js)
    var fxp = document.querySelector('.fxp-overlay');
    if (fxp) swap(fxp, { badge: '.fxp-badge', title: 'h2', text: 'h2 + p', form: 'form', ok: '#fxpOk' });
    if (preview) {
      var el = document.getElementById('freebiesPopup');
      if (el) el.style.display = 'flex';
      if (fxp) fxp.classList.add('show');
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
