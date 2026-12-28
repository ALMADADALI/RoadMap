/* The film on the "page not found" page: something hits the astronaut's rock and throws it against the screen,
   and in the end it flies up to the button that leads home. Every visit shows the next of seventy mixes of fourteen
   disasters and five moods, on three planets and with other words. One clock moves everything, so seek() can show any moment.
   Decoration only: the words and links of the page work without it. Copied to site/lost.js by the bundler. */
window.lostScene = (() => {
  "use strict";
  const FILE = (name) => new URL(`pixel/${name}${new URL(document.currentScript.src).search}`, document.currentScript.src).href;
  const PICTURES = ["keeper.webp", "lost.webp"].map(FILE);
  // When each part starts, in seconds.
  const CUE = { meteor: 0.6, notice: 2.3, panic: 3.4, hit: 4.4, glass: 4.95, slide: 5.8, drop: 6.5, ground: 7.1, sit: 9, walk: 12.4, kneel: 14, stand: 16.8, fly: 18.6, home: 20.6 };
  // Tiles in keeper.webp (see js/keeper.js) and in lost.webp (see scripts/pixel/export.mjs).
  const KEEPER = { watch: 2, face: 7, cheer: 13, hang: 15, fly: 19, tube: 21, rock: 37, flame: 38 };
  const LOST = { splat: 0, lie: 2, cry: 4, walk: 6, hold: 10, lift: 11, point: 12, notice: 14, shard: 15, tripod: 22, tubeFront: 23, tubeBack: 24, rage: 25, march: 27, kick: 29, hop: 30, peek: 31, saucer: 32, pilot: 34, phone: 36, tea: 38, leg: 40, paw: 41, pointer: 42, bug: 43, duck: 45, cloud: 46, whale: 47, scooter: 49, courier: 51, hacker: 52, lock: 53, bait: 54, horse: 55, bot: 56 };
  const [WIDTH, HEIGHT, MIDDLE] = [64, 48, 30];
  const FIRE = ["#fff0c0", "#ffcb6b", "#ff8a70"];
  const SMOKE = ["#d9deee", "#aab4d6", "#7480ad"];
  const STONE = ["#141a3c", "#29324f", "#414c73", "#626e99", "#8f9ac0"];
  // The pieces of the rock: where each one sits in the whole rock (as in export.mjs), and where it lands beside the wreck.
  const SHARDS = [[-21, 3, -27, -3], [-10, 6, -15, -4], [-2, 14, -5, -4], [3, 4, 5, -9], [13, 8, 14, -5], [22, 3, 26, -3], [9, 14, 1, -15]];
  // From dark to light: the moon, a red planet and an ice planet.
  const GROUNDS = [STONE, ["#3a1420", "#5c2430", "#8a3d3a", "#b5604a", "#d98a62"], ["#12304a", "#1f4f73", "#3a7fa6", "#6fb3cf", "#b5e0ee"]];
  // What it says, and when. Every film picks one line from each list. The visitor says the lines that start with ">".
  const DISASTERS = {
    meteor: [[0.4, "Such a quiet night.", "One star, two stars, three stars.", "I love my job."], [CUE.notice, "Is that star getting bigger?", "Stars don't move. Do they?", "That one is new."], [CUE.panic, "Oh no. Oh no!", "Not my rock!", "Duck!"]],
    saucer: [[0.4, "Nobody ever visits me.", "It's a bit lonely up here."], [CUE.notice, "A visitor!", "Is that my pizza?", "Hello? Who is that?"], [CUE.panic, "Slow down. Slow down!", "Brakes! Use the brakes!"]],
    hole: [[0.4, "What a lovely dark sky.", "Time for a cup of tea."], [CUE.notice, "Who turned off that star?", "Why is it so dark there?"], [CUE.panic, "It's pulling me in!", "Hold on, telescope!"]],
    bug: [[0.4, "No bugs tonight. Perfect.", "All systems are fine."], [CUE.notice, "What is buzzing?", "I think there is a bug."], [CUE.panic, "Stop eating my rock!", "Shoo! Shoo!", "That's my floor!"]],
    pointer: [[0.4, "My rock. My safe little file.", "I should make a backup."], [CUE.notice, "Is that a mouse?", "Who is moving that arrow?"], [CUE.panic, "> Delete this rock?", "> Move to trash?"], [CUE.panic + 0.55, "No! Cancel!", "Don't click!"]],
    cat: [[0.4, "It feels like someone is watching.", "Did something purr?"], [CUE.notice, "Why does the sky have eyes?", "Those stars just blinked."], [CUE.panic, "No. Bad cat. Bad cat!", "Don't push it. Don't!"]],
    duck: [[0.4, "Bath time was nice.", "What a calm evening."], [CUE.notice, "What is that yellow star?", "Is the sun coming back?"], [CUE.panic, "Duck! A real duck!", "Duck!"]],
    storm: [[0.4, "No rain in space. I love it.", "The weather is always good here."], [CUE.notice, "A cloud? In space?", "That isn't possible."], [CUE.panic, "My telescope is made of metal!", "Not the telescope!"]],
    ransom: [[0.4, "Who needs a lock out here?", "I will make a backup tomorrow."], [CUE.notice, "Who is that in the hood?", "Nice laptop. Wait, it flies?"], [CUE.panic, "> Pay me, or lose your rock!", "> Your rock is locked. Pay up!"], [CUE.panic + 0.6, "I only have cheese!", "Never!"]],
    whale: [[0.4, "Just me and the stars.", "I hope nobody is hungry."], [CUE.notice, "Aww. A whale!", "Is that whale smiling at me?"], [CUE.panic, "I am not food!", "Close your mouth!"]],
    phishing: [[0.4, "I never win anything.", "No mail today."], [CUE.notice, "A letter? For me?", "I won a new telescope?"], [CUE.panic, "> Click here! Quick! Quick!", "> Only two seconds left!"], [CUE.panic + 0.6, "This smells like fish.", "Hm. Who sent this?"]],
    pizza: [[0.4, "I ordered a pizza an hour ago.", "I'm so hungry."], [CUE.notice, "My pizza is coming!", "Finally! Dinner!"], [CUE.panic, "Too fast. Too fast!", "Park it. Don't throw it!"]],
    trojan: [[0.4, "Is it my birthday?", "I like presents."], [CUE.notice, "A wooden horse? How nice!", "A gift! Who sent it?"], [CUE.panic, "Why does it have red eyes?", "Something is moving in there!"]],
    ddos: [[0.4, "I would love a visitor.", "So few visitors today."], [CUE.notice, "Oh, hello little robot!", "Two visitors! Three!"], [CUE.panic, "Too many! One at a time!", "The rock can't hold you all!"]],
  };
  // After a security story it says what to learn from it.
  const TIPS = {
    ransom: ["Keep a backup that is not connected. It beats ransomware.", "A tested backup is better than paying a ransom."],
    phishing: ["Does a message rush you? Stop, and check who sent it.", "Don't use the link in a strange mail. Open the real site yourself."],
    trojan: ["Only install programs from people you trust.", "A free gift can hide a Trojan. Check the source first."],
    ddos: ["Too many requests can stop a website. That is a DDoS attack.", "In a DDoS attack, many machines ask at the same time."],
    bug: ["Every program has bugs. Updates fix many of them.", "Some bugs open a door for attackers. Install your updates."],
    pointer: ["Make backups. Everybody clicks the wrong thing one day."],
  };
  // What the visitor says after the crash.
  const REPLIES = {
    saucer: ["> Sorry! I'm still learning.", "> Oops. Wrong planet.", "> Where is the brake?"],
    bug: ["> I'm not a bug. I'm a feature!", "> Burp. Tasty rock.", "> Works on my machine."],
    pointer: ["> Oops. Wrong file.", "> Is there an undo button?", "> It isn't in the trash."],
    cat: ["> Meow.", "> Purr. Again?", "> It was too close to the edge."],
    duck: ["> Quack.", "> Squeak!", "> Did somebody call me?"],
    storm: ["> Sorry. Bad mood today.", "> Boom. That was me.", "> Do you like rain?"],
    ransom: ["> You have a backup? Oh no.", "> Please pay. I have rent.", "> I forgot the key."],
    whale: ["> Achoo! Sorry.", "> You taste like metal.", "> I'm allergic to rocks."],
    phishing: ["> Too small. I'll throw it back.", "> No bite today.", "> You read the address? Unfair!"],
    pizza: ["> That's twelve coins, please.", "> It's still warm!", "> Is this number 404?"],
    trojan: ["> Thanks for letting us in!", "> Surprise!", "> Nobody checks the horse."],
    ddos: ["> We only wanted to say hello.", "> Hello! Hello! Hello!", "> Is this the queue?"],
  };
  const MOODS = {
    cry: [[CUE.sit, "My telescope!", "It was a birthday present!"], [CUE.sit + 1.8, "And my rock.", "I just cleaned that rock."], [CUE.walk, "Maybe I can fix it.", "Don't cry. Fix it."], [CUE.kneel, "This goes here.", "Easy. Like a puzzle."], [CUE.kneel + 1.9, "Or not.", "I need glue."]],
    angry: [[CUE.sit, "That's it. I'm angry!", "Who did this?!"], [CUE.sit + 1.8, "I will write a letter!", "Not on a Monday!"], [CUE.walk, "Out of my way.", "Silly rock."], [CUE.kneel, "Take that!"], [CUE.kneel + 0.9, "My foot! My foot!", "Bad idea. Bad idea!"]],
    search: [[CUE.sit, "Where is my telescope?", "Did you see my telescope?"], [CUE.sit + 1.8, "Not here.", "Not under me."], [CUE.walk, "There it is!", "Found it!"], [CUE.kneel + 0.4, "I can see...", "Let me look..."], [CUE.kneel + 1.6, "Nothing. It's broken.", "My own thumb."]],
    phone: [[CUE.sit, "Hello? Is this support?", "Hi. I have a small problem."], [CUE.sit + 1.8, "My rock broke. Yes, all of it.", "Error 404. My house."], [CUE.walk, "Restart it? It's a rock!", "No, I can't turn it off and on."], [CUE.kneel, "Yes, I can hold.", "I am number 9,000 in the line?"], [CUE.kneel + 1, "La la la, la la...", "This music is terrible."], [CUE.kneel + 2, "They hung up!", "Hello? Hello?!"]],
    fine: [[CUE.sit, "It's fine. Everything is fine.", "Good. Time for tea."], [CUE.sit + 1.8, "I like it better this way.", "Who needs a rock?"], [CUE.walk, "Let me sit over there.", "Look, a lovely ruin."], [CUE.kneel, "Ahh. So peaceful.", "Nothing can go wrong now."], [CUE.kneel + 1.4, "Okay. It's not fine.", "Of course."]],
  };
  const ALWAYS = [[CUE.hit, ""], [CUE.ground + 0.3, "Ouch.", "Is your screen okay?", "I saw stars. Real ones.", "I liked that rock.", "Did you see that?!", "Who put a window there?"], [CUE.stand, "My tools are at home.", "I need my toolbox.", "New plan: go home.", "I need help. And snacks."], [CUE.fly, ""]];
  const AT_HOME = ["Come on, let's go home!", "Press the button above me.", "I need my tools.", "Up here! This button!", "Home is one click away.", "My arm is getting tired.", "This page is gone. Your lessons are fine.", "I can wait. I have fuel for a week.", "My insurance won't believe this.", "Is this how you spell 404?", "Your next lesson misses you.", "Look, no hands!"];
  const POKES = [[CUE.ground, "Ow! Don't poke me.", "Five more minutes.", "I'm resting."], [CUE.sit, "Hey!", "Not now, please.", "One moment!"], [CUE.walk, "I'm busy.", "Do you have any glue?", "Careful, sharp rocks."], [CUE.home, "Wheee!", "Again! Again!", "That tickles!", "Do a barrel roll!"]];

  const FILMS = Object.keys(DISASTERS).length * Object.keys(MOODS).length;
  const FIERY = ["meteor", "saucer", "hole", "pointer", "storm", "ransom", "pizza", "trojan"]; // the others make dust instead of fire

  const clamp = (v, low = 0, high = 1) => Math.min(high, Math.max(low, v));
  const mix = (a, b, u) => a + (b - a) * u;
  const smooth = (u) => u * u * (3 - 2 * u);
  const part = (t, from, to) => clamp((t - from) / (to - from));
  const latest = (list, t) => list.findLast(([from]) => t >= from) ?? [0, ""];
  const pick = (list) => list[Math.floor(Math.random() * list.length)];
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
    const [keeper, lost] = PICTURES.map((src) => Object.assign(new Image(), { src, onload: () => draw(0) }));
    let px = 3, W = 0, H = 0, view = 0, top = 0, floor = 0, rock, wreck, land, goal, big = 5;
    let time = 0, last = 0, bits = [], poked = -9, pokeWords = "", said = null, shakeX = 0, shakeY = 0;
    let cloud = [0, 0];
    let show = 0, disaster, mood, planet, lines, homeLines, centre, talker = [0, 0];

    /** Chooses the film by its number. Neighbours never share their disaster or their mood. */
    function choose(n) {
      const [disasters, moods] = [Object.keys(DISASTERS), Object.keys(MOODS)];
      show = n % FILMS;
      const round = Math.floor(show / disasters.length);
      disaster = disasters[show % disasters.length];
      mood = moods[((show % disasters.length) + round) % moods.length];
      planet = GROUNDS[(show * 2 + round) % 3];
      lines = [...DISASTERS[disaster], ...ALWAYS, ...MOODS[mood]].map(([at, ...words]) => [at, pick(words)]);
      if (REPLIES[disaster]) lines.find(([at]) => at === CUE.sit + 1.8)[1] = pick(REPLIES[disaster]);
      lines.sort((a, b) => a[0] - b[0]);
      homeLines = AT_HOME.slice(1).sort(() => Math.random() - 0.5);
      homeLines.unshift(AT_HOME[0], ...(TIPS[disaster] ? [pick(TIPS[disaster])] : []));
    }
    function next() {
      let n = 0;
      try { n = Number(localStorage.getItem("cms_film")) || 0; localStorage.setItem("cms_film", (n + 1) % FILMS); } catch { n = Math.floor(Math.random() * FILMS); } // storage is blocked
      choose(n);
    }
    next();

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

    /** What comes closer: small and slow at first, then big and fast. */
    function danger(t) {
      const k = part(t, CUE.meteor, CUE.hit);
      if (disaster === "hole") return hole(t, k);
      if (VISITORS[disaster]) return VISITORS[disaster](t);
      if (!k || t >= CUE.hit) return;
      if (disaster === "saucer") {
        const u = k ** 2.4, wild = part(t, CUE.panic, CUE.hit);
        const [x, y] = [mix(W * 0.08, rock[0], u) + Math.sin(t * 5) * 12 * (1 - u), mix(H * 0.08, rock[1] - 14, u) + Math.sin(t * 3.1) * 7 * (1 - u)];
        if (wild && Math.random() < 0.5) spray(1, x, y, SMOKE, 12, 0.8, 8);
        return tile(lost, LOST.saucer, 24, x, y, { scale: 0.12 + 1.25 * k ** 2, turn: Math.sin(t * 4) * 0.12 + Math.sin(t * 23) * 0.3 * wild });
      }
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

    const swing = (t, speed, size) => (calm.matches ? 0 : Math.sin(t * speed) * size);
    /** Little robots that run around on the ground after the crash. */
    function bots(t, n) {
      const spread = Math.min(W * 0.3, 90);
      for (let i = 0; i < n; i++) {
        const [x, y] = toss(t, rock, [wreck + 20 + (noise(i + 3) - 0.35) * spread, floor - 6], 0.6 + noise(i) * 0.5, 30 + noise(i + 9) * 50, 0);
        const run = t > CUE.ground ? swing(t + i * 3, 0.9 + noise(i) * 0.8, 14) : 0;
        tile(lost, LOST.bot + (calm.matches ? 0 : Math.floor(t * 9 + i) % 2), 24, clamp(x + run, 8, W - 8), y, { scale: 0.85 });
        if (!i) talker = [clamp(x + run, 8, W - 8), floor - 20];
      }
    }
    /** These stay after the crash. Each one draws itself, and sets where its words belong. */
    const VISITORS = { // each one draws after the rock and before the astronaut
      bug(t) {
        const k = part(t, CUE.meteor, CUE.panic), u = k ** 1.8, eats = t > CUE.panic && t < CUE.hit;
        const from = [W * 0.95, top * 0.8], bite = [rock[0] + 37, rock[1] - 6], rest = [Math.min(W - 24, wreck + 56), floor - 13];
        let [x, y] = [mix(from[0], bite[0], u) + swing(t, 7, 9 * (1 - u)), mix(from[1], bite[1], u) + swing(t, 9, 7 * (1 - u))];
        if (eats) x -= 9 * part(t, CUE.panic, CUE.hit) + swing(t, 26, 1.5);
        if (t >= CUE.hit) { const v = part(t, CUE.hit, CUE.hit + 0.6); [x, y] = [mix(x, rest[0], v), mix(y, rest[1], v * v) - 60 * v * (1 - v)]; }
        if (k) tile(lost, LOST.bug + Math.floor(t * (eats || k < 1 ? 14 : 2)) % 2, 24, x, y, { scale: 0.15 + 0.95 * u });
        talker = [x - 14, y - 13];
      },
      pointer(t) {
        const k = part(t, CUE.meteor, CUE.panic), u = smooth(k ** 1.6);
        const click = t > CUE.hit - 0.14 && t < CUE.hit + 0.1 ? 0.8 : 1, gone = part(t, CUE.fly, CUE.home);
        const v = smooth(part(t, CUE.hit + 0.3, CUE.sit));
        let [x, y] = [mix(W * 0.9, rock[0] + 8, u) + swing(t, 3, 14 * (1 - u)), mix(H * 0.08, rock[1] - 4, u)];
        [x, y] = [mix(x, wreck + 14, v) + swing(t, 1.7, 3 * v) + gone * W * 0.5, mix(y, floor - 48, v) + swing(t, 2.3, 2 * v) - gone * H];
        if (t > CUE.panic + 0.1 && t < CUE.hit) { // the dotted frame around the rock
          const [x0, y0, w, h] = [rock[0] - 34, rock[1] - 38, 70, 62], step = Math.floor(t * 14);
          const frame = (i, a, b) => { if ((i + step) % 6 < 3) dot(a, b, 1, "#ffcb6b"); };
          for (let i = 0; i <= w; i++) { frame(i, x0 + i, y0); frame(-i + 600, x0 + i, y0 + h); }
          for (let i = 0; i <= h; i++) { frame(-i + 600, x0, y0 + i); frame(i, x0 + w, y0 + i); }
        }
        if (k) tile(lost, LOST.pointer, 2, x, y, { scale: (0.2 + 0.9 * u) * click });
        talker = [x + 8, y - 5];
      },
      cat(t) {
        // Its eyes open in the sky, and follow what happens.
        const [ex, ey] = [W * (W > 300 ? 0.84 : 0.8), top + (W > 300 ? 16 : 22)], open = part(t, CUE.notice - 0.7, CUE.notice - 0.2) * (calm.matches || t % 3.3 > 0.15 ? 1 : 0.1);
        const look = t < CUE.hit ? -2 : t < CUE.sit ? 0 : -1;
        if (open) for (const s of [-1, 1]) {
          ctx.fillStyle = "#ffcb6b";
          for (let i = -7; i <= 7; i++) { const half = Math.round(Math.sqrt(1 - (i / 7.5) ** 2) * 6 * open); ctx.fillRect(Math.round(ex + s * 12 + i), Math.round(ey - half), 1, half * 2 + 1); }
          ctx.fillStyle = "#141a3c";
          const slit = Math.round(5 * open);
          ctx.fillRect(Math.round(ex + s * 12 + look) - 1, Math.round(ey - slit), t > CUE.panic && t < CUE.sit ? 5 : 2, slit * 2 + 1);
        }
        talker = [ex, ey + 30]; // its words fit under the eyes
        const down = smooth(part(t, CUE.panic, CUE.panic + 0.35)) * (1 - smooth(part(t, CUE.hit + 0.25, CUE.hit + 0.9)));
        if (!down) return;
        const pat = Math.sin(part(t, CUE.panic + 0.4, CUE.panic + 0.65) * Math.PI) * 12, swipe = part(t, CUE.hit - 0.12, CUE.hit + 0.15);
        const [x, y] = [rock[0] - 50 + pat + 110 * smooth(swipe), mix(-30, rock[1] - 12, down)];
        for (let up = y - 48; up > -48; up -= 48) tile(lost, LOST.leg, 24, x, up);
        tile(lost, LOST.paw, 24, x, y);
      },
      duck(t) {
        const k = part(t, CUE.meteor, CUE.hit), rest = Math.min(W - 26, wreck + 66);
        if (!k) return;
        if (t < CUE.hit) return tile(lost, LOST.duck, 24, mix(W * 0.7, rock[0] + 4, k ** 2), mix(-10, rock[1] - 22, k ** 2.4), { scale: 0.1 + 1.2 * k ** 2.2, turn: swing(t, 5, 0.25) });
        const s = t - CUE.hit, jump = Math.abs(Math.cos(s * 4.2)) * 70 * Math.exp(-s * 1.1); // it jumps like a ball
        const x = mix(rock[0], rest, part(s, 0, 1.6)), y = floor - 17 - (s < 4 ? jump : 0);
        tile(lost, LOST.duck, 24, x, Math.min(y, floor - 17), { turn: s < 4 ? swing(t, 6, 0.3 * Math.exp(-s)) : 0, scale: 1 });
        talker = [x + 6, floor - 38];
      },
      storm(t) {
        const u = smooth(part(t, CUE.meteor, CUE.panic)), sky = Math.max(top + 12, rock[1] - 62), v = smooth(part(t, CUE.drop, CUE.sit + 0.3)), gone = part(t, CUE.stand, CUE.home);
        const x = mix(mix(-40, rock[0] + 34, u), t < CUE.drop ? 0 : actor(Math.min(t, CUE.stand - 0.01)).x + 2, v) + gone ** 2 * W, y = mix(sky, floor - 76, v) + swing(t, 1.6, 2);
        const bolt = (x2, y2, seed) => { // a zigzag
          let [a, b] = [x, y + 9];
          for (let i = 1; i <= 6; i++) {
            const [c, d] = [mix(x, x2, i / 6) + (i < 6 ? (noise(seed + i) - 0.5) * 16 : 0), mix(y + 9, y2, i / 6)];
            for (const w of [-1, 0, 1]) line(a + w, b, c + w, d, w ? "#ffcb6b" : "#fffdf6");
            [a, b] = [c, d];
          }
        };
        if (t > CUE.panic + 0.3 && t < CUE.panic + 0.42) bolt(x + 40, y + 46, 5); // a warning
        if (t > CUE.hit - 0.1 && t < CUE.hit + 0.16) bolt(rock[0] + 28, rock[1] - 28, 9);
        if (gone < 1) tile(lost, LOST.cloud, 24, x, y, { scale: 0.45 + 0.6 * u });
        talker = [x, y - 14];
        cloud = [x, y];
      },
      whale(t) {
        const u = smooth(part(t, CUE.meteor, CUE.panic) ** 1.5), v = smooth(part(t, CUE.hit + 0.3, CUE.sit)), gone = part(t, CUE.stand, CUE.home) ** 2;
        const size = 0.25 + 1.35 * u - 0.5 * v, sneeze = t > CUE.hit ? 12 * Math.exp(-(t - CUE.hit) * 5) : 0;
        const breath = t < CUE.hit ? 6 * part(t, CUE.hit - 0.25, CUE.hit) : 0; // ah... ah... achoo!
        const x = mix(mix(W * 1.05, centre[0] + 34, u), Math.min(W - 34, W * 0.78), v) + sneeze + breath + gone * W * 0.5;
        const y = mix(mix(top * 0.7, centre[1] - 4, u), top + 34, v) + swing(t, 1.8, 3);
        tile(lost, LOST.whale + ((t > CUE.notice + 0.6 && t < CUE.hit + 0.5) ? 1 : 0), 24, x, y, { scale: size, turn: breath * 0.02 });
        talker = [x - 14, y - 18];
      },
      pizza(t) {
        const k = part(t, CUE.meteor, CUE.hit), u = k ** 2.2;
        if (!k) return;
        if (t < CUE.hit) return tile(lost, LOST.scooter, 24, mix(-20, rock[0] - 8, u) + swing(t, 4, 10 * (1 - u)), mix(top * 0.6, rock[1] - 12, u) + swing(t, 6, 8 * (1 - u)), { scale: 0.2 + 1.1 * k ** 2, turn: 0.15 + swing(t, 15, 0.2 * k) });
        const v = part(t, CUE.hit, CUE.hit + 0.6), up = part(t, CUE.sit, CUE.sit + 0.5), x = Math.min(W - 16, wreck + 58);
        tile(lost, LOST.scooter + (up ? 1 : 0), 24, mix(rock[0], wreck + 6, v), mix(rock[1], floor - 9, v * v), { turn: 3.5 * v });
        if (up) tile(lost, LOST.courier, 40, x, floor - (calm.matches ? 0 : Math.abs(Math.sin(t * 6)) * 3 * (1 - part(t, CUE.sit + 3, CUE.sit + 4))) + 12 * (1 - up));
        talker = [x, floor - 32];
      },
      ransom(t) {
        const u = smooth(part(t, CUE.meteor, CUE.panic) ** 1.6), v = smooth(part(t, CUE.hit + 0.2, CUE.sit)), gone = part(t, CUE.fly, CUE.home) ** 2;
        const x = mix(mix(W * 1.03, rock[0] + 62, u), Math.min(W - 22, wreck + 56), v) + gone * W * 0.6, y = mix(mix(top * 0.6, rock[1] - 14, u), floor - 34, v) + swing(t, 2.4, 3) - gone * H * 0.4;
        tile(lost, LOST.hacker, 24, x, y, { scale: 0.2 + 0.9 * u });
        const shut = part(t, CUE.panic, CUE.panic + 0.22);
        if (shut && t < CUE.hit) { // chains and a lock around the rock
          for (let i = -24; i <= 24; i++) if (Math.abs(i) < 24 * shut) for (const s of [-1, 1]) dot(rock[0] + i, rock[1] + 8 + s * i * 0.25, 1 + (i % 3 === 0), i % 3 ? "#aab4d6" : "#7480ad");
          tile(lost, LOST.lock, 24, rock[0], rock[1] + 4, { scale: 0.8 + 2 * (1 - shut) });
        }
        if (t >= CUE.hit) { const [lx, ly, turn] = toss(t, rock, [wreck - 2, floor - 10], 0.7, 46, Math.PI * 2 + 0.3); tile(lost, LOST.lock, 24, lx, ly, { turn, scale: 0.8 }); }
        talker = [x, y - 22];
      },
      phishing(t) {
        const u = smooth(part(t, CUE.meteor, CUE.panic)), pull = part(t, CUE.hit - 0.12, CUE.hit + 0.4), v = smooth(part(t, CUE.drop, CUE.sit)), gone = part(t, CUE.fly, CUE.home) ** 2;
        const x = mix(rock[0] + 44, Math.min(W - 24, wreck + 34), v) + swing(t, 1.8, 4), y = mix(mix(-30, rock[1] - 16, u) - pull * H * 0.8, floor - 62, v) - gone * H;
        for (let i = -9; i < y - 14; i += 1) if (i % 2) dot(x + 4, i, 1, "#aab4d6");
        tile(lost, LOST.bait, 24, x, y, { turn: swing(t, 2.2, 0.12) });
        talker = [x, y - 16];
      },
      trojan(t) {
        const u = smooth(part(t, CUE.meteor, CUE.panic) ** 1.3), shake = t > CUE.panic ? swing(t, 40, 1.5) : 0;
        if (t < CUE.hit) return void tile(lost, LOST.horse, 24, mix(-20, rock[0] + 26, u) + shake, mix(top * 0.6, rock[1] - 19, u) + swing(t, 5, 4 * (1 - u)), { scale: 0.2 + 0.8 * u, turn: swing(t, 4, 0.15 * (1 - u)) });
        const [x, y, turn] = toss(t, rock, [wreck + 6, floor - 12], 0.7, 40, Math.PI * 2 - 0.5);
        tile(lost, LOST.horse, 24, x, y, { turn });
        bots(t, 5);
      },
      ddos(t) {
        const all = 34, come = part(t, CUE.meteor + 0.6, CUE.hit - 0.1);
        if (t < CUE.hit) for (let i = 0; i < all; i++) {
          const start = (i / all) ** 0.55, u = smooth(clamp((come - start * 0.8) / 0.2)); // first one, then all of them
          if (!u) continue;
          const row = Math.floor(i / 9), x = rock[0] - 30 + (i % 9) * 7.5 + (row % 2) * 3, y = rock[1] - 5 - row * 8;
          tile(lost, LOST.bot + Math.floor(t * 8 + i) % 2, 24, mix(i % 2 ? -12 : W + 12, x, u), mix(noise(i) * H * 0.7, y, u) - Math.abs(swing(t + i, 9, 2)), { scale: 0.75 });
        }
        else bots(t, 11);
      },
    };

    /** The black hole eats the rock, chokes on it and spits everything out. */
    function hole(t, k) {
      const r = t < CUE.hit ? 17 * k ** 1.5 : 17 * (1 - part(t, CUE.hit, CUE.hit + 0.5));
      if (r < 0.5) return;
      const [x, y] = centre;
      for (let i = 0; i < 70; i++) {
        const turn = noise(i) * 6.3 + t * (1.5 + noise(i + 40) * 2), out = r * (1.15 + noise(i + 80) * 1.1);
        dot(x + Math.cos(turn) * out * 1.3, y + Math.sin(turn) * out * 0.55, 1 + (i % 5 === 0), FIRE[i % 3]);
      }
      disc(x, y, r + 2, FIRE[2]);
      disc(x, y, r + 1, FIRE[0]);
      disc(x, y, r, "#000000");
    }
    /** How far something is on its way into the black hole. */
    const pulled = (t) => (disaster === "hole" || disaster === "whale" ? part(t, CUE.panic + 0.35, CUE.hit) ** 3 : 0);

    function world(t) {
      const STONE = planet;
      const dark = document.documentElement.dataset.theme !== "light";
      for (let i = 0; i < 60; i++) if (noise(i * 3) > 0.25 || Math.sin(time * 2 + i) > 0) dot(noise(i) * W, noise(i + 99) * (floor - 8), 1, dark ? SMOKE[i % 3] : "#8f9ac0");
      if (W > 300) { // another planet, far away
        const far = GROUNDS[(GROUNDS.indexOf(planet) + 1) % 3], [px0, py0] = [W * 0.13, H * 0.36];
        disc(px0, py0, 15, far[1]);
        disc(px0 - 2, py0 - 2, 12, far[2]);
        disc(px0 - 5, py0 - 5, 5, far[3]);
      }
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
        const u = pulled(t), size = { scale: 1 - u * 0.75, turn: u * 2 };
        tile(keeper, KEEPER.rock, 24, mix(x, centre[0], u), mix(y + drift, centre[1], u), size);
        tile(keeper, KEEPER.tube + 7, 24, mix(x + 18, centre[0], u), mix(y - 21 + drift, centre[1], u), size);
        return;
      }
      const cooling = Math.min(2, Math.floor((t - CUE.hit) / 2));
      const [mx, my] = toss(t, [x + 6, y - 6], [wreck + 4, floor - 5], 0.5, 0, 0);
      if (disaster === "meteor") {
        disc(mx, my, 9, t < CUE.sit ? FIRE[2 - cooling % 2] : "#141a3c");
        disc(mx, my, 8, "#29324f");
        disc(mx + 1, my - 1, 6, "#414c73");
      } else if (disaster === "saucer") {
        const up = smooth(part(t, CUE.sit + 1.2, CUE.sit + 1.7)); // the pilot looks out
        if (up) tile(lost, LOST.pilot + (calm.matches ? 0 : Math.floor(t * 4) % 2), 24, wreck + 8, floor - 5 - 13 * up);
        talker = [wreck + 8, floor - 34];
        tile(lost, LOST.saucer + (t > CUE.sit ? 1 : 0), 24, mx, my - 2, { turn: -0.28 * part(t, CUE.hit, CUE.hit + 0.5) });
      }
      const things = [
        [LOST.tripod, [x + 18, y - 9], [wreck - 34, floor - 3], 0.9, 40, -Math.PI * 2.5],
        [LOST.tubeBack, [x + 12, y - 18], [wreck - 20, floor - 3], 1.1, 52, Math.PI * 3.06],
        [LOST.tubeFront, [x + 24, y - 26], [wreck + 38, floor - 4], 1.25, 60, Math.PI * 4 + 0.15],
        ...SHARDS.map(([sx, sy, ex, ey], i) => [LOST.shard + i, [x + sx, y + sy], [wreck + ex, floor + ey], 0.75 + i * 0.07, 18 + i * 6, (i % 2 ? 1 : -1) * (Math.PI * 2 + 0.3 * i)]),
      ];
      things.forEach(([index, from, to, ...how], i) => {
        let [px1, py1, turn] = toss(t, disaster === "hole" || disaster === "whale" ? centre : from, to, ...how);
        const s = t - CUE.kneel;
        if (i === 2 && mood === "search" && s > 0.35) { // it looks through the front of its telescope
          const off = part(s, 1.7, 2.1);
          [px1, py1, turn] = [mix(wreck - 40 + 15, wreck - 12, off), mix(floor - 19, floor - 3, off * off), off * 3.2];
        }
        if (i === 8 && mood === "fine") { // the last piece comes down late, on its head
          if (s < 0.9) return;
          const down = part(s, 0.9, 1.4), off = part(s, 1.4, 1.85);
          [px1, py1, turn] = [wreck - 40 - 16 * off, mix(mix(-20, floor - 27, down ** 2), floor - 3, off * off) - 40 * off * (1 - off), down * 3 + off * 4];
        }
        if (i === 3 && mood === "angry" && s > 0.5) { // kicked away
          const u = part(s, 0.5, 1.3);
          px1 += u * W * 0.22;
          py1 -= 4 * 30 * u * (1 - u) - 6 * u;
          turn += u * 9;
        }
        if (i === 3 && mood === "cry") { // the piece that it tries to put back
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
        const u = pulled(t);
        return { art: keeper, index: KEEPER.hang + beat(4, 10), x: mix(rock[0] + Math.sin(t * 9) * 5, centre[0], u), y: mix(rock[1] - Math.abs(Math.sin(t * 13)) * 4, centre[1] + 6, u), turn: u * 5, pivot: 20 * u, scale: disaster === "whale" ? 1 - 0.8 * u : 1 };
      }
      if (t < CUE.glass) {
        const u = part(t, CUE.hit, CUE.glass);
        return { art: lost, index: LOST.splat, x: mix(centre[0], W / 2, u), y: mix(centre[1] + 12, middle, u), scale: mix(1, big, u * u), turn: (1 - u) * Math.PI * -4 };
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
      const work = wreck - 40;
      const s = t - CUE.kneel;
      if (mood === "angry" && t < CUE.stand) {
        if (t < CUE.walk) return { art: lost, index: LOST.rage + beat(2, 7), x: land, y: floor - Math.abs(Math.sin(t * 11)) * 5 };
        if (s < 0) return { art: lost, index: LOST.march + beat(2, 6), x: mix(land, work + 12, part(t, CUE.walk, CUE.kneel)), y: floor };
        if (s < 0.8) return { art: lost, index: s < 0.4 ? LOST.rage : LOST.kick, x: work + 12, y: floor };
        return { art: lost, index: LOST.hop, x: work + 12 - Math.sin(s * 3) * 6, y: floor - Math.abs(Math.sin(s * 9)) * 7 };
      }
      if (mood === "phone" && t < CUE.stand) {
        if (t < CUE.walk) return { art: lost, index: LOST.phone, x: land, y: floor };
        if (s < 0) return { art: lost, index: LOST.phone + 1, x: mix(land, work, part(t, CUE.walk, CUE.kneel)), y: floor - Math.abs(Math.sin(t * 9)) * 2 };
        return s < 2 ? { art: lost, index: LOST.phone + 1, x: work + Math.sin(s * 2.4) * 9, y: floor - Math.abs(Math.sin(s * 9)) * 2, side: Math.cos(s * 2.4) < 0 ? -1 : 1 } : { art: lost, index: LOST.rage + beat(2, 7), x: work, y: floor };
      }
      if (mood === "fine" && t < CUE.stand) {
        if (t < CUE.walk) return { art: lost, index: LOST.tea + (t % 2 > 1.2), x: land, y: floor };
        if (s >= 0) return { art: lost, index: s < 1.4 ? LOST.tea + (s > 0.6) : LOST.hop, x: work, y: floor + (s > 1.4 && s < 1.6 ? 2 : 0) };
      }
      if (mood === "search" && t < CUE.stand) {
        if (t < CUE.walk) return { art: lost, index: LOST.walk + 1, x: land, y: floor, side: Math.floor((t - CUE.sit) * 1.6) % 2 ? 1 : -1 };
        if (s >= 0) return { art: lost, index: s < 0.35 ? LOST.hold : s < 1.7 ? LOST.peek : LOST.walk, x: work, y: floor };
      }
      if (t < CUE.walk) return { art: lost, index: LOST.cry + beat(2, 5), x: land, y: floor };
      if (t < CUE.kneel) return { art: lost, index: LOST.walk + beat(4, 7), x: mix(land, work, part(t, CUE.walk, CUE.kneel)), y: floor };
      if (t < CUE.stand) {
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
      if (passes(CUE.hit)) { spray(90, ...centre, FIERY.includes(disaster) ? FIRE : planet.slice(2), 150, 1.1, 20); spray(50, ...centre, SMOKE, 80, 1.8, 20); }
      if (passes(CUE.glass)) spray(50, W / 2, view / 2, SMOKE, 190, 0.7);
      if (passes(CUE.ground)) spray(26, land, floor, SMOKE, 45, 0.8, 12);
      if (mood === "angry" && passes(CUE.kneel + 0.5)) spray(16, wreck - 8, floor - 6, SMOKE, 45, 0.6, 10);
      if (mood === "cry" && passes(CUE.kneel + 2.1)) spray(14, wreck - 27, floor, SMOKE, 30, 0.7, 10);
      const often = (rate) => Math.random() < rate * dt;
      if (t > CUE.hit && often(t < CUE.walk ? 14 : 5)) spray(1, wreck + 4 + (Math.random() - 0.5) * 16, floor - 12, SMOKE, 5, 2.4, 16);
      const drop = (x, y, down) => bits.push({ x, y, vx: 0, vy: down, gravity: 130, age: 0, life: 1.4, colours: ["#a9d4ff", "#8dbbff"], size: 1 });
      if (disaster === "storm" && t > CUE.notice && t < CUE.stand + 0.5 && often(t < CUE.hit ? 14 : 45)) drop(cloud[0] + (Math.random() - 0.5) * 38, cloud[1] + 11, 40);
      if (disaster === "bug" && t > CUE.panic && t < CUE.hit && often(50)) spray(1, rock[0] + 20, rock[1] + 3, planet.slice(2), 45, 0.6, 10); // crumbs
      if (mood === "fine" && passes(CUE.kneel + 1.4)) spray(12, a.x, a.y - 28, SMOKE, 45, 0.6, 10);
      if (mood === "fine" && t >= CUE.sit && t < CUE.kneel + 1.4 && often(5)) spray(1, a.x + 10, a.y - 14, ["#d9deee"], 3, 1, 10); // hot tea
      if (mood === "angry" && t >= CUE.sit && t < CUE.walk && often(16)) spray(1, a.x + 3, a.y - 32, SMOKE, 8, 0.7, 26); // steam
      if (disaster === "hole" && t > CUE.notice && t < CUE.hit && often(30)) {
        const [x, y] = [rock[0] + (Math.random() - 0.5) * 60, rock[1] + Math.random() * 14];
        bits.push({ x, y, vx: (centre[0] - x) * 1.6, vy: (centre[1] - y) * 1.6, age: 0, life: 0.6, colours: SMOKE, size: 1 });
      }
      if (mood === "cry" && t >= CUE.sit && t < CUE.walk && often(26)) bits.push({ x: a.x + (Math.random() < 0.5 ? -6 : 7), y: a.y - 14, vx: (Math.random() - 0.5) * 36, vy: -22, gravity: 130, age: 0, life: 0.8, colours: ["#a9d4ff", "#8dbbff"], size: 1 });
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
      const idle = t - CUE.home;
      if (!playing && idle > 5 && idle % 10 < 0.9 && !calm.matches) Object.assign(a, { turn: smooth((idle % 10) / 0.9) * Math.PI * 2, pivot: 20 }); // a loop, just for fun
      if (!calm.matches) effects(from, t, dt, a);

      world(t);
      danger(t);
      const blast = part(t, CUE.hit, CUE.hit + 0.45);
      if (blast > 0 && blast < 1) for (const [r, colour] of [52, 40, 26].map((r, i) => [r, FIERY.includes(disaster) ? FIRE[2 - i] : SMOKE[2 - i]])) { ctx.globalAlpha = 1 - blast; disc(...centre, r * Math.sqrt(blast), colour); }
      ctx.globalAlpha = 1;
      const front = (a.scale ?? 1) > 1;
      if (front) cracks(t);
      if (a.fire) tile(keeper, KEEPER.flame + Math.floor(t * 16) % 4, 8, a.x - 7 * (a.side ?? 1), a.y - 4, { side: a.side });
      if (mood === "cry" && t >= CUE.sit + 0.6 && t < CUE.kneel) { ctx.fillStyle = "#8dbbff"; const wide = Math.round(12 * part(t, CUE.sit + 0.6, CUE.walk)); ctx.fillRect(land - wide, floor + 1, wide * 2, 2); } // a puddle of tears
      tile(a.art, a.index, 40, a.x, a.y, a);
      if (!front) cracks(t);
      for (const b of bits) dot(b.x, b.y, b.size, b.colours[Math.floor((b.age / b.life) * b.colours.length)]);
      if (t >= CUE.ground && t < CUE.sit) for (let i = 0; i < 3; i++) dot(land - 5 + Math.cos(t * 5 + i * 2.1) * 9, floor - 18 + Math.sin(t * 5 + i * 2.1) * 3, 2, FIRE[1]);

      const [, spoken] = playing ? [0, pokeWords] : t < CUE.home ? latest(lines, t) : [0, homeLines[Math.floor(idle / 5) % homeLines.length]];
      const who = spoken.startsWith("> "), words = who ? spoken.slice(2) : spoken;
      const lying = t >= CUE.ground && t < CUE.sit;
      if (words !== said) {
        said = words;
        bubble.textContent = words;
        bubble.hidden = !words;
      }
      const under = t >= CUE.home; // near the button there is only room below it
      bubble.classList.toggle("under", under);
      const x = lying ? land : a.x, mouth = who ? talker[0] : x, half = bubble.offsetWidth / 2 + 10, middle = mouth * px;
      const aside = ["storm", "phishing"].includes(disaster) && t < CUE.hit && !who ? half - 14 * px : 0; // the cloud and the letter stay visible
      const left = clamp(middle - aside, half, Math.max(half, root.clientWidth - half));
      bubble.style.left = `${left}px`;
      bubble.style.setProperty("--tail", `${middle - left}px`);
      bubble.style.top = `${under ? (a.y + 12) * px : Math.max(top * px + 56, who ? talker[1] * px : (a.y - (lying ? 18 : t < CUE.hit ? 38 : 34)) * px)}px`;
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
      centre = disaster === "hole" ? [rock[0] + 34, rock[1] - 26] : disaster === "whale" ? [rock[0] + 30, rock[1] - 6] : rock;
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
    again.addEventListener("click", () => { next(); resize(); seek(0); });
    hand.addEventListener("click", () => { poked = time; pokeWords = pick(latest(POKES, time).slice(1)); });
    // On the start page js/keeper.js says thank you.
    root.addEventListener("click", (e) => { if (e.target.closest("a")?.href === home.href) try { sessionStorage.setItem("cms_rescued", "1"); } catch { /* storage is blocked */ } });
    requestAnimationFrame(tick);
    return { CUE, seek, play: (n) => { choose(n); resize(); seek(0); }, films: FILMS, get show() { return show; }, get name() { return `${disaster} ${mood}`; }, get time() { return time; } };
  };
})();
