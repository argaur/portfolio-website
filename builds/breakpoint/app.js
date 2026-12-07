/* Breakpoint player. Plays one scam script a caller line at a time and stops at the step
   no real caller ever takes. Content lives in scripts.js (window.BREAKPOINT_SCRIPTS). */
(function () {
  var DATA = window.BREAKPOINT_SCRIPTS;
  if (!DATA || !DATA.length) { throw new Error('Breakpoint: scripts.js did not load.'); }

  /* "RBI, BE(A)WARE booklet, section 3" -> who "RBI", doc "BE(A)WARE booklet, section 3".
     "I4C advisory TAU/ADV/003" -> who "I4C", doc "advisory TAU/ADV/003". */
  var S = DATA.map(function (d) {
    var who = d.source.split(/[ ,]/)[0];
    return {
      name: d.title, short: d.short, steps: d.steps, breakAt: d.breakAt,
      rule: d.rule, plain: d.plain, date: d.date, url: d.url,
      who: who, doc: d.source.slice(who.length).replace(/^,?\s*/, ''),
      ring: 'RULE · ' + d.date.toUpperCase()
    };
  });

  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  var WORD = 'NEVER', uid = 0;
  var SEEN = '<svg class="seen-mark" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="20" cy="20" r="9" fill="none" stroke="currentColor" stroke-width="2"/></svg>';

  function wave(y) {
    var d = 'M0 ' + y, i;
    for (i = 0; i < 8; i++) d += ' q 6.25 ' + (i % 2 ? 3 : -3) + ' 12.5 0';
    return '<path d="' + d + '"/>';
  }
  function stamp(ring) {
    var id = 'ring' + (++uid), txt = ring + ' · ' + ring + ' · ';
    return '<svg class="stamp" viewBox="0 0 120 120" aria-hidden="true"><defs><path id="' + id + '" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0"/></defs>' +
      '<g filter="url(#ink)"><circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" stroke-width="3.4"/>' +
      '<circle cx="60" cy="60" r="33" fill="none" stroke="currentColor" stroke-width="1.8"/>' +
      '<text font-size="10.5" font-weight="700" letter-spacing=".5"><textPath href="#' + id + '" textLength="272" lengthAdjust="spacing">' + esc(txt) + '</textPath></text>' +
      '<text x="60" y="66.5" text-anchor="middle" font-size="17" font-weight="800" letter-spacing="1">' + WORD + '</text></g></svg>';
  }
  /* step = how many lines are revealed (1 .. breakAt+1). */
  function linesHTML(sc, step, isNewStep) {
    var atBrk = step === sc.breakAt + 1, out = '';
    sc.steps.forEach(function (t, i) {
      var n = i + 1, cls = 'line', extra = '', tail = '';
      if (i === sc.breakAt && atBrk) {
        cls += ' is-break';
        extra = '<svg class="bars" viewBox="0 0 100 16" preserveAspectRatio="none" aria-hidden="true">' + wave(4) + wave(11) + '</svg>' + stamp(sc.ring);
        tail = '<span class="vh"> This is where the script breaks.</span>';
      } else if (i > sc.breakAt && atBrk) {
        cls += ' is-after';
        if (i === sc.breakAt + 1) out += '<li class="after-note">If you stay on the call, it goes on:</li>';
      } else if (n > step) cls += ' is-empty';
      else if (n === step) cls += ' is-current';
      if (n === step && isNewStep) cls += ' is-new';
      var shown = n <= step || cls.indexOf('is-after') > -1;
      out += '<li class="' + cls + '"><span class="num" aria-hidden="true">' + n + '</span><p class="say">' +
        (shown ? '<span class="vh">Caller, step ' + n + ': </span>“' + esc(t) + '”' + tail : '') + '</p>' + extra + '</li>';
    });
    return out;
  }
  function ruleHTML(sc) {
    return '<blockquote><p>“' + esc(sc.rule) + '”</p></blockquote>' +
      '<p class="cite"><b>' + esc(sc.who) + '</b>, <a href="' + esc(sc.url) + '">' + esc(sc.doc) + (/\.pdf$/i.test(sc.url) ? ' (PDF)' : '') + '</a>, ' + esc(sc.date) + '</p>' +
      '<p class="plain"><b>In plain words:</b> ' + esc(sc.plain) + '</p>' +
      '<p class="help">Lost money? Call <b>1930</b> or report at <a href="https://cybercrime.gov.in">cybercrime.gov.in</a>.</p>';
  }

  /* Opens on script 1, already played to its break. ?s= and ?step= open another state. */
  var q = new URLSearchParams(location.search);
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var s0 = Math.min(Math.max((parseInt(q.get('s'), 10) || 1) - 1, 0), S.length - 1);
  var stepQ = parseInt(q.get('step'), 10);
  var st = { s: s0, step: isNaN(stepQ) ? S[s0].breakAt + 1 : Math.min(Math.max(stepQ, 1), S[s0].breakAt + 1), seen: {}, animate: false };
  var card = document.getElementById('card'), indexEl = document.getElementById('index');

  function atBreak() { return st.step === S[st.s].breakAt + 1; }
  function render() {
    var sc = S[st.s], brk = atBreak();
    if (brk) st.seen[st.s] = true;
    card.classList.toggle('anim', st.animate);
    indexEl.innerHTML = S.map(function (x, i) {
      return '<li><button type="button" data-i="' + i + '"' + (i === st.s ? ' aria-current="true"' : '') + '><span class="n">' + (i + 1) + '</span>' + esc(x.short) +
        (st.seen[i] ? SEEN + '<span class="vh">, seen</span>' : '') + '</button></li>';
    }).join('');
    document.getElementById('scriptName').textContent = '“' + sc.name + '”';
    document.getElementById('count').textContent = brk ? 'Breaks at step ' + st.step : 'Step ' + st.step + ' of ' + sc.steps.length;
    document.getElementById('lines').innerHTML = linesHTML(sc, st.step, st.animate);
    var r = document.getElementById('rule');
    r.className = 'rule' + (brk ? ' is-shown' : '') + (st.animate ? ' anim-rule' : '');
    r.innerHTML = brk ? ruleHTML(sc) : '<p class="wait">The rule shows up at the step where the script breaks.</p>';
    document.getElementById('actions').innerHTML = brk
      ? '<button class="btn btn-main" type="button" data-act="next">Next script</button><button class="btn btn-quiet" type="button" data-act="again">Play again</button>'
      : '<button class="btn btn-main" type="button" data-act="next">Next step</button>';
    alignRule();
    /* Keep the current script visible in the sideways index (phones). */
    var cur = indexEl.querySelector('[aria-current="true"]');
    if (cur && indexEl.scrollWidth > indexEl.clientWidth) {
      indexEl.scrollTo({ left: Math.max(0, cur.parentNode.offsetLeft - indexEl.offsetLeft - 20), behavior: st.animate && !reduce ? 'smooth' : 'auto' });
    }
  }
  function go(s, step, focusMain) {
    var changed = s !== st.s;
    st.s = s; st.step = step; st.animate = true; render();
    /* A new script must not start above the screen. */
    if (changed && document.getElementById('scriptName').getBoundingClientRect().top < 0) {
      document.querySelector('.p-script').scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
    }
    if (focusMain) { var b = document.querySelector('#actions .btn-main'); if (b) b.focus({ preventScroll: true }); }
  }
  function next() { if (atBreak()) go((st.s + 1) % S.length, 1, true); else go(st.s, st.step + 1, true); }

  card.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.i) go(+b.dataset.i, 1, false);
    else if (b.dataset.act === 'next') next();
    else if (b.dataset.act === 'again') go(st.s, 1, true);
  });
  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var a = document.activeElement;
    if (a && a !== document.body && !card.contains(a)) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); next(); }
    else if (e.key === 'ArrowLeft' && st.step > 1) { e.preventDefault(); st.step--; st.animate = false; render(); }
  });

  /* At 1200 and up, line the rule up with the breaking line, but never push it below the actions. */
  function alignRule() {
    var r = document.getElementById('rule'), brk = document.querySelector('#lines .is-break, #lines .is-current');
    r.style.marginTop = '';
    if (!brk || innerWidth < 1200) return;
    var rr = r.getBoundingClientRect(), off = brk.getBoundingClientRect().top - rr.top;
    var room = document.getElementById('actions').getBoundingClientRect().bottom - rr.bottom;
    off = Math.min(off, Math.max(0, room));
    if (off > 0) r.style.marginTop = Math.round(off) + 'px';
  }
  addEventListener('resize', alignRule);
  if (document.fonts) document.fonts.ready.then(alignRule);

  document.getElementById('themeBtn').addEventListener('click', function () {
    var r = document.documentElement, t = r.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    r.setAttribute('data-theme', t); r.setAttribute('data-locked', '');
    try { localStorage.setItem('breakpoint-theme', t); } catch (e) { /* Private mode: the choice lasts for this page only. */ }
  });

  render();

  /* Analytics: tag pageviews with this build. /analytics.js sets project: 'portfolio-website'. */
  addEventListener('load', function () {
    if (window.posthog) window.posthog.register({ build: 'breakpoint' });
  });
})();
