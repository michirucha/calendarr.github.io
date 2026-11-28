(function () {
  'use strict';

  /* ---------- Regalos: los 31 días de diciembre ---------- */
  const DAYS = [
    { icon: 'bat', msg: 'Porque eres el rey que desbloquea mi noche. 👑' },
    { icon: '🍫', msg: 'Si fueras chocolate, te comería todos los días sin culpa.' },
    { icon: '🏎️', msg: 'Eres mi carrito de carreras rojo: me aceleras el corazón y nunca quiero que la carrera termine.' },
    { icon: '🎤', msg: 'Cada vez que escucho tu voz, es como escuchar a Eladio Carrión por primera vez.' },
    { icon: '💙', msg: 'El azul es uno de tus colores favoritos. Por eso cada vez que miro el cielo, recuerdo a ti.' },
    { icon: '📚', msg: 'Me inspira verte crecer con cada meta que logras en tus estudios.' },
    { icon: '🍀', msg: 'Tú eres mi trébol de cuatro hojas: la suerte más grande que he tenido.' },
    { icon: '⚔️', msg: 'Como Asta, no tengo magia, pero tengo la fuerza para quedarme a tu lado siempre.' },
    { icon: '🪚', msg: 'Contigo no le temo ni a los demonios de Chainsaw Man.' },
    { icon: '🎄', msg: 'Te quiero más que a la Navidad... y eso ya es decir mucho.' },
    { icon: '⛄', msg: 'Contigo hasta el frío se siente bonito.' },
    { icon: '🎁', msg: 'Eres el regalo que nunca supe que pedía.' },
    { icon: '📖', msg: 'Cada página que estudias me recuerda por qué te admiro.' },
    { icon: '🎶', msg: 'Tu voz es mi canción favorita, aunque la repita todo el día.' },
    { icon: '🔵', msg: 'Tu color favorito es el azul, y tú eres lo más bonito que he visto en él.' },
    { icon: '🏎️', msg: 'Contigo todo es emoción, aunque me gusta cuando vamos despacio también.' },
    { icon: '🦸', msg: 'Ni Superman aguanta tanta energía como tú... y aun así me aguantas a mí.' },
    { icon: '🍕', msg: 'Eres la única persona con la que compartiría mi última porción de pizza. Casi.' },
    { icon: '🌮', msg: 'Tú, unos tacos y una buena película: el plan perfecto.' },
    { icon: '🧙', msg: 'Eres mi hechizo favorito: no hay escapatoria posible.' },
    { icon: '🎸', msg: 'Eres mi canción favorita, aunque la repita todo el día.' },
    { icon: '🐸', msg: 'Sapo que besa, princesa que cuida: somos un combo perfecto.' },
    { icon: '🦄', msg: 'Eres lo más mágico que me ha pasado, sin necesidad de polvo de hadas.' },
    { icon: '🌲', msg: 'Eres mi árbol favorito: firme, bonito y con todas las luces encendidas.' },
    { icon: '❄️', msg: 'Tú eres mi copo de nieve favorito: no hay dos iguales.' },
    { icon: '🕯️', msg: 'Tú iluminas mis días como las luces de Navidad.' },
    { icon: '🍪', msg: 'Eres las galletas de mi Navidad: tibias, dulces y siempre quiero más.' },
    { icon: '🦌', msg: 'Tú brillas más que la nariz de Rudolph.' },
    { icon: '🎅', msg: 'Si Santa tuviera que elegir, se quedaría contigo.' },
    { icon: '🥂', msg: 'Brindo por nosotros, por el año que viene y por todos los que siguen.' },
    { icon: '❤️', msg: 'Hoy es el último regalo, pero mi amor por ti no tiene fecha de cierre.' }
  ];

  // Paleta pastel: rojo, verde, azul y blanco
  const PALETTE = [
    ['#f0a3a3', '#d86a6a'], // rojo pastel
    ['#b9e3c8', '#6fb588'], // verde pastel
    ['#b8dcf2', '#7ab0d6'], // azul pastel
    ['#ffffff', '#e4d9cf']  // blanco
  ];

  const BAT_SVG =
    '<svg viewBox="0 0 200 110" aria-label="Logo de Batman">' +
    '<path fill="#000" d="M100 22 L112 2 L122 24 L150 14 L196 32 L200 62 L174 56 L160 76 L130 70 L120 108 L100 88 L80 108 L70 70 L40 76 L26 56 L0 62 L4 32 L50 14 L78 24 L88 2 Z"/>' +
    '</svg>';

  function renderIcon(el, icon) {
    if (icon === 'bat') el.innerHTML = BAT_SVG;
    else el.textContent = icon;
  }

  /* ---------- Estado guardado (por navegador) ---------- */
  const STORE_KEY = 'adviento-abiertos-v2';
  function loadOpened() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || []; } catch (e) { return []; }
  }
  function saveOpened(list) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(list)); } catch (e) { /* sin almacenamiento */ }
  }
  let opened = loadOpened();

  /* ---------- Aviso ---------- */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(text) {
    toastEl.textContent = text;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 3200);
  }

  /* ---------- Pantalla de inicio y música ---------- */
  const intro = document.getElementById('intro');
  const startBtn = document.getElementById('startBtn');
  const bgm = document.getElementById('bgm');
  bgm.volume = 0.5;

  // El calendario arranca directo: la música suena al entrar desde la portada
  function playMusic() {
    const p = bgm.play();
    if (p && p.catch) {
      p.catch(function () {
        // Si el navegador bloquea el audio, empieza con el primer toque en la página
        showToast('Toca la pantalla para escuchar la música 🎵');
        document.addEventListener('click', function once() {
          bgm.play().catch(function () {});
          document.removeEventListener('click', once);
        });
      });
    }
  }
  playMusic();

  /* ---------- Pista de carritos con humo de corazones ---------- */
  const CARS = [
    { emoji: '🏎️', top: 8,  dur: 7,  delay: 0,   hue: 0 },    // rojo
    { emoji: '🏎️', top: 44, dur: 10, delay: -4,  hue: 200 },  // azul
    { emoji: '🏎️', top: 8,  dur: 12, delay: -9,  hue: 100 },  // verde
    { emoji: '🏎️', top: 44, dur: 8,  delay: -2,  hue: 320 }   // rosa
  ];
  const trackEl = document.getElementById('track');
  CARS.forEach(function (c) {
    const car = document.createElement('span');
    car.className = 'car';
    // El emoji mira hacia la izquierda: se voltea para que corra hacia la derecha
    const body = document.createElement('span');
    body.className = 'car-body';
    body.textContent = c.emoji;
    car.appendChild(body);
    car.style.top = c.top + 'px';
    car.style.animationDuration = c.dur + 's';
    car.style.animationDelay = c.delay + 's';
    car.style.filter = 'hue-rotate(' + c.hue + 'deg)';
    trackEl.appendChild(car);
    // Humo en forma de corazón que sale por detrás del carrito
    setInterval(function () {
      const puff = document.createElement('span');
      puff.className = 'puff';
      puff.textContent = '♥';
      puff.style.setProperty('--dy', (Math.random() * 14 - 7) + 'px');
      car.appendChild(puff);
      setTimeout(function () { puff.remove(); }, 1400);
    }, 220);
  });

  /* ---------- Pantalla completa ---------- */
  const fsBtn = document.getElementById('fsBtn');
  fsBtn.addEventListener('click', function () {
    try {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
      } else {
        document.exitFullscreen();
      }
    } catch (e) { showToast('Tu navegador no permite pantalla completa aquí'); }
  });
  document.addEventListener('fullscreenchange', function () {
    fsBtn.textContent = document.fullscreenElement ? '✕ Salir de pantalla completa' : '⛶ Pantalla completa';
  });

  /* ---------- Cuadrícula: izquierda 1–16, derecha 17–31 ---------- */
  const leftSide = document.getElementById('leftSide');
  const rightSide = document.getElementById('rightSide');
  const tiles = [];

  // Para probar otro día: agrega ?fecha=2026-12-10 al final de la dirección
  const params = new URLSearchParams(window.location.search);
  function getNow() {
    const f = params.get('fecha');
    if (f) {
      const d = new Date(f + 'T12:00:00');
      if (!isNaN(d)) return d;
    }
    return new Date();
  }
  let NOW = getNow();
  const YEAR = NOW.getFullYear();
  const isDecember = NOW.getMonth() === 11;

  // Cada regalo se desbloquea el día que le corresponde (a medianoche)
  function isUnlocked(day) {
    return NOW >= new Date(YEAR, 11, day);
  }

  DAYS.forEach(function (g, i) {
    const day = i + 1;
    const colors = PALETTE[i % PALETTE.length];
    const btn = document.createElement('button');
    btn.className = 'tile';
    btn.style.setProperty('--c1', colors[0]);
    btn.style.setProperty('--c2', colors[1]);
    btn.style.background = 'linear-gradient(160deg, ' + colors[0] + ', ' + colors[1] + ')';

    const num = document.createElement('span');
    num.className = 'num';
    num.textContent = day;

    const icon = document.createElement('span');
    icon.className = 'ticon';

    btn.append(num, icon);
    btn.addEventListener('click', function () { onTile(day); });
    (day <= 16 ? leftSide : rightSide).appendChild(btn);
    tiles.push({ day: day, btn: btn, icon: icon });
  });

  function renderTiles() {
    tiles.forEach(function (t) {
      const isOpened = opened.indexOf(t.day) !== -1;
      const unlocked = isUnlocked(t.day);
      t.btn.classList.toggle('locked', !unlocked);
      t.btn.classList.toggle('opened', isOpened);
      t.btn.classList.toggle('today', unlocked && isDecember && NOW.getDate() === t.day);
      renderIcon(t.icon, DAYS[t.day - 1].icon);
      let label = 'Regalo del día ' + t.day;
      if (!unlocked) label += ', bloqueado';
      else if (isOpened) label += ', abierto';
      t.btn.setAttribute('aria-label', label);
    });
  }

  function onTile(day) {
    if (!isUnlocked(day)) {
      const t = tiles[day - 1];
      t.btn.classList.remove('shake');
      void t.btn.offsetWidth; // reinicia la animación
      t.btn.classList.add('shake');
      showToast('Este regalo se abre el ' + day + ' de diciembre 🔒');
      return;
    }
    openModal(day);
  }

  // Revisa cada minuto por si cambió el día
  setInterval(function () {
    const ahora = new Date();
    if (!params.get('fecha') && ahora.getDate() !== NOW.getDate()) {
      NOW = ahora;
      renderTiles();
    }
  }, 60000);

  // Entrada escalonada de los cuadros
  function entrance() {
    tiles.forEach(function (t, i) {
      setTimeout(function () { t.btn.classList.add('in'); }, 120 + i * 60);
    });
  }

  /* ---------- Ventana 3D ---------- */
  const modal = document.getElementById('modal');
  const gift = document.getElementById('gift');
  const iconEl = document.getElementById('icon');
  const dayLabel = document.getElementById('dayLabel');
  const openBtn = document.getElementById('openBtn');
  const msgEl = document.getElementById('msg');
  const closeBtn = document.getElementById('close');
  let currentDay = null;
  let timers = [];

  function clearTimers() {
    timers.forEach(clearTimeout);
    timers = [];
  }

  function resetGift() {
    clearTimers();
    gift.classList.remove('spin', 'open');
    iconEl.classList.remove('shown');
    iconEl.innerHTML = '';
    msgEl.classList.remove('show');
    msgEl.textContent = '';
  }

  function openModal(day) {
    currentDay = day;
    const g = DAYS[day - 1];
    const colors = PALETTE[(day - 1) % PALETTE.length];
    resetGift();
    gift.style.setProperty('--c1', colors[0]);
    gift.style.setProperty('--c2', colors[1]);
    dayLabel.textContent = 'Día ' + day;
    renderIcon(iconEl, g.icon);
    msgEl.textContent = g.msg;
    modal.hidden = false;
    document.body.classList.add('no-scroll');
    closeBtn.focus();

    if (opened.indexOf(day) !== -1) {
      gift.classList.add('open');
      iconEl.classList.add('shown');
      msgEl.classList.add('show');
      openBtn.hidden = true;
    } else {
      openBtn.hidden = false;
      openBtn.disabled = false;
      openBtn.textContent = 'Abrir regalo 🎁';
    }
  }

  function closeModal() {
    resetGift();
    modal.hidden = true;
    document.body.classList.remove('no-scroll');
    currentDay = null;
    renderTiles();
  }

  function runOpenSequence() {
    if (currentDay === null) return;
    const day = currentDay;
    openBtn.disabled = true;
    gift.classList.add('spin');                       // 1) el regalo da una vuelta
    timers.push(setTimeout(function () {              // 2) se abre la puerta
      gift.classList.remove('spin');
      gift.classList.add('open');
    }, 1200));
    timers.push(setTimeout(function () {              // 3) sale el icono
      iconEl.classList.add('shown');
      burstHearts();
    }, 1900));
    timers.push(setTimeout(function () {              // 4) aparece la frase
      msgEl.classList.add('show');
    }, 2800));
    timers.push(setTimeout(function () {              // 5) se guarda como abierto
      if (opened.indexOf(day) === -1) {
        opened.push(day);
        saveOpened(opened);
      }
      openBtn.hidden = true;
      renderTiles();
    }, 2800));
  }

  function burstHearts() {
    const emojis = ['❤️', '🎄', '❄️', '💙', '⭐', '🎁'];
    for (let i = 0; i < 18; i++) {
      const h = document.createElement('span');
      h.className = 'heart';
      h.textContent = emojis[i % emojis.length];
      h.style.left = (10 + Math.random() * 80) + 'vw';
      h.style.setProperty('--dx', (Math.random() * 120 - 60) + 'px');
      h.style.setProperty('--rot', (Math.random() * 360 - 180) + 'deg');
      h.style.animationDelay = (Math.random() * 0.4) + 's';
      document.body.appendChild(h);
      setTimeout(function () { h.remove(); }, 3500);
    }
  }

  openBtn.addEventListener('click', runOpenSequence);
  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });

  /* ---------- Nieve ---------- */
  const canvas = document.getElementById('snow');
  const ctx = canvas.getContext('2d');
  let W = 0, H = 0, flakes = [];

  function resizeCanvas() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function makeFlakes() {
    flakes = [];
    const n = Math.min(110, Math.floor(W / 12));
    for (let i = 0; i < n; i++) {
      flakes.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 1 + Math.random() * 2.8,
        v: 0.4 + Math.random() * 1.1,
        drift: Math.random() * Math.PI * 2,
        a: 0.5 + Math.random() * 0.4
      });
    }
  }

  function drawSnow() {
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      f.y += f.v;
      f.drift += 0.01;
      f.x += Math.sin(f.drift) * 0.5;
      if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; }
      if (f.x > W + 5) f.x = -5;
      if (f.x < -5) f.x = W + 5;
      ctx.beginPath();
      ctx.fillStyle = 'rgba(140, 180, 210, ' + f.a + ')';
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(drawSnow);
  }

  window.addEventListener('resize', function () { resizeCanvas(); makeFlakes(); });
  resizeCanvas();
  makeFlakes();
  requestAnimationFrame(drawSnow);

  /* ---------- Inicio ---------- */
  renderTiles();
  entrance();
})();
