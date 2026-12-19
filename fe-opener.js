/* FrenchExam.ie — magical textbook opener.
   Plays once per visit, on the homepage only, before the page is revealed.
   Never plays for: search-engine visitors, reduced-motion users, Save-Data or
   2G connections, bots, or anyone landing on a section link (e.g. /#pricing).
   The homepage is fully loaded underneath; tap, Esc or Skip ends it at once.
   Include on index.html (and home-preview.html) only: <script src="/fe-opener.js" defer></script> */
(function () {
  "use strict";
  function reveal() { document.documentElement.classList.remove("opener-pending"); }
  var KEY = "feOpenerSeen";
  /* Once per visit: plays again on the next visit, but not every time someone clicks back to the homepage */
  var ls = {
    get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return "1"; } },
    set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
  };

  try {
    var p = location.pathname;
    if (p !== "/" && p !== "/index.html" && p !== "/home-preview.html") { reveal(); return; }
    if (location.hash) { reveal(); return; }
    if (/[?&]noopener/.test(location.search)) { reveal(); return; }
    if (ls.get(KEY)) { reveal(); return; }
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) { reveal(); return; }
    if (/(google|bing|duckduckgo|yahoo|ecosia|baidu|yandex)\./i.test(document.referrer || "")) { reveal(); return; }
    if (/bot|crawl|spider|slurp|lighthouse|headless/i.test(navigator.userAgent || "")) { reveal(); return; }
    var c = navigator.connection;
    if (c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || ""))) { reveal(); return; }
  } catch (e) { reveal(); return; }

  var small = Math.min(window.innerWidth, window.innerHeight * 1.78) < 900;
  var SRC_CLOSED = small ? "/opener-book-closed-sm.webp" : "/opener-book-closed.webp";
  var SRC_OPEN = small ? "/opener-book-open-sm.webp" : "/opener-book-open.webp";
  var SRC_MN = "/madame-nicola.png";
  var WORDS = ["bien que", "j’aurais voulu", "le subjonctif", "malgré", "il faut que",
               "cependant", "j’ai hâte de", "si j’étais", "en revanche", "pourvu que"];

  var css = "" +
    ".feo{position:fixed;inset:0;z-index:20000;visibility:visible;background:#0b1224;overflow:hidden;cursor:pointer;opacity:1;transition:opacity .45s ease}" +
    ".feo.feo-in{opacity:1}.feo.feo-out{opacity:0;transition:opacity .8s ease}" +
    ".feo-frame{position:absolute;left:50%;top:50%;width:max(100vw,177.78vh);aspect-ratio:16/9;translate:-50% -50%;transition:transform 2.4s cubic-bezier(.4,0,.3,1),opacity .6s ease}" +
    "@media (max-aspect-ratio:1/1){.feo-frame{width:165vw}}" +
    ".feo-frame img{position:absolute;inset:0;width:100%;height:100%;display:block}" +
    ".feo-closed{transform:scale(1.08);transform-origin:52% 50%}.feo-closed.feo-on{transform:scale(1)}" +
    ".feo-open{opacity:0;transform:scale(1.16);transform-origin:52% 45%}" +
    ".feo-open.feo-on{opacity:1;transform:scale(1);transition:transform 2.6s cubic-bezier(.45,0,.3,1),opacity .7s ease}" +
    ".feo-open.feo-push{transform:scale(1.12);transition:transform 1.1s cubic-bezier(.5,0,.3,1)}" +
    /* golden light escaping along the page edge of the closed book */
    ".feo-edge{position:absolute;left:52%;top:72.6%;width:46%;height:6px;margin:-3px 0 0 -23%;border-radius:6px;background:#fff3c4;" +
      "box-shadow:0 0 18px 6px rgba(255,214,120,.95),0 0 70px 26px rgba(255,190,80,.55);transform:rotate(-16.2deg) scaleX(0);opacity:0;" +
      "transition:transform .6s cubic-bezier(.3,0,.2,1),opacity .3s}" +
    ".feo-edge.feo-on{transform:rotate(-16.2deg) scaleX(1);opacity:1}" +
    ".feo-bloom{position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .9s ease;" +
      "background:radial-gradient(ellipse at 52% 62%,rgba(255,246,216,.95) 0%,rgba(255,210,122,.85) 40%,rgba(232,166,64,.7) 100%)}" +
    ".feo-bloom.feo-on{opacity:1;transition:opacity .35s ease}" +
    ".feo-veil{position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .8s ease;" +
      "background:radial-gradient(ellipse 70% 60% at 50% 46%,rgba(11,18,36,.62) 0%,rgba(11,18,36,.35) 60%,rgba(11,18,36,.55) 100%)}" +
    ".feo-veil.feo-on{opacity:1}" +
    ".feo-word{position:absolute;bottom:30%;font:italic 700 clamp(13px,1.3vw,18px)/1 'Playfair Display',Georgia,serif;color:#fff6dc;" +
      "text-shadow:0 0 10px rgba(255,214,120,.9),0 1px 3px rgba(0,0,0,.5);white-space:nowrap;opacity:0;animation:feoRise 3.6s ease-out forwards}" +
    "@keyframes feoRise{0%{opacity:0;transform:translateY(0)}20%{opacity:.95}100%{opacity:0;transform:translateY(-30vh)}}" +
    ".feo-title{position:absolute;left:0;right:0;top:50%;translate:0 -50%;text-align:center;color:#fdf8ef;pointer-events:none;padding:0 20px}" +
    ".feo-line{font:italic 700 clamp(40px,7vw,86px)/1.1 'Playfair Display',Georgia,serif;text-shadow:0 2px 18px rgba(0,0,0,.55);" +
      "opacity:0;transform:translateY(14px);transition:opacity .7s ease,transform .7s ease,color .6s ease}" +
    ".feo-line.feo-on{opacity:1;transform:none}.feo-line.feo-gold{color:#f2d27a}" +
    ".feo-cut{display:inline-block;overflow:hidden;white-space:pre;vertical-align:bottom;max-width:7ch;transition:max-width .6s ease .15s,opacity .4s ease}" +
    ".feo-cut.feo-gone{max-width:0;opacity:0}" +
    ".feo-kick{margin-top:18px;font:600 13px/1.4 'DM Sans',system-ui,sans-serif;letter-spacing:.32em;color:#f2d27a;opacity:0;transition:opacity .7s ease}" +
    ".feo-kick.feo-on{opacity:1}" +
    ".feo-open.feo-dive{opacity:0;transform:scale(2.2);transition:transform 1.3s cubic-bezier(.55,0,.4,1),opacity .9s ease .3s}" +
    ".feo-title.feo-hide{opacity:0;transition:opacity .5s ease}" +
    ".feo-mn{position:absolute;left:50%;top:46%;width:min(62vh,78vw);aspect-ratio:1;translate:-50% -50%;opacity:0;transform:scale(1.9);transform-origin:50% 30%;" +
      "transition:opacity .8s ease,transform 1.6s cubic-bezier(.3,0,.2,1)}" +
    ".feo-mn img{width:100%;height:100%;display:block}" +
    ".feo-mn.feo-on{opacity:1}.feo-mn.feo-back{transform:scale(1)}" +
    ".feo-hello{position:absolute;left:0;right:0;top:calc(46% + min(31vh,39vw) + 18px);text-align:center;font:italic 700 clamp(22px,3vw,34px)/1.2 'Playfair Display',Georgia,serif;color:#f2d27a;" +
      "opacity:0;transform:translateY(10px);transition:opacity .7s ease,transform .7s ease;pointer-events:none;padding:0 20px}" +
    ".feo-hello.feo-on{opacity:1;transform:none}" +
    ".feo.feo-land{background:transparent;transition:background-color .9s ease}" +
    ".feo.feo-land .feo-frame,.feo.feo-land .feo-bloom,.feo.feo-land .feo-veil,.feo.feo-land .feo-title,.feo.feo-land .feo-hello,.feo.feo-land .feo-skip{opacity:0!important;transition:opacity .6s ease}" +
    ".feo-fly{position:fixed;z-index:3;overflow:hidden;pointer-events:none;box-sizing:border-box;border-radius:50%;" +
      "transition:left 1.15s cubic-bezier(.6,0,.2,1),top 1.15s cubic-bezier(.6,0,.2,1),width 1.15s cubic-bezier(.6,0,.2,1),height 1.15s cubic-bezier(.6,0,.2,1)," +
      "border-radius 1.15s ease,padding 1.15s ease,background-color .8s ease,opacity .5s ease}" +
    ".feo-fly img{width:100%;height:100%;object-fit:contain;display:block}" +
    ".feo-skip{position:absolute;top:18px;right:18px;z-index:2;min-height:44px;padding:0 18px;background:rgba(11,18,36,.55);border:1px solid rgba(253,248,239,.55);" +
      "border-radius:999px;color:#fdf8ef;font:600 14px 'DM Sans',system-ui,sans-serif;cursor:pointer}" +
    ".feo-skip:focus-visible{outline:2px solid #f2d27a;outline-offset:2px}";

  var timers = [], done = false, prevOverflow = "";
  var overlay, closedF, openF, edge, bloom, veil, line, kick, cutNe, cutPas, mn, hello, titleEl;

  function at(ms, fn) { timers.push(setTimeout(fn, ms)); }
  function on(el) { el.classList.add("feo-on"); }
  function track(name) { try { if (window.gtag) gtag("event", name); } catch (e) {} }

  function finish(skipped) {
    if (done) return;
    done = true;
    timers.forEach(clearTimeout);
    track(skipped ? "opener_skip" : "opener_complete");
    overlay.classList.add("feo-out");
    document.documentElement.style.overflow = prevOverflow;
    document.removeEventListener("keydown", onKey);
    setTimeout(function () { if (overlay.parentNode) overlay.parentNode.removeChild(overlay); }, 850);
  }
  /* Fly Madame Nicola onto her picture in the homepage hero, so the opener melts into the site */
  function land() {
    if (done) return;
    timers.forEach(clearTimeout); timers = [];
    var from = mn.querySelector("img").getBoundingClientRect();
    var target = document.querySelector('.hero img[src*="madame-nicola"]') || document.querySelector('img[src*="madame-nicola"]');
    var to = target ? target.getBoundingClientRect() : null;
    var visible = to && to.width > 60 && to.top < window.innerHeight - 140 && to.bottom > 140;
    var fly = document.createElement("div");
    fly.className = "feo-fly";
    fly.style.cssText = "left:" + from.left + "px;top:" + from.top + "px;width:" + from.width + "px;height:" + from.height + "px";
    fly.innerHTML = '<img alt="" src="' + SRC_MN + '">';
    overlay.appendChild(fly);
    mn.style.visibility = "hidden";
    overlay.classList.add("feo-land");
    document.documentElement.style.overflow = prevOverflow;
    void fly.offsetWidth;
    if (visible) {
      var cs = getComputedStyle(target);
      fly.style.left = to.left + "px"; fly.style.top = to.top + "px";
      fly.style.width = to.width + "px"; fly.style.height = to.height + "px";
      fly.style.borderRadius = cs.borderTopLeftRadius || "24px";
      fly.style.padding = cs.paddingTop || "0px";
      fly.style.backgroundColor = cs.backgroundColor;
      setTimeout(function () { fly.style.opacity = "0"; }, 1150);
    } else {
      fly.style.transform = "scale(.6)"; fly.style.transition += ",transform .9s ease";
      fly.style.opacity = "0";
    }
    setTimeout(function () { finish(false); }, visible ? 1500 : 900);
  }
  function onKey(e) { if (e.key === "Escape" || e.key === "Enter" || e.key === " ") { e.preventDefault(); finish(true); } }

  function build() {
    var st = document.createElement("style");
    st.textContent = css;
    document.head.appendChild(st);

    overlay = document.createElement("div");
    overlay.className = "feo";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-label", "FrenchExam.ie intro. Press Skip or Escape to go straight to the site.");

    closedF = document.createElement("div");
    closedF.className = "feo-frame feo-closed";
    closedF.innerHTML = '<img alt="" src="' + SRC_CLOSED + '"><div class="feo-edge"></div>';
    edge = closedF.querySelector(".feo-edge");

    openF = document.createElement("div");
    openF.className = "feo-frame feo-open";
    openF.innerHTML = '<img alt="" src="' + SRC_OPEN + '">';

    bloom = document.createElement("div"); bloom.className = "feo-bloom";
    veil = document.createElement("div"); veil.className = "feo-veil";

    var title = titleEl = document.createElement("div");
    title.className = "feo-title";
    title.innerHTML = '<div class="feo-line" lang="fr">Je <span class="feo-cut">ne </span>peux<span class="feo-cut"> pas</span>.</div>' +
                      '<div class="feo-kick">FRENCHEXAM.IE</div>';
    line = title.querySelector(".feo-line");
    kick = title.querySelector(".feo-kick");
    var cuts = title.querySelectorAll(".feo-cut");
    cutNe = cuts[0]; cutPas = cuts[1];

    mn = document.createElement("div"); mn.className = "feo-mn";
    mn.innerHTML = '<img alt="" src="' + SRC_MN + '">';
    hello = document.createElement("div"); hello.className = "feo-hello"; hello.setAttribute("lang", "fr");
    hello.textContent = "Bonjour ! Je suis Madame Nicola.";

    var skip = document.createElement("button");
    skip.type = "button"; skip.className = "feo-skip"; skip.textContent = "Skip";
    skip.addEventListener("click", function (e) { e.stopPropagation(); finish(true); });

    overlay.appendChild(closedF); overlay.appendChild(openF); overlay.appendChild(bloom);
    overlay.appendChild(veil); overlay.appendChild(title); overlay.appendChild(mn); overlay.appendChild(hello); overlay.appendChild(skip);
    overlay.addEventListener("click", function () { finish(true); });
    document.addEventListener("keydown", onKey);

    prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.appendChild(overlay);
    reveal();
  }

  function floatWords() {
    for (var i = 0; i < WORDS.length; i++) {
      (function (i) {
        at(i * 260, function () {
          var w = document.createElement("span");
          w.className = "feo-word";
          w.setAttribute("aria-hidden", "true");
          w.setAttribute("lang", "fr");
          w.textContent = WORDS[i];
          w.style.left = (18 + (i * 37) % 62) + "%";
          openF.appendChild(w);
        });
      })(i);
    }
  }

  function play() {
    ls.set(KEY, "1");
    build();
    track("opener_play");
    requestAnimationFrame(function () {
      overlay.classList.add("feo-in");
      requestAnimationFrame(function () { on(closedF); });
    });
    at(1300, function () { on(edge); });
    at(1900, function () { on(bloom); });
    at(2250, function () { closedF.style.opacity = "0"; on(openF); bloom.classList.remove("feo-on"); floatWords(); });
    at(2800, function () { on(veil); on(line); });
    at(3800, function () { cutNe.classList.add("feo-gone"); cutPas.classList.add("feo-gone"); });
    at(4400, function () { line.classList.add("feo-gold"); on(kick); });
    /* dive into the book and land close-up on Madame Nicola, then pull back to her portrait */
    at(5400, function () { titleEl.classList.add("feo-hide"); openF.classList.add("feo-dive"); });
    at(5650, function () { on(mn); });
    at(6150, function () { mn.classList.add("feo-back"); });
    at(6700, function () { on(hello); });
    at(8000, land);
  }

  /* Preload both images; give up quietly if they're slow so nobody waits */
  var ready = 0, gaveUp = false;
  var giveUp = setTimeout(function () { gaveUp = true; reveal(); }, 2500);
  function loaded() { ready++; if (ready === 3 && !gaveUp) { clearTimeout(giveUp); play(); } }
  [SRC_CLOSED, SRC_OPEN, SRC_MN].forEach(function (src) {
    var im = new Image();
    im.onload = loaded;
    im.onerror = function () { gaveUp = true; reveal(); };
    im.src = src;
  });
})();
