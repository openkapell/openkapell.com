(() => {
  const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)], ko = document.documentElement.lang === 'ko', tr = (a, b) => (ko ? a : b);
  const press = (list, on) => list.forEach((b) => b.setAttribute('aria-pressed', String(b === on)));
  const koGo = $('#ko-go'), tongues = navigator.languages && navigator.languages.length ? [...navigator.languages] : [navigator.language || ''];
  if (koGo) koGo.hidden = !/^ko/i.test((tongues.map((x) => /^(ko|en)\b/i.exec(x)).find(Boolean) || ['en'])[0]);
  const seats = $$('.seat'), wires = $$('.wire');
  const light = (i) => [seats, wires].forEach((L) => L.forEach((e, k) => e.classList.toggle('on', k === i)));
  seats.forEach((e, i) => { e.addEventListener('pointerenter', () => light(i)); e.addEventListener('focus', () => light(i)); });
  const shot = $('#shot'), steps = $$('.steps button');
  steps.forEach((b) => b.addEventListener('click', () => { press(steps, b); shot.src = b.dataset.src; shot.alt = tr('튜토리얼 화면: ', 'Tutorial screen: ') + b.querySelector('b').textContent; }));
  const who = $('#who'), go = $('#who-go'), plain = go.getAttribute('href');
  const name = () => { const x = who.value.trim(); go.setAttribute('href', plain + (x ? `#for=${encodeURIComponent(x)}` : '')); };
  who.addEventListener('input', name); name(); window.addEventListener('pageshow', name);
  who.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); name(); go.click(); } });
  const D = {"bars":88,"before":{"file":"/home/before.m4a?v=b2e21ef5","map":[[[2,0.25],[2.5,1.12],[3,1.989],[3.5,2.859],[4,3.728],[4.5,4.598],[5,5.467],[5.5,6.337],[6,7.207]],[[46,7.657],[46.5,8.526],[47,9.396],[47.5,10.265],[48,11.135],[48.5,12.004],[49,12.874],[49.5,13.743],[50,14.613],[50.5,15.483],[51,16.352],[51.5,17.222],[52,18.091],[52.5,18.961],[53,19.831],[53.5,20.7],[54,21.57]],[[82,22.02],[82.5,22.889],[83,23.759],[83.5,24.628],[84,25.498],[84.5,26.367],[85,27.237],[85.5,28.107],[86,28.976],[86.5,29.846],[87,30.715],[87.5,31.585],[88,32.454],[88.5,33.324],[89,34.194]]]},"after":{"file":"/home/after.m4a?v=e3b2a3cc","map":[[[2,0.25],[2.5,1.32],[3,2.386],[3.5,3.447],[4,4.503],[4.5,5.554],[5,6.601],[5.5,7.643],[6,8.681]],[[46,9.131],[46.5,9.915],[47,10.695],[47.5,11.47],[48,12.241],[48.5,13.008],[49,13.77],[49.5,14.527],[50,15.286],[50.5,16.027],[51,16.765],[51.5,17.502],[52,18.237],[52.5,18.971],[53,19.703],[53.5,20.433],[54,21.161]],[[82,21.611],[82.5,22.189],[83,22.848],[83.5,23.425],[84,24.082],[84.5,24.658],[85,25.23],[85.5,25.798],[86,26.361],[86.5,26.975],[87,27.593],[87.5,28.216],[88,28.954],[88.5,29.901],[89,30.849]]]}}, SAY = {
    before: [tr('처음부터 보통 크기로 또박또박 읽습니다.', 'It reads evenly at a normal volume from the first note.'), tr('들켰는데도 빠르기가 그대로입니다.', 'They have been found out, yet the pace does not change.'), tr('끝까지 1분에 138박입니다.', 'Still 138 beats a minute at the very end.')],
    after: [tr('1분에 112박. 발소리를 죽이고 들어갑니다.', '112 beats a minute. It creeps in on tiptoe.'), tr('162박으로 몰아치고 금관과 큰북이 덮칩니다.', 'It surges to 162, and the brass and bass drum pounce.'), tr('212박까지 내달린 뒤 마지막 화음에서 버팁니다.', 'It races up to 212, then digs in on the last chords.')]
  };
  const sides = $$('[data-side]'), passes = $$('[data-pass]'), play = $('#two-play'), say = $('#two-say'), needle = $('#needle'), box = $('#two');
  const S = { side: 'before', t: 0, on: false, busy: false, end: false, run: 0 }, buf = {}; let ac = null, node = null, raf = 0;
  const mix = (L, x, i, o) => { let k = 1; while (k < L.length - 1 && L[k][i] < x) k++; const a = L[k - 1], b = L[k]; return a[o] + (b[o] - a[o]) * (x - a[i]) / (b[i] - a[i]); };
  function spot(side, t) { const M = D[side].map; let p = 0; while (p < M.length - 1 && t >= M[p + 1][0][1] - 0.03) p++; const L = M[p], z = L[L.length - 1]; return { p, bar: Math.min(z[0], Math.max(L[0][0], mix(L, t, 1, 0))), over: Math.max(0, t - z[1]) }; }
  const now = () => (node ? Math.max(0, node.from + Math.max(0, ac.currentTime - node.at)) : S.t);
  const load = (side) => { if (!buf[side]) { buf[side] = fetch(D[side].file).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.arrayBuffer(); }).then((b) => new Promise((ok, no) => { const p = ac.decodeAudioData(b, ok, no); if (p && p.catch) p.catch(no); })); buf[side].catch(() => { delete buf[side]; }); } return buf[side]; };
  function wake() { if (!ac) { try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {  } ac = new (window.AudioContext || window.webkitAudioContext)(); } if (ac.state !== 'running') ac.resume().catch(() => {}); }
  function hush(sec) { if (!node) return; const { s, g } = node, t = ac.currentTime; s.onended = null; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0, t + sec); s.stop(t + sec + 0.02); node = null; }
  function sound(b, from) { const s = ac.createBufferSource(), g = ac.createGain(), at = ac.currentTime + 0.02; s.buffer = b; s.connect(g); g.connect(ac.destination); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(1, at + 0.03); s.start(at, from); s.onended = () => { if (node && node.s === s) { node = null; S.t = 0; S.on = false; S.end = true; face(); } }; node = { s, g, at, from }; }
  function face() {
    const { p, bar } = spot(S.side, now()), text = S.busy ? tr('받는 중', 'Loading') : S.on ? tr('멈춤', 'Pause') : S.end ? (S.side === 'before' ? tr('이번에는 지휘 후로', 'Now hear “After”') : tr('다시 지휘 전으로', 'Back to “Before”')) : tr('들어 보기', 'Listen');
    press(sides, sides.find((b) => b.dataset.side === S.side)); press(passes, passes[p]); box.dataset.side = S.side; play.classList.toggle('on', S.on); const e = play.querySelector('span'); if (e.textContent !== text) e.textContent = text; if (say.textContent !== SAY[S.side][p]) say.textContent = SAY[S.side][p];
    const x = ((bar - 2) / (D.bars - 1) * 1000).toFixed(1); needle.setAttribute('x1', x); needle.setAttribute('x2', x);
  }
  const tick = () => { cancelAnimationFrame(raf); face(); if (S.on) raf = requestAnimationFrame(tick); };
  async function start() {
    const run = ++S.run; S.on = S.busy = true; S.end = false; face();
    try { wake(); const [a, b] = await Promise.all([load('before'), load('after')]); if (run !== S.run) return; S.busy = false; hush(0.03); sound(S.side === 'before' ? a : b, S.t); tick(); } catch (e) { if (run !== S.run) return; S.on = S.busy = false; face(); say.textContent = tr('소리를 불러오지 못했습니다. 연결을 확인해 주세요.', 'Could not load the sound. Please check your connection.'); }
  }
  function pause() { if (!S.on) return; S.t = now(); S.run++; S.on = S.busy = false; hush(0.05); face(); }
  async function again() { const run = S.run, b = await load(S.side); if (run === S.run && S.on) { hush(0.04); sound(b, S.t); tick(); } }
  function choose(side) { if (side !== S.side) { const x = spot(S.side, now()); S.side = side; S.t = S.end ? 0 : mix(D[side].map[x.p], x.bar, 0, 1) + (x.over ? Math.min(x.over, 0.15) : 0); if (S.on && !S.busy) { S.run++; again(); } } if (!S.on) start(); else face(); }
  function jump(p) { S.t = Math.max(0, D[S.side].map[p][0][1] - 0.05); S.end = false; if (S.on && !S.busy) { S.run++; again(); } else if (!S.on) start(); else face(); }
  sides.forEach((b) => b.addEventListener('click', () => choose(b.dataset.side))); passes.forEach((b, i) => b.addEventListener('click', () => jump(i)));
  play.addEventListener('click', () => { if (S.on) pause(); else if (S.end) choose(S.side === 'before' ? 'after' : 'before'); else start(); });
  window.addEventListener('pagehide', pause);
  const D2 = $('#player'), screen = $('#screen'), out = $('#player-out');
  if (D2.showModal) {
    $$('[data-yt]').forEach((a) => a.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return; e.preventDefault(); pause();
      const f = document.createElement('iframe'), b = a.querySelector('.cap b, b'); f.title = ((b && b.firstChild) || a).textContent.trim(); f.allow = 'autoplay; encrypted-media; picture-in-picture'; f.allowFullscreen = true;
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      f.src = `https://www.youtube-nocookie.com/embed/${a.dataset.yt}?autoplay=1&playsinline=1&rel=0&hl=${tr('ko', 'en')}${ko ? '' : '&cc_load_policy=1&cc_lang_pref=en'}`;
      D2.classList.toggle('tall', 'tall' in a.dataset); out.href = a.href; screen.replaceChildren(f); D2.showModal(); $('#player-x').focus();
    }));
    $('#player-x').addEventListener('click', () => D2.close()); D2.addEventListener('click', (e) => { if (e.target === D2) D2.close(); }); D2.addEventListener('close', () => screen.replaceChildren());
    out.addEventListener('click', () => D2.close());
  }
})();
