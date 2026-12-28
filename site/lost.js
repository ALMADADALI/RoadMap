/* The film on the "page not found" page: a meteorite hits the astronaut's rock, throws it against the screen,
   and it flies up to the button that leads home. Everything follows from one clock, so seek() can show any moment.
   Decoration only: the words and links of the page work without it. Copied to site/lost.js by the bundler. */
window.lostScene = (() => {
  "use strict";
  const FOLDER = new URL("pixel/", document.currentScript.src).href;
  // When each part starts, in seconds.
  const CUE = { meteor: 0.6, notice: 2.3, panic: 3.4, hit: 4.4, glass: 4.95, slide: 5.8, drop: 6.5, ground: 7.1, sit: 9, walk: 12.4, kneel: 14, stand: 16.8, fly: 18.6, home: 20.6 };
  // Tiles in keeper.webp (see js/keeper.js) and in lost.webp (see scripts/pixel/export.mjs).
  const KEEPER = { watch: 2, face: 7, cheer: 13, hang: 15, fly: 19, tube: 21, rock: 37, flame: 38 };
  const LOST = { splat: 0, lie: 2, cry: 4, walk: 6, hold: 10, lift: 11, point: 12, notice: 14, shard: 15, tripod: 22, tubeFront: 23, tubeBack: 24 };
  const [WIDTH, HEIGHT, MIDDLE] = [64, 48, 30];
  const FIRE = ["#fff0c0", "#ffcb6b", "#ff8a70"];
  const SMOKE = ["#d9deee", "#aab4d6", "#7480ad"];
  const STONE = ["#141a3c", "#29324f", "#414c73", "#626e99", "#8f9ac0"];
  // The pieces of the rock: where each one sits in the whole rock (as in export.mjs), and where it lands beside the wreck.
  const SHARDS = [[-21, 3, -27, -3], [-10, 6, -15, -4], [-2, 14, -5, -4], [3, 4, 5, -9], [13, 8, 14, -5], [22, 3, 26, -3], [9, 14, 1, -15]];
  const LINES = [
    [0.4, "Such a quiet night."], [CUE.notice, "Is that star getting bigger?"], [CUE.panic, "Oh no. Oh no!"], [CUE.hit, ""],
    [CUE.ground + 0.3, "Ouch."], [CUE.sit, "My telescope!"], [CUE.sit + 1.8, "And my rock."], [CUE.walk, "Maybe I can fix it."],
    [CUE.kneel, "This goes here."], [CUE.kneel + 1.9, "Or not."], [CUE.stand, "My tools are at home."], [CUE.fly, ""],
  ];
  const AT_HOME = ["Come on, let's go home!", "Press the button above me.", "I need my tools."];
  const POKES = [[CUE.ground, "Ow! Don't poke me."], [CUE.sit, "Sniff."], [CUE.walk, "I'm busy."], [CUE.home, "Wheee!"]];

  const clamp = (v, low = 0, high = 1) => Math.min(high, Math.max(low, v));
  const mix = (a, b, u) => a + (b - a) * u;
  const smooth = (u) => u * u * (3 - 2 * u);
  const part = (t, from, to) => clamp((t - from) / (to - from));
  const latest = (list, t) => list.findLast(([from]) => t >= from)?.[1] ?? "";
  const noise = (i) => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };

  return (root) => {
    const make = (tag, name) => Object.assign(document.createElement(tag), { className: name });
    const canvas = make("canvas", "lost-film"), bubble = make("p", "lost-bubble"), hand = make("div", "lost-hand");
    const again = Object.assign(make("button", "tool"), { type: "button", textContent: "Watch it again" });
    for (const e of [canvas, bubble, hand]) e.setAttribute("aria-hidden", "true");
    root.append(canvas, bubble, hand);
    root.querySelector(".lost-links").append(again);
    const stage = root.querySelector(".lost-stage");
    const home = root.querySelector(".primary");
    const ctx = canvas.getContext("2d");
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    const [keeper, lost] = ["keeper.webp", "lost.webp"].map((name) => Object.assign(new Image(), { src: FOLDER + name, onload: () => draw(0) }));
    let px = 3, W = 0, H = 0, view = 0, top = 0, floor = 0, rock, wreck, land, goal, big = 5;
    let time = 0, last = 0, bits = [], poked = -9, said = null, shakeX = 0, shakeY = 0;

    /* ---------- Drawing with big pixels ---------- */

    function tile(art, index, above, x, y, { side = 1, turn = 0, pivot = 0, scale = 1 } = {}) {
      ctx.setTransform(1, 0, 0, 1, Math.round(x) + shakeX, Math.round(y - pivot * scale) + shakeY);
      ctx.rotate(turn);
      ctx.scale(side * scale, scale);
      ctx.drawImage(art, index * WIDTH, 0, WIDTH, HEIGHT, -MIDDLE, pivot - above, WIDTH, HEIGHT);
      ctx.setTransform(1, 0, 0, 1, shakeX, shakeY);
    }
    function dot(x, y, size, colour) { ctx.fillStyle = colour; ctx.fillRect(Math.round(x), Math.round(y), size, size); }
    function disc(x, y, r, colour) {
      ctx.fillStyle = colour;
      for (let i = -Math.floor(r); i <= r; i++) {
        const half = Math.round(Math.sqrt(r * r + 0.5 - i * i));
        ctx.fillRect(Math.round(x) - half, Math.round(y) + i, half * 2 + 1, 1);
      }
    }
    function line(x1, y1, x2, y2, colour) {
      const n = Math.max(1, Math.round(Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1))));
      for (let i = 0; i <= n; i++) dot(mix(x1, x2, i / n), mix(y1, y2, i / n), 1, colour);
    }
    function spray(n, x, y, colours, speed, life, up = 0) {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2, v = speed * (0.3 + Math.random() * 0.7);
        bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - up, age: 0, life: life * (0.5 + Math.random() * 0.5), colours, size: 1 + (Math.random() < 0.4) });
      }
    }

    /* ---------- The parts of the film ---------- */

    /** Something thrown from one place to another. It bounces once. */
    function toss(t, from, to, seconds, lift, spin) {
      const u = clamp((t - CUE.hit) / seconds), v = clamp((t - CUE.hit - seconds) / 0.3);
      return [mix(from[0], to[0], u), mix(from[1], to[1], u * u) - 4 * lift * u * (1 - u) - 20 * v * (1 - v), spin * u];
    }

    function meteor(t) {
      if (t >= CUE.hit) return;
      const k = part(t, CUE.meteor, CUE.hit);
      if (!k) return;
      const from = [W * 0.92, H * 0.05], to = [rock[0] + 6, rock[1] - 12];
      const u = k ** 2.2, r = 0.5 + 15 * k ** 3;
      const [x, y] = [mix(from[0], to[0], u), mix(from[1], to[1], u)];
      const far = Math.hypot(from[0] - to[0], from[1] - to[1]);
      const [dx, dy] = [(from[0] - to[0]) / far, (from[1] - to[1]) / far];
      for (const [size, long, colour] of [[1.25, 4.2, FIRE[2]], [1, 3, FIRE[1]], [0.7, 1.8, FIRE[0]]]) {
        for (let i = 12; i >= 0; i--) {
          const wave = r > 2 ? (noise(i + Math.floor(t * 18)) - 0.5) * r * 0.4 : 0;
          disc(x + dx * i / 12 * r * long + dy * wave, y + dy * i / 12 * r * long - dx * wave, r * size * (1 - i / 13), colour);
        }
      }
      if (r < 2) return;
      disc(x, y, r, STONE[1]);
      disc(x + r * 0.12, y - r * 0.12, r * 0.84, STONE[2]);
      for (const [a, b, c] of [[-0.35, 0.1, 0.24], [0.3, 0.35, 0.17], [0.1, -0.45, 0.2]]) disc(x + a * r, y + b * r, r * c, STONE[1]);
    }

    function world(t) {
      const dark = document.documentElement.dataset.theme !== "light";
      for (let i = 0; i < 60; i++) if (noise(i * 3) > 0.25 || Math.sin(time * 2 + i) > 0) dot(noise(i) * W, noise(i + 99) * (floor - 8), 1, dark ? SMOKE[i % 3] : STONE[4]);
      ctx.fillStyle = STONE[2];
      ctx.fillRect(-9, floor, W + 18, H - floor + 9);
      ctx.fillStyle = STONE[4];
      ctx.fillRect(-9, floor, W + 18, 1);
      ctx.fillStyle = STONE[3];
      ctx.fillRect(-9, floor + 1, W + 18, 2);
      for (let i = 0; i < W / 22; i++) {
        const [x, y, w] = [noise(i + 7) * W, floor + 5 + noise(i + 31) * 8, 4 + noise(i + 57) * 9];
        ctx.fillStyle = STONE[1];
        ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), 2);
        ctx.fillStyle = STONE[3];
        ctx.fillRect(Math.round(x) + 1, Math.round(y) + 2, Math.round(w) - 2, 1);
      }
      const [x, y] = rock;
      if (t < CUE.hit) {
        const drift = Math.round(Math.sin(t * 1.4) * 1.4);
        tile(keeper, KEEPER.rock, 24, x, y + drift);
        tile(keeper, KEEPER.tube + 7, 24, x + 18, y - 21 + drift);
        return;
      }
      const cooling = Math.min(2, Math.floor((t - CUE.hit) / 2));
      const [mx, my] = toss(t, [x + 6, y - 6], [wreck + 4, floor - 5], 0.5, 0, 0);
      disc(mx, my, 9, t < CUE.sit ? FIRE[2 - cooling % 2] : STONE[0]);
      disc(mx, my, 8, STONE[1]);
      disc(mx + 1, my - 1, 6, STONE[2]);
      const things = [
        [LOST.tripod, [x + 18, y - 9], [wreck - 34, floor - 3], 0.9, 40, -Math.PI * 2.5],
        [LOST.tubeBack, [x + 12, y - 18], [wreck - 20, floor - 3], 1.1, 52, Math.PI * 3.06],
        [LOST.tubeFront, [x + 24, y - 26], [wreck + 38, floor - 4], 1.25, 60, Math.PI * 4 + 0.15],
        ...SHARDS.map(([sx, sy, ex, ey], i) => [LOST.shard + i, [x + sx, y + sy], [wreck + ex, floor + ey], 0.75 + i * 0.07, 18 + i * 6, (i % 2 ? 1 : -1) * (Math.PI * 2 + 0.3 * i)]),
      ];
      things.forEach(([index, from, to, ...how], i) => {
        let [px1, py1, turn] = toss(t, from, to, ...how);
        if (i === 3) { // the piece that it tries to put back
          const up = smooth(part(t, CUE.kneel + 0.5, CUE.kneel + 1.2)), off = part(t, CUE.kneel + 1.7, CUE.kneel + 2.1);
          px1 = mix(mix(px1, wreck - 8, up), wreck - 27, off);
          py1 = mix(mix(py1, floor - 17, up), floor - 3, off * off);
          turn += off * 3;
        }
        tile(lost, index, 24, px1, py1, { turn });
      });
    }

    /** Where the astronaut is, and which picture shows it. */
    function actor(t) {
      const beat = (n, rate) => (calm.matches ? 0 : Math.floor(t * rate) % n);
      const middle = view / 2 + 20 * big; // its feet, when it hangs in the middle of the screen
      if (t < CUE.hit) {
        const drift = Math.sin(t * 1.4) * 1.4;
        if (t < CUE.notice) return { art: keeper, index: KEEPER.watch + beat(2, 1), x: rock[0], y: rock[1] + drift };
        if (t < CUE.panic) return { art: lost, index: LOST.notice, x: rock[0], y: rock[1] + drift };
        return { art: keeper, index: KEEPER.hang + beat(4, 10), x: rock[0] + Math.sin(t * 9) * 5, y: rock[1] - Math.abs(Math.sin(t * 13)) * 4 };
      }
      if (t < CUE.glass) {
        const u = part(t, CUE.hit, CUE.glass);
        return { art: lost, index: LOST.splat, x: mix(rock[0], W / 2, u), y: mix(rock[1], middle, u), scale: mix(1, big, u * u), turn: (1 - u) * Math.PI * -4 };
      }
      if (t < CUE.drop) {
        const flat = Math.exp(-(t - CUE.glass) * 9); // it is pressed flat for a moment
        return { art: lost, index: LOST.splat + (t > CUE.slide ? beat(2, 6) : 0), x: W / 2, y: middle + 16 * part(t, CUE.slide, CUE.drop) ** 2, scale: big * (1 + 0.12 * flat) };
      }
      if (t < CUE.ground) {
        const u = part(t, CUE.drop, CUE.ground);
        return { art: lost, index: LOST.splat, x: mix(W / 2, land + 16, u), y: mix(middle + 16, floor - 6, u * u), scale: mix(big, 1, Math.sqrt(u)), turn: -Math.PI / 2 * u - Math.PI * 2 * u, pivot: 20 * (1 - u) };
      }
      if (t < CUE.sit) {
        const u = part(t, CUE.ground, CUE.ground + 0.35);
        return { art: lost, index: LOST.lie + (t % 1.4 > 1.1), x: land + 16, y: floor - 6 - 24 * u * (1 - u), turn: -Math.PI / 2 };
      }
      if (t < CUE.walk) return { art: lost, index: LOST.cry + beat(2, 5), x: land, y: floor };
      const work = wreck - 40;
      if (t < CUE.kneel) return { art: lost, index: LOST.walk + beat(4, 7), x: mix(land, work, part(t, CUE.walk, CUE.kneel)), y: floor };
      if (t < CUE.stand) {
        const s = t - CUE.kneel;
        const reach = smooth(part(s, 0, 0.5)) * 18;
        return { art: lost, index: s < 0.75 ? LOST.hold : s < 1.75 ? LOST.lift : LOST.cry, x: work + reach, y: floor };
      }
      if (t < CUE.fly) return { art: lost, index: LOST.walk, x: work + 18, y: floor - (sputters(t) ? 5 * Math.abs(Math.sin(t * 14)) : 0), fire: sputters(t) };
      const from = [work + 18, floor];
      if (t < CUE.home) {
        const u = smooth(part(t, CUE.fly, CUE.home));
        return { art: keeper, index: KEEPER.fly + beat(2, 8), x: mix(from[0], goal[0], u) + Math.sin(u * Math.PI * 2) * 26, y: mix(from[1], goal[1], u), side: u < 0.3 || goal[0] > from[0] ? 1 : -1, turn: Math.sin(u * Math.PI * 2) * -0.25, pivot: 20, fire: true };
      }
      return { art: lost, index: LOST.point + beat(2, 3), x: goal[0] + (calm.matches ? 0 : Math.sin(t * 0.9) * 4), y: goal[1] + (calm.matches ? 0 : Math.sin(t * 2.1) * 2), fire: true };
    }
    /** The jetpack coughs twice before it starts. */
    const sputters = (t) => [0.5, 1.05].some((s) => t - CUE.stand > s && t - CUE.stand < s + 0.28);

    function cracks(t) {
      if (t < CUE.glass || t > CUE.sit) return;
      ctx.globalAlpha = 1 - part(t, CUE.ground, CUE.sit);
      const grow = part(t, CUE.glass, CUE.glass + 0.12);
      for (let i = 0; i < 13; i++) {
        let [x, y, a] = [W / 2, view / 2, (i / 13) * Math.PI * 2 + noise(i) * 0.3];
        for (let j = 0; j < 5; j++) {
          const long = Math.max(W, view) * (0.05 + noise(i * 7 + j) * 0.09) * grow;
          a += (noise(i * 5 + j) - 0.5) * 0.7;
          const [x2, y2] = [x + Math.cos(a) * long, y + Math.sin(a) * long];
          line(x, y, x2, y2, document.documentElement.dataset.theme === "light" ? STONE[3] : j < 2 ? "#ffffff" : SMOKE[1]);
          if (j === 1 || j === 3) line(x2, y2, x2 + Math.cos(a + 1) * long * 0.6, y2 + Math.sin(a + 1) * long * 0.6, SMOKE[2]);
          [x, y] = [x2, y2];
        }
      }
      ctx.globalAlpha = 1;
    }

    /** Sparks, smoke and tears that belong between two moments. */
    function effects(from, t, dt, a) {
      const passes = (cue) => from < cue && t >= cue;
      if (passes(CUE.hit)) { spray(90, ...rock, FIRE, 150, 1.1, 20); spray(50, ...rock, SMOKE, 80, 1.8, 20); }
      if (passes(CUE.glass)) spray(50, W / 2, view / 2, SMOKE, 190, 0.7);
      if (passes(CUE.ground)) spray(26, land, floor, SMOKE, 45, 0.8, 12);
      if (passes(CUE.kneel + 2.1)) spray(14, wreck - 27, floor, SMOKE, 30, 0.7, 10);
      const often = (rate) => Math.random() < rate * dt;
      if (t > CUE.hit && often(t < CUE.walk ? 14 : 5)) spray(1, wreck + 4 + (Math.random() - 0.5) * 16, floor - 12, SMOKE, 5, 2.4, 16);
      if (t >= CUE.sit && t < CUE.walk && often(26)) bits.push({ x: a.x + (Math.random() < 0.5 ? -6 : 7), y: a.y - 14, vx: (Math.random() - 0.5) * 36, vy: -22, gravity: 130, age: 0, life: 0.8, colours: ["#a9d4ff", "#8dbbff"], size: 1 });
      if (a.fire && often(40)) spray(1, a.x - 7 * (a.side ?? 1), a.y + 3, t < CUE.fly ? SMOKE : [...FIRE, SMOKE[1]], 9, 0.7, -26);
      for (const b of bits) {
        b.age += dt;
        b.vy += (b.gravity ?? 0) * dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        if (!b.gravity) { b.vx *= 1 - 2 * dt; b.vy *= 1 - 2 * dt; }
      }
      bits = bits.filter((b) => b.age < b.life && b.y < floor + 2);
    }

    function draw(dt) {
      if (!W || !keeper.naturalWidth || !lost.naturalWidth) return;
      const from = time, t = time = calm.matches ? CUE.home : time + dt;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const jolt = [CUE.hit, CUE.glass].reduce((sum, cue) => sum + (t > cue && !calm.matches ? 7 * Math.exp(-(t - cue) * 7) : 0), 0);
      shakeX = Math.round(Math.sin(t * 71) * jolt);
      shakeY = Math.round(Math.cos(t * 59) * jolt);
      ctx.setTransform(1, 0, 0, 1, shakeX, shakeY);
      const a = actor(t);
      const pokedFor = t - poked;
      const playing = pokedFor >= 0 && pokedFor < 1.4;
      if (playing && t >= CUE.home) Object.assign(a, { art: keeper, index: KEEPER.cheer + Math.floor(t * 6) % 2, turn: smooth(clamp(pokedFor / 0.8)) * Math.PI * 2, pivot: 20 });
      if (!calm.matches) effects(from, t, dt, a);

      world(t);
      meteor(t);
      const blast = part(t, CUE.hit, CUE.hit + 0.45);
      if (blast > 0 && blast < 1) for (const [r, colour] of [[52, FIRE[2]], [40, FIRE[1]], [26, FIRE[0]]]) { ctx.globalAlpha = 1 - blast; disc(...rock, r * Math.sqrt(blast), colour); }
      ctx.globalAlpha = 1;
      const front = (a.scale ?? 1) > 1;
      if (front) cracks(t);
      if (a.fire) tile(keeper, KEEPER.flame + Math.floor(t * 16) % 4, 8, a.x - 7 * (a.side ?? 1), a.y - 4, { side: a.side });
      if (t >= CUE.sit + 0.6 && t < CUE.kneel) { ctx.fillStyle = "#8dbbff"; const wide = Math.round(12 * part(t, CUE.sit + 0.6, CUE.walk)); ctx.fillRect(land - wide, floor + 1, wide * 2, 2); } // a puddle of tears
      tile(a.art, a.index, 40, a.x, a.y, a);
      if (!front) cracks(t);
      for (const b of bits) dot(b.x, b.y, b.size, b.colours[Math.floor((b.age / b.life) * b.colours.length)]);
      if (t >= CUE.ground && t < CUE.sit) for (let i = 0; i < 3; i++) dot(land - 5 + Math.cos(t * 5 + i * 2.1) * 9, floor - 18 + Math.sin(t * 5 + i * 2.1) * 3, 2, FIRE[1]);

      const words = playing ? latest(POKES, poked) : t < CUE.home ? latest(LINES, t) : AT_HOME[Math.floor((t - CUE.home) / 5) % AT_HOME.length];
      const lying = t >= CUE.ground && t < CUE.sit;
      if (words !== said) {
        said = words;
        bubble.textContent = words;
        bubble.hidden = !words;
      }
      const under = t >= CUE.home; // near the button there is only room below it
      bubble.classList.toggle("under", under);
      const x = lying ? land : a.x, half = bubble.offsetWidth / 2 + 10, middle = x * px;
      const left = clamp(middle, half, Math.max(half, root.clientWidth - half));
      bubble.style.left = `${left}px`;
      bubble.style.setProperty("--tail", `${middle - left}px`);
      bubble.style.top = `${under ? (a.y + 12) * px : Math.max(top * px + 56, (a.y - (lying ? 18 : t < CUE.hit ? 38 : 34)) * px)}px`;
      hand.hidden = t < CUE.ground || (t >= CUE.fly && t < CUE.home);
      hand.style.transform = `translate(${Math.round(x * px - hand.offsetWidth / 2)}px, ${Math.round((a.y - 34) * px)}px)`;
    }

    function resize() {
      const [w, h] = [root.clientWidth, root.clientHeight];
      if (!w) return;
      px = w < 700 ? 2 : w >= 1700 && innerHeight >= 950 ? 4 : 3;
      [W, H, view] = [Math.ceil(w / px), Math.ceil(h / px), Math.min(h, innerHeight) / px];
      Object.assign(canvas, { width: W, height: H });
      canvas.style.width = `${W * px}px`;
      canvas.style.height = `${H * px}px`;
      hand.style.width = `${30 * px}px`;
      hand.style.height = `${38 * px}px`;
      ctx.imageSmoothingEnabled = false;
      const box = root.getBoundingClientRect(), link = home.getBoundingClientRect();
      top = (stage.getBoundingClientRect().top - box.top) / px;
      floor = H - 16;
      const spread = Math.min(60, W * 0.24);
      rock = [Math.round(W / 2), Math.round(Math.min(floor - 26, top + (floor - top) * 0.62))];
      wreck = Math.round(W / 2 + spread * 0.75);
      land = Math.round(W / 2 - spread);
      goal = [(link.left + link.width / 2 - box.left) / px, top + 42];
      big = Math.max(2, Math.min(W / 36, view / 46));
      draw(0);
    }

    function tick(ms) {
      if (!root.isConnected) return size.disconnect();
      const dt = Math.min(0.1, Math.max(0, (ms - last) / 1000));
      last = ms;
      if (!calm.matches) draw(dt);
      again.hidden = calm.matches;
      requestAnimationFrame(tick);
    }

    const size = new ResizeObserver(resize);
    size.observe(root);
    const seek = (t) => { time = t; bits = []; poked = -9; draw(0); };
    again.addEventListener("click", () => seek(0));
    hand.addEventListener("click", () => { poked = time; });
    requestAnimationFrame(tick);
    return { CUE, seek, get time() { return time; } };
  };
})();
