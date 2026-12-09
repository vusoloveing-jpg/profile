(() => {
  const WISHES = window.WISHES_CONFIG;
  let currentTab = 'chung';
  let currentWishIdx = 0;

  // Custom cursor
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  window.addEventListener('mousemove', (e) => {
    dot.style.left = `${e.clientX}px`;
    dot.style.top = `${e.clientY}px`;
    ring.style.left = `${e.clientX}px`;
    ring.style.top = `${e.clientY}px`;
  });

  // Gentle Web Audio fallback melody (no external audio.mp3 404)
  let musicOn = false;
  let audioCtx = null;
  let musicTimer = null;

  function playNote(freq) {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.035, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 1.15);
  }

  document.getElementById('toggle-music').addEventListener('click', (e) => {
    musicOn = !musicOn;
    e.currentTarget.textContent = musicOn ? '🔊' : '🔇';
    clearInterval(musicTimer);
    if (musicOn) {
      const notes = [261.63, 329.63, 392.0, 523.25, 392.0, 329.63];
      let step = 0;
      playNote(notes[0]);
      musicTimer = setInterval(() => {
        step = (step + 1) % notes.length;
        playNote(notes[step]);
      }, 900);
    }
  });

  // Letter & Tab Logic
  const overlay = document.getElementById('letter-overlay');
  const reopenBtn = document.getElementById('reopen-letter');
  const titleEl = document.getElementById('letter-title');
  const bodyEl = document.getElementById('letter-body');
  const signEl = document.getElementById('letter-sign');

  function applyTabTheme(tabKey) {
    const data = WISHES[tabKey];
    document.documentElement.style.setProperty('--accent', data.accent);
    document.documentElement.style.setProperty('--accent-rgb', data.accentRgb);
    document.documentElement.style.setProperty('--accent-soft-rgb', data.accentSoftRgb);
    titleEl.textContent = `20/10 ${data.seal}`;
    signEl.textContent = data.sign;
    currentWishIdx = 0;
    bodyEl.textContent = data.wishes[0];
    rebuildFloatingTexts(data);
  }

  document.getElementById('wish-tabs').addEventListener('click', (e) => {
    const btn = e.target.closest('.wish-tab');
    if (!btn) return;
    currentTab = btn.dataset.tab;
    document.querySelectorAll('.wish-tab').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    applyTabTheme(currentTab);
  });

  document.getElementById('btn-new-wish').addEventListener('click', () => {
    const list = WISHES[currentTab].wishes;
    currentWishIdx = (currentWishIdx + 1) % list.length;
    bodyEl.textContent = list[currentWishIdx];
  });

  document.getElementById('btn-copy-wish').addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    try {
      await navigator.clipboard.writeText(bodyEl.textContent);
      btn.textContent = 'Đã copy 🌸 ✓';
      setTimeout(() => (btn.textContent = 'Copy lời chúc 🌸 📋'), 1500);
    } catch {
      btn.textContent = 'Copy lỗi';
    }
  });

  document.getElementById('btn-close-letter').addEventListener('click', () => {
    overlay.classList.add('hidden');
    reopenBtn.classList.remove('hidden');
  });

  reopenBtn.addEventListener('click', () => {
    overlay.classList.remove('hidden');
    reopenBtn.classList.add('hidden');
  });

  // Guestbook
  const GB_KEY = 'solvetools_wishes_guestbook';
  function renderGuestbook() {
    let entries = [];
    try {
      entries = JSON.parse(localStorage.getItem(GB_KEY)) || [];
    } catch {
      entries = [];
    }
    const listEl = document.getElementById('guestbook-list');
    listEl.innerHTML = entries.length
      ? entries.map((msg) => `<div class="guestbook-item">🌸 ${msg}</div>`).join('')
      : `<div class="guestbook-empty">Chưa có lời chúc nào, để lại 1 dòng nhé 🌷</div>`;
  }

  document.getElementById('guestbook-send').addEventListener('click', () => {
    const inp = document.getElementById('guestbook-input');
    const txt = inp.value.trim();
    if (!txt) return;
    let entries = [];
    try {
      entries = JSON.parse(localStorage.getItem(GB_KEY)) || [];
    } catch {
      entries = [];
    }
    entries.unshift(txt);
    localStorage.setItem(GB_KEY, JSON.stringify(entries.slice(0, 20)));
    inp.value = '';
    renderGuestbook();
  });

  // Three.js 3D Scene
  const container = document.getElementById('threejs-canvas');
  let textSprites = [];

  function makeTextTexture(text, color) {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 128;
    const ctx = c.getContext('2d');
    ctx.font = '600 40px "Be Vietnam Pro", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = color;
    ctx.shadowBlur = 16;
    ctx.fillStyle = '#ffffff';
    ctx.fillText(text, 256, 64);
    return new THREE.CanvasTexture(c);
  }

  let scene = null;
  let camera = null;
  let renderer = null;
  let starsGroup = null;

  function rebuildFloatingTexts(tabData) {
    if (!scene || typeof THREE === 'undefined') return;
    textSprites.forEach((s) => scene.remove(s));
    textSprites = [];

    const textures = tabData.texts3D.map((txt) => makeTextTexture(txt, tabData.accent));
    for (let i = 0; i < 45; i++) {
      const mat = new THREE.SpriteMaterial({
        map: textures[i % textures.length],
        transparent: true,
        opacity: 0.85,
      });
      const sprite = new THREE.Sprite(mat);
      sprite.position.set(
        (Math.random() - 0.5) * 44,
        (Math.random() - 0.5) * 32,
        (Math.random() - 0.5) * 30
      );
      sprite.scale.set(7.5, 1.9, 1);
      sprite.userData.speed = 0.015 + Math.random() * 0.025;
      scene.add(sprite);
      textSprites.push(sprite);
    }
  }

  function initThree() {
    if (typeof THREE === 'undefined') return;
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 20;

    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    starsGroup = new THREE.Group();
    const starGeo = new THREE.SphereGeometry(0.07, 6, 6);
    const starMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    for (let i = 0; i < 500; i++) {
      const star = new THREE.Mesh(starGeo, starMat);
      star.position.set(
        (Math.random() - 0.5) * 65,
        (Math.random() - 0.5) * 65,
        (Math.random() - 0.5) * 65
      );
      starsGroup.add(star);
    }
    scene.add(starsGroup);

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    const animate = () => {
      requestAnimationFrame(animate);
      starsGroup.rotation.y += 0.0008;
      textSprites.forEach((sp) => {
        sp.position.y -= sp.userData.speed;
        if (sp.position.y < -18) sp.position.y = 18;
      });
      renderer.render(scene, camera);
    };
    animate();
  }

  initThree();
  applyTabTheme('chung');
  renderGuestbook();
})();
