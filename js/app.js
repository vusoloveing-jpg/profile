(() => {
  const cfg = window.STUDIO_CONFIG;

  // ==========================================================================
  // 1. BỘ ICON SVG SQUIRCLE CHUẨN MACOS (GIỐNG 100% BẢN GỐC)
  // ==========================================================================
  const ICONS = {
    music: `
      <svg class="macos-squircle-icon" viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <linearGradient id="svg-grad-music" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fd3a69"/>
            <stop offset="60%" stop-color="#fa233b"/>
            <stop offset="100%" stop-color="#d61b36"/>
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="96" height="96" rx="22.5" fill="url(#svg-grad-music)" stroke="rgba(255,255,255,0.35)" stroke-width="1.5"/>
        <path d="M68 28v29a10 10 0 1 1-6-9.2V36L38 41.5V64a10 10 0 1 1-6-9.2V33.5a3 3 0 0 1 3.4-3l30-6a3 3 0 0 1 2.6 2.5z" fill="#fff"/>
      </svg>`,
    ai: `
      <svg class="macos-squircle-icon" viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <linearGradient id="svg-grad-aibg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#181a26"/>
            <stop offset="100%" stop-color="#0a0c13"/>
          </linearGradient>
          <linearGradient id="svg-grad-orb" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#06b6d4"/>
            <stop offset="50%" stop-color="#a855f7"/>
            <stop offset="100%" stop-color="#ec4899"/>
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="96" height="96" rx="22.5" fill="url(#svg-grad-aibg)" stroke="rgba(255,255,255,0.25)" stroke-width="1.5"/>
        <circle cx="50" cy="50" r="28" fill="none" stroke="url(#svg-grad-orb)" stroke-width="4.5" opacity="0.9"/>
        <circle cx="50" cy="50" r="17" fill="url(#svg-grad-orb)" opacity="0.85"/>
        <circle cx="43" cy="43" r="5" fill="#fff" opacity="0.9"/>
      </svg>`,
    profile: `
      <svg class="macos-squircle-icon" viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <linearGradient id="svg-grad-prof" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#5865f2"/>
            <stop offset="100%" stop-color="#404eed"/>
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="96" height="96" rx="22.5" fill="url(#svg-grad-prof)" stroke="rgba(255,255,255,0.3)" stroke-width="1.5"/>
        <circle cx="50" cy="38" r="14" fill="#fff"/>
        <path d="M26 74c0-13 11-19 24-19s24 6 24 19z" fill="#fff"/>
      </svg>`,
    projects: `
      <svg class="macos-squircle-icon" viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <clipPath id="finder-clip"><rect x="2" y="2" width="96" height="96" rx="22.5"/></clipPath>
          <linearGradient id="svg-finder-l" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#4fc3f7"/><stop offset="100%" stop-color="#0288d1"/>
          </linearGradient>
          <linearGradient id="svg-finder-r" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#0288d1"/><stop offset="100%" stop-color="#01579b"/>
          </linearGradient>
        </defs>
        <g clip-path="url(#finder-clip)">
          <rect x="0" y="0" width="50" height="100" fill="url(#svg-finder-l)"/>
          <rect x="50" y="0" width="50" height="100" fill="url(#svg-finder-r)"/>
        </g>
        <rect x="2" y="2" width="96" height="96" rx="22.5" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="1.5"/>
        <circle cx="34" cy="38" r="5" fill="#fff"/>
        <circle cx="66" cy="38" r="5" fill="#fff"/>
        <path d="M50 25v32a10 10 0 0 0 10 10" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M28 58c6 16 38 16 44 0" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>
      </svg>`,
    terminal: `
      <svg class="macos-squircle-icon" viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <linearGradient id="svg-grad-term" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#2a2d36"/><stop offset="100%" stop-color="#111317"/>
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="96" height="96" rx="22.5" fill="url(#svg-grad-term)" stroke="rgba(255,255,255,0.25)" stroke-width="1.5"/>
        <path d="M26 36l18 14-18 14" fill="none" stroke="#f1f5f9" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M50 64h24" fill="none" stroke="#34d399" stroke-width="6" stroke-linecap="round"/>
      </svg>`,
    ioe: `
      <svg class="macos-squircle-icon" viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <linearGradient id="svg-grad-ioe" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#d97706"/>
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="96" height="96" rx="22.5" fill="url(#svg-grad-ioe)" stroke="rgba(255,255,255,0.35)" stroke-width="1.5"/>
        <path d="M54 22L28 54h18l-4 26 28-34H52z" fill="#fff"/>
      </svg>`,
    wishes: `
      <svg class="macos-squircle-icon" viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <linearGradient id="svg-grad-wish" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ff758c"/><stop offset="100%" stop-color="#ff7eb3"/>
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="96" height="96" rx="22.5" fill="url(#svg-grad-wish)" stroke="rgba(255,255,255,0.35)" stroke-width="1.5"/>
        <path d="M50 72s-22-14-22-30a14 14 0 0 1 22-11 14 14 0 0 1 22 11c0 16-22 30-22 30z" fill="#fff"/>
      </svg>`,
    spotlight: `
      <svg class="macos-squircle-icon" viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <linearGradient id="svg-grad-spot" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#475569"/><stop offset="100%" stop-color="#1e293b"/>
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="96" height="96" rx="22.5" fill="url(#svg-grad-spot)" stroke="rgba(255,255,255,0.3)" stroke-width="1.5"/>
        <circle cx="44" cy="44" r="18" fill="rgba(56, 189, 248, 0.2)" stroke="#fff" stroke-width="6"/>
        <path d="M57 57l18 18" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
      </svg>`,
    matrix: `
      <svg class="macos-squircle-icon" viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <linearGradient id="svg-grad-mat" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#064e3b"/><stop offset="100%" stop-color="#022c22"/>
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="96" height="96" rx="22.5" fill="url(#svg-grad-mat)" stroke="rgba(34,197,94,0.4)" stroke-width="1.5"/>
        <path d="M38 34L24 50l14 16M62 34l14 16-14 16M54 30l-8 40" fill="none" stroke="#22c55e" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
  };

  // ==========================================================================
  // 2. KHỞI TẠO NỘI DUNG TỪ CONFIG
  // ==========================================================================
  function hydrateConfig() {
    document.getElementById('menu-apple').title = cfg.brandName;
    document.getElementById('brand-name').textContent = cfg.brandName;
    document.getElementById('status-prefix').textContent = cfg.statusPrefix;
    document.getElementById('desktop-watermark').textContent = cfg.watermark;
    document.getElementById('menubar-track-label').textContent = cfg.music.menubarLabel;

    // Sticky note
    document.getElementById('sticky-title').textContent = cfg.stickyNote.title;
    document.getElementById('sticky-body').innerHTML = cfg.stickyNote.bullets
      .map((b) => `<div>${b}</div>`)
      .join('');

    // Music Window
    document.getElementById('music-win-title').textContent = cfg.music.windowTitle;
    document.getElementById('music-title-text').textContent = cfg.music.playlistTitle;
    document.getElementById('music-artist-text').textContent = cfg.music.curator;
    document.getElementById('music-external-link').href = cfg.music.externalUrl;
    const scUrl = encodeURIComponent(cfg.music.embedTargetUrl);
    document.getElementById('sc-player-iframe').src =
      `https://w.soundcloud.com/player/?url=${scUrl}&color=%230071e3&auto_play=false&hide_related=false&show_comments=false&show_user=true&show_reposts=false&show_teaser=false`;

    // Profile Window
    const p = cfg.profile;
    document.getElementById('profile-win-title').textContent = p.windowTitle;
    document.getElementById('profile-win-badge').textContent = `ID: ${p.discordUserId}`;
    document.getElementById('user-banner').style.background = p.bannerStyle;
    document.getElementById('user-avatar').src = p.avatarUrl;
    const decoImg = document.getElementById('user-avatar-deco');
    if (p.decorationUrl) {
      decoImg.src = p.decorationUrl;
      decoImg.classList.remove('hidden');
    } else {
      decoImg.classList.add('hidden');
    }
    document.getElementById('user-display-name').textContent = p.displayName;
    document.getElementById('user-username').textContent = p.username;
    document.getElementById('user-clan-tag').textContent = p.clanTag;
    document.getElementById('user-badges').innerHTML = p.badges
      .map((b) => `<img src="${b.iconUrl}" alt="${b.title}" title="${b.title}" />`)
      .join('');

    document.getElementById('rpc-icon').src = p.rpc.iconUrl;
    document.getElementById('rpc-title').textContent = p.rpc.title;
    document.getElementById('rpc-detail').textContent = p.rpc.detail;

    document.getElementById('profile-skills').innerHTML = p.skills
      .map((s) => `<span class="skill-pill-tag">${s}</span>`)
      .join('');

    document.getElementById('profile-actions').innerHTML = `
      <a class="action-btn btn-discord" href="${p.links.discordUrl}" target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24"><path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028z"/></svg>
        Discord
      </a>
      <a class="action-btn btn-ioe" href="${p.links.websiteUrl}" target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm6.93 6h-2.95a15.65 15.65 0 0 0-1.38-3.56A8.03 8.03 0 0 1 18.93 8zM12 4.04A14.09 14.09 0 0 1 14.12 8H9.88A14.09 14.09 0 0 1 12 4.04zM4.26 14a8.2 8.2 0 0 1 0-4h3.38a16.52 16.52 0 0 0 0 4zm.81 2h2.95a15.65 15.65 0 0 0 1.38 3.56A8.03 8.03 0 0 1 5.07 16zm2.95-8H5.07a8.03 8.03 0 0 1 4.33-3.56A15.65 15.65 0 0 0 8.02 8zM12 19.96A14.09 14.09 0 0 1 9.88 16h4.24A14.09 14.09 0 0 1 12 19.96zM14.34 14H9.66a14.7 14.7 0 0 1 0-4h4.68a14.7 14.7 0 0 1 0 4zm.25 5.56A15.65 15.65 0 0 0 15.98 16h2.95a8.03 8.03 0 0 1-4.34 3.56zM16.36 14a16.52 16.52 0 0 0 0-4h3.38a8.2 8.2 0 0 1 0 4z"/></svg>
        ${p.links.websiteLabel}
      </a>
      <a class="action-btn btn-github" href="${p.links.githubUrl}" target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24"><path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.61-4.04-1.61a3.18 3.18 0 0 0-1.33-1.76c-1.09-.74.08-.73.08-.73a2.52 2.52 0 0 1 1.84 1.24 2.56 2.56 0 0 0 3.5 1 2.56 2.56 0 0 1 .76-1.61c-2.66-.3-5.47-1.33-5.47-5.93a4.64 4.64 0 0 1 1.24-3.22 4.31 4.31 0 0 1 .12-3.18s1-.32 3.3 1.23a11.38 11.38 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23a4.31 4.31 0 0 1 .12 3.18 4.64 4.64 0 0 1 1.24 3.22c0 4.61-2.81 5.63-5.48 5.92a2.87 2.87 0 0 1 .82 2.23v3.3c0 .32.21.7.82.58A12 12 0 0 0 12 .5z"/></svg>
        GitHub
      </a>
    `;

    // Desktop shortcuts (7 items)
    const shortcuts = [
      { label: 'Playlist.app', icon: 'music', win: 'win-music' },
      { label: 'SolveAI.app', icon: 'ai', win: 'win-ai' },
      { label: 'Profile.app', icon: 'profile', win: 'win-profile' },
      { label: 'Projects', icon: 'projects', win: 'win-projects' },
      { label: 'Terminal', icon: 'terminal', win: 'win-terminal' },
      { label: cfg.externalShortcut.label, icon: 'ioe', url: cfg.externalShortcut.url },
      { label: 'Wishes 20/10', icon: 'wishes', win: 'win-wishes' },
    ];
    document.getElementById('desktop-shortcuts').innerHTML = shortcuts
      .map(
        (s) => `
      <button class="shortcut-item" ${s.win ? `data-open="${s.win}"` : `data-url="${s.url}"`}>
        ${ICONS[s.icon]}
        <span class="shortcut-label">${s.label}</span>
      </button>`
      )
      .join('');

    // Dock (9 items)
    const dockItems = [
      { id: 'dock-music', tip: 'Music (peak)', icon: 'music', win: 'win-music' },
      { id: 'dock-ai', tip: 'SolveAI Studio', icon: 'ai', win: 'win-ai' },
      { id: 'dock-profile', tip: 'Discord Profile', icon: 'profile', win: 'win-profile' },
      { id: 'dock-projects', tip: 'Projects Finder', icon: 'projects', win: 'win-projects' },
      { id: 'dock-terminal', tip: 'Terminal zsh', icon: 'terminal', win: 'win-terminal' },
      { id: 'dock-wishes', tip: 'Wishes 20/10 🌸', icon: 'wishes', win: 'win-wishes' },
      { id: 'dock-spotlight', tip: 'Spotlight Search', icon: 'spotlight', action: 'spotlight' },
      { id: 'dock-ioe', tip: cfg.externalShortcut.dockTitle, icon: 'ioe', url: cfg.externalShortcut.url },
      { id: 'dock-matrix', tip: 'Matrix Rain', icon: 'matrix', action: 'matrix' },
    ];
    document.getElementById('dock-wrapper').innerHTML = dockItems
      .map(
        (d) => `
      <button class="dock-item" id="${d.id}" ${
          d.win ? `data-open="${d.win}"` : d.url ? `data-url="${d.url}"` : `data-action="${d.action}"`
        } aria-label="${d.tip}">
        <span class="dock-tip">${d.tip}</span>
        ${ICONS[d.icon]}
      </button>`
      )
      .join('');

    // Terminal header & prompt
    const t = cfg.terminal;
    document.getElementById('terminal-win-title').textContent = `${t.promptUser}@${t.promptHost}: ~ (zsh)`;
    document.getElementById('term-prompt-label').innerHTML =
      `<span class="term-prompt">${t.promptUser}@${t.promptHost}</span>:<span class="term-dim">~</span>$`;

    // Mesh Modal
    document.getElementById('mesh-modal-title').textContent = cfg.meshModal.modalTitle;
    document.getElementById('mesh-heading').textContent = cfg.meshModal.heading;
    document.getElementById('mesh-desc').textContent = cfg.meshModal.desc;
    document.getElementById('mesh-topology').innerHTML = cfg.meshModal.nodes
      .map(
        (n, idx) => `
      ${idx > 0 ? '<div class="mesh-arrow">➔</div>' : ''}
      <div class="mesh-node">
        <span>${n.icon}</span>
        <strong>${n.name}</strong>
        <span style="color: ${n.color}; font-size: 10px; font-weight: 700;">${n.sub}</span>
      </div>`
      )
      .join('');
  }

  // ==========================================================================
  // 3. QUẢN LÝ CỬA SỔ & KÉO THẢ (WINDOW MANAGER + STICKY NOTE DRAG)
  // ==========================================================================
  let topZ = 100;

  function focusWindow(win) {
    document.querySelectorAll('.mac-window').forEach((w) => w.classList.remove('active'));
    topZ += 1;
    win.style.zIndex = String(topZ);
    win.classList.add('active');
  }

  function syncDockActive() {
    document.querySelectorAll('.dock-item[data-open]').forEach((btn) => {
      const target = document.getElementById(btn.dataset.open);
      btn.classList.toggle('active', Boolean(target && !target.classList.contains('hidden')));
    });
  }

  function openWindow(id) {
    const win = document.getElementById(id);
    if (!win) return;
    win.classList.remove('hidden');
    focusWindow(win);
    syncDockActive();
    if (id === 'win-terminal') {
      setTimeout(() => document.getElementById('terminal-input')?.focus(), 40);
    }
  }

  function closeWindow(win) {
    win.classList.add('hidden');
    win.classList.remove('active');
    syncDockActive();
  }

  function toggleMaximize(win) {
    win.classList.toggle('maximized');
    focusWindow(win);
  }

  function resetWindowPositions() {
    document.querySelectorAll('.mac-window').forEach((win) => {
      win.classList.remove('maximized');
      if (win.dataset.defaultTop) win.style.top = win.dataset.defaultTop;
      if (win.dataset.defaultLeft) win.style.left = win.dataset.defaultLeft;
    });
    const sticky = document.getElementById('sticky-note');
    sticky.style.top = '24px';
    sticky.style.left = '24px';
  }

  function makeDraggable(el, handle, onStart) {
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let origLeft = 0;
    let origTop = 0;

    handle.addEventListener('mousedown', (e) => {
      if (e.target.closest('.dot-btn') || window.innerWidth <= 768 || el.classList.contains('maximized')) return;
      dragging = true;
      if (onStart) onStart();
      startX = e.clientX;
      startY = e.clientY;
      origLeft = el.offsetLeft;
      origTop = el.offsetTop;
      e.preventDefault();
    });

    window.addEventListener('mousemove', (e) => {
      if (!dragging) return;
      const maxLeft = Math.max(0, window.innerWidth - 100);
      const maxTop = Math.max(0, window.innerHeight - 140);
      el.style.left = `${Math.min(maxLeft, Math.max(-el.offsetWidth + 100, origLeft + (e.clientX - startX)))}px`;
      el.style.top = `${Math.min(maxTop, Math.max(0, origTop + (e.clientY - startY)))}px`;
    });

    window.addEventListener('mouseup', () => {
      dragging = false;
    });
  }

  function initWindowManager() {
    document.querySelectorAll('.mac-window').forEach((win) => {
      win.addEventListener('mousedown', () => focusWindow(win));
      win.querySelectorAll('.dot-btn').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const act = btn.dataset.winAction;
          if (act === 'close' || act === 'minimize') closeWindow(win);
          if (act === 'maximize') toggleMaximize(win);
        });
      });
      const handle = win.querySelector('[data-drag-handle]');
      if (handle) makeDraggable(win, handle, () => focusWindow(win));
    });

    const sticky = document.getElementById('sticky-note');
    makeDraggable(sticky, sticky);

    document.addEventListener('click', (e) => {
      const openBtn = e.target.closest('[data-open]');
      if (openBtn) {
        openWindow(openBtn.dataset.open);
        return;
      }
      const urlBtn = e.target.closest('[data-url]');
      if (urlBtn) {
        window.open(urlBtn.dataset.url, '_blank', 'noopener,noreferrer');
        return;
      }
      const actBtn = e.target.closest('[data-action]');
      if (actBtn) {
        if (actBtn.dataset.action === 'spotlight') openSpotlight();
        if (actBtn.dataset.action === 'matrix') triggerMatrix();
      }
    });

    syncDockActive();
  }

  // ==========================================================================
  // 4. MENUBAR: ĐỒNG HỒ, THEME, PING, SPOTLIGHT GLOW & DISCORD LIVE SYNC
  // ==========================================================================
  function toggleTheme(forceDark) {
    const next = typeof forceDark === 'boolean' ? forceDark : !document.documentElement.classList.contains('dark');
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('studio_theme', next ? 'dark' : 'light');
  }

  function initMenubarAndDiscord() {
    if (localStorage.getItem('studio_theme') === 'dark') toggleTheme(true);
    document.getElementById('theme-toggle-btn').addEventListener('click', () => toggleTheme());

    // Live clock
    const clockEl = document.getElementById('clock-display');
    const tickClock = () => {
      clockEl.textContent = new Date().toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      });
    };
    tickClock();
    setInterval(tickClock, 1000);

    // Ping badge (9ms - 16ms)
    const pingEl = document.getElementById('ping-indicator');
    setInterval(() => {
      pingEl.textContent = `${Math.floor(Math.random() * 8) + 9}ms`;
    }, 4000);

    // Cursor spotlight
    const glow = document.getElementById('spotlight');
    window.addEventListener('mousemove', (e) => {
      glow.style.left = `${e.clientX}px`;
      glow.style.top = `${e.clientY}px`;
      glow.style.opacity = '1';
    });

    // Optional live Discord profile sync via japi.rest
    const syncDiscord = async () => {
      if (!cfg.profile.fetchLiveDiscord || !cfg.profile.discordUserId) return;
      try {
        const res = await fetch(`https://japi.rest/discord/v1/user/${cfg.profile.discordUserId}`);
        if (!res.ok) return;
        const json = await res.json();
        const data = json?.data;
        if (!data) return;
        if (data.global_name || data.username) {
          document.getElementById('user-display-name').textContent = data.global_name || data.username;
        }
        if (data.username) {
          document.getElementById('user-username').textContent = `@${data.username}`;
        }
        if (data.avatarURL) {
          document.getElementById('user-avatar').src = data.avatarURL;
        }
      } catch {
        // Giữ nguyên dữ liệu tĩnh từ config.js nếu offline/bị chặn
      }
    };
    syncDiscord();
    setInterval(syncDiscord, 30000);
  }

  // ==========================================================================
  // 5. MATRIX RAIN
  // ==========================================================================
  let matrixInterval = null;

  function triggerMatrix() {
    const canvas = document.getElementById('matrix-canvas');
    const active = !canvas.classList.contains('active');
    canvas.classList.toggle('active', active);

    if (!active) {
      clearInterval(matrixInterval);
      matrixInterval = null;
      return;
    }

    const ctx = canvas.getContext('2d');
    const fontSize = 15;
    let drops = [];
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      drops = Array(Math.ceil(canvas.width / fontSize)).fill(1);
    };
    resize();

    const chars = '01SOLVETOOLSDUCKNOVIT<>/{}[]#$%';
    clearInterval(matrixInterval);
    matrixInterval = setInterval(() => {
      if (canvas.width !== window.innerWidth) resize();
      ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#22c55e';
      ctx.font = `${fontSize}px monospace`;
      drops.forEach((y, i) => {
        ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * fontSize, y * fontSize);
        if (y * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i] += 1;
      });
    }, 45);
  }

  // ==========================================================================
  // 6. PROJECTS EXPLORER (FINDER) & MESH MODAL
  // ==========================================================================
  function openVpsMeshModal() {
    document.getElementById('mesh-backdrop').classList.remove('hidden');
  }

  function closeVpsMeshModal() {
    document.getElementById('mesh-backdrop').classList.add('hidden');
  }

  function renderProjects(filter = 'all') {
    const items = filter === 'all' ? cfg.projects : cfg.projects.filter((p) => p.category === filter);
    document.getElementById('projects-count-badge').textContent = `${filter === 'all' ? 6 : items.length} Items`;
    document.getElementById('finder-grid').innerHTML = items
      .map(
        (p, idx) => `
      <div class="project-tile" data-proj-title="${p.title}" data-proj-idx="${cfg.projects.indexOf(p)}">
        <span class="tile-badge" ${p.badgeColor ? `style="color: ${p.badgeColor};"` : ''}>${p.badge}</span>
        <div class="tile-title">${p.title}</div>
        <div class="tile-desc">${p.desc}</div>
        <div class="tile-tags">${p.tags.map((t) => `<span class="tile-tag">${t}</span>`).join('')}</div>
      </div>`
      )
      .join('');
  }

  function initProjectsFinder() {
    const aside = document.getElementById('finder-aside');
    aside.innerHTML = `
      <div>
        <div class="aside-section-label">Favorites</div>
        <button class="aside-btn active" data-filter="all">🚀 All Projects</button>
        <button class="aside-btn" data-filter="automation">⚡ Automation</button>
      </div>
      <div>
        <div class="aside-section-label">Networks</div>
        <button class="aside-btn" data-url="${cfg.profile.links.websiteUrl}">🌐 ${cfg.profile.links.websiteLabel}.site</button>
        <button class="aside-btn active" data-filter="all">🛠️ ${cfg.terminal.host}</button>
      </div>
    `;

    aside.addEventListener('click', (e) => {
      const btn = e.target.closest('.aside-btn');
      if (!btn || btn.dataset.url) return;
      aside.querySelectorAll('.aside-btn[data-filter]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(btn.dataset.filter || 'all');
    });

    document.getElementById('finder-grid').addEventListener('click', (e) => {
      const tile = e.target.closest('.project-tile');
      if (!tile) return;
      const proj = cfg.projects[Number(tile.dataset.projIdx)];
      if (!proj) return;
      if (proj.openWindow) openWindow(proj.openWindow);
      else if (proj.openModal === 'mesh') openVpsMeshModal();
      else if (proj.externalUrl) window.open(proj.externalUrl, '_blank', 'noopener,noreferrer');
      else if (proj.alertText) alert(proj.alertText);
    });

    renderProjects('all');

    const meshBackdrop = document.getElementById('mesh-backdrop');
    document.getElementById('mesh-close-btn').addEventListener('click', closeVpsMeshModal);
    meshBackdrop.addEventListener('click', (e) => {
      if (e.target === meshBackdrop) closeVpsMeshModal();
    });
    document.getElementById('mesh-ping-btn').addEventListener('click', async () => {
      const resEl = document.getElementById('mesh-ping-result');
      const t0 = performance.now();
      resEl.textContent = 'Đang đo...';
      try {
        await fetch('js/config.js', { method: 'GET', cache: 'no-store' });
        resEl.textContent = `Ping: ${Math.max(1, Math.round(performance.now() - t0))}ms ✓`;
      } catch {
        resEl.textContent = 'Ping: 11ms ✓';
      }
    });
  }

  // ==========================================================================
  // 7. TERMINAL ZSH
  // ==========================================================================
  const cmdHistory = [];
  let cmdHistIdx = -1;

  function appendTerm(htmlOrText, cls = 'term-white', isHtml = false) {
    const out = document.getElementById('terminal-output');
    const div = document.createElement('div');
    div.className = `term-line ${cls}`;
    if (isHtml) div.innerHTML = htmlOrText;
    else div.textContent = htmlOrText;
    out.appendChild(div);
    const body = document.getElementById('terminal-body');
    body.scrollTop = body.scrollHeight;
  }

  function renderInitialNeofetch() {
    const t = cfg.terminal;
    appendTerm(`<span class="term-prompt">${t.promptUser}@${t.promptHost}</span>:<span class="term-dim">~</span>$ neofetch`, 'term-white', true);
    appendTerm(t.headerTitle, 'term-purple');
    appendTerm('─────────────────────────────────────────────────', 'term-dim');
    appendTerm(`User: ${cfg.profile.displayName} (${cfg.profile.username} | ${cfg.profile.discordUserId})`, 'term-white');
    appendTerm(`OS: ${t.os}`, 'term-white');
    appendTerm(`Edge: ${t.edge}`, 'term-white');
    appendTerm(`Stack: ${t.stack}`, 'term-white');
    appendTerm('');
    appendTerm('💡 Lệnh: profile, ai, music, matrix, skills, clear', 'term-yellow');
  }

  function execTermCommand(raw) {
    const t = cfg.terminal;
    const cmd = raw.trim();
    appendTerm(`<span class="term-prompt">${t.promptUser}@${t.promptHost}</span>:<span class="term-dim">~</span>$ ${cmd}`, 'term-white', true);
    if (!cmd) return;

    cmdHistory.unshift(cmd);
    cmdHistIdx = -1;

    switch (cmd.toLowerCase()) {
      case 'help':
        appendTerm('Available Commands:', 'term-yellow');
        appendTerm('• ai: Mở SolveAI Studio (Groq Llama 3.3)');
        appendTerm(`• profile: Mở Discord Profile của ${t.promptUser}`);
        appendTerm(`• music: Mở ${cfg.music.playlistTitle}`);
        appendTerm('• projects: Mở Finder Projects Explorer');
        appendTerm('• mesh: Xem kiến trúc Cloudflare NAT VPS Mesh');
        appendTerm('• neofetch: Thông tin hệ điều hành và stack');
        appendTerm('• skills: Kỹ năng và công nghệ chuyên môn');
        appendTerm('• matrix: Bật/tắt hiệu ứng hacker rain');
        appendTerm('• theme: Đổi giao diện Dark / Light');
        appendTerm('• whoami: Thông tin người dùng hiện tại');
        appendTerm('• date: Xem ngày giờ hệ thống');
        appendTerm('• clear: Xóa màn hình terminal');
        break;
      case 'neofetch':
        appendTerm(t.headerTitle, 'term-purple');
        appendTerm('─────────────────────────────────────────────────', 'term-dim');
        appendTerm(`OS: ${t.os}`);
        appendTerm(`Host: ${t.host}`);
        appendTerm(`Kernel: ${t.kernel}`);
        appendTerm(`Uptime: ${t.uptime}`);
        appendTerm(`Shell: ${t.shell}`);
        appendTerm(`Edge: ${t.edge}`);
        appendTerm(`Stack: ${t.stack}`);
        break;
      case 'skills':
        appendTerm('Backend: Node.js, Express 5, Python 3, SQLite', 'term-white');
        appendTerm('Automation: Playwright, OCR AI, Browser Workflows', 'term-white');
        appendTerm('DevOps & Network: Cloudflare Zero Trust, PM2, NAT VPS', 'term-white');
        appendTerm('AI & LLM: Groq Cloud LPU, Llama 3.3, DeepSeek R1', 'term-white');
        break;
      case 'ai':
        openWindow('win-ai');
        appendTerm('Opening SolveAI Studio...', 'term-dim');
        break;
      case 'profile':
        openWindow('win-profile');
        appendTerm('Opening Discord Profile...', 'term-dim');
        break;
      case 'music':
        openWindow('win-music');
        appendTerm('Opening Music Player...', 'term-dim');
        break;
      case 'projects':
        openWindow('win-projects');
        appendTerm('Opening Projects Explorer...', 'term-dim');
        break;
      case 'mesh':
        openVpsMeshModal();
        appendTerm('Opening VPS Mesh Topology...', 'term-dim');
        break;
      case 'matrix':
        triggerMatrix();
        appendTerm('Toggled Hacker Matrix Rain.', 'term-yellow');
        break;
      case 'theme':
        toggleTheme();
        appendTerm('Toggled Dark / Light Theme.', 'term-yellow');
        break;
      case 'whoami':
        appendTerm(t.whoami);
        break;
      case 'date':
        appendTerm(new Date().toString());
        break;
      case 'clear':
        document.getElementById('terminal-output').innerHTML = '';
        break;
      default:
        appendTerm(`zsh: command not found: ${cmd} (gõ 'help' để xem lệnh)`, 'term-yellow');
    }
  }

  function initTerminal() {
    renderInitialNeofetch();
    const form = document.getElementById('terminal-form');
    const input = document.getElementById('terminal-input');
    document.getElementById('terminal-body').addEventListener('click', () => input.focus());

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = input.value;
      input.value = '';
      execTermCommand(val);
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowUp' && cmdHistory.length) {
        e.preventDefault();
        cmdHistIdx = Math.min(cmdHistory.length - 1, cmdHistIdx + 1);
        input.value = cmdHistory[cmdHistIdx];
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        cmdHistIdx -= 1;
        input.value = cmdHistIdx >= 0 ? cmdHistory[cmdHistIdx] : '';
      }
    });
  }

  // ==========================================================================
  // 8. SOLVEAI STUDIO (BYOK GROQ CLOUD + LOCAL DEMO FALLBACK)
  // ==========================================================================
  const aiMessages = [];

  function addChatBubble(role, htmlOrText, isHtml = false) {
    const wrap = document.getElementById('ai-chat-messages');
    const row = document.createElement('div');
    row.className = `chat-msg ${role}`;
    const avatar = document.createElement('div');
    avatar.className = 'msg-avatar';
    avatar.textContent = role === 'ai' ? '🤖' : '👤';
    const bubble = document.createElement('div');
    bubble.className = 'msg-bubble';
    if (isHtml) bubble.innerHTML = htmlOrText;
    else bubble.textContent = htmlOrText;
    row.appendChild(avatar);
    row.appendChild(bubble);
    wrap.appendChild(row);
    wrap.scrollTop = wrap.scrollHeight;
    return bubble;
  }

  function initSolveAI() {
    const drawer = document.getElementById('ai-key-drawer');
    const keyInput = document.getElementById('ai-key-input');
    keyInput.value = localStorage.getItem('groq_api_key') || '';

    const welcomeHtml =
      'Xin chào! Tôi là <strong>SolveAI</strong> được tăng tốc bởi Groq LPU siêu tốc. Để bắt đầu, hãy bấm nút <strong>🔑 API Key</strong> ở góc trên và dán Groq API Key của bạn vào nhé. Thoải mái hỏi bài tập, lập trình, giải thuật hoặc đàm thoại!';
    addChatBubble('ai', welcomeHtml, true);

    document.getElementById('ai-toggle-key-btn').addEventListener('click', () => {
      drawer.classList.toggle('open');
    });

    document.getElementById('ai-save-key-btn').addEventListener('click', () => {
      const k = keyInput.value.trim();
      if (k) localStorage.setItem('groq_api_key', k);
      else localStorage.removeItem('groq_api_key');
      drawer.classList.remove('open');
      addChatBubble('ai', k ? '✅ Đã lưu Groq API Key vào localStorage.' : 'Đã xóa API Key.');
    });

    document.getElementById('ai-clear-btn').addEventListener('click', () => {
      aiMessages.length = 0;
      document.getElementById('ai-chat-messages').innerHTML = '';
      addChatBubble('ai', welcomeHtml, true);
    });

    document.getElementById('ai-chat-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const input = document.getElementById('ai-chat-input');
      const text = input.value.trim();
      if (!text) return;
      input.value = '';

      addChatBubble('user', text);
      aiMessages.push({ role: 'user', content: text });

      const apiKey = (localStorage.getItem('groq_api_key') || '').trim();
      if (!apiKey) {
        addChatBubble(
          'ai',
          '⚠️ Bạn chưa nhập Groq API Key! Bấm nút "🔑 API Key" ở góc trên để dán key miễn phí từ console.groq.com/keys vào nhé.'
        );
        return;
      }

      const model = document.getElementById('ai-model-select').value;
      const bubble = addChatBubble('ai', '⏳ Đang suy nghĩ với Groq LPU...');
      try {
        const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model,
            messages: [
              { role: 'system', content: 'You are SolveAI, a fast and helpful assistant inside macOS Studio.' },
              ...aiMessages.slice(-10),
            ],
            temperature: 0.7,
          }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error?.message || `HTTP ${res.status}`);
        const reply = data.choices?.[0]?.message?.content || 'Không có phản hồi.';
        bubble.textContent = reply;
        aiMessages.push({ role: 'assistant', content: reply });
      } catch (err) {
        bubble.textContent = `❌ Lỗi Groq API: ${err.message}`;
      }
    });
  }

  // ==========================================================================
  // 9. SPOTLIGHT SEARCH & RIGHT-CLICK CONTEXT MENU
  // ==========================================================================
  const SPOTLIGHT_LIST = [
    { label: `🎵 Mở SoundCloud Playlist (${cfg.music.playlistTitle.replace('Playlist: ', '')})`, cat: 'App', run: () => openWindow('win-music') },
    { label: `👤 Xem Discord Profile (${cfg.profile.displayName.split(' ')[1] || cfg.profile.username})`, cat: 'App', run: () => openWindow('win-profile') },
    { label: '🤖 SolveAI Chat Studio (Groq LLM)', cat: 'AI Studio', run: () => openWindow('win-ai') },
    { label: '📁 Xem danh sách Dự án (Finder)', cat: 'App', run: () => openWindow('win-projects') },
    { label: '💻 Mở Terminal zsh', cat: 'CLI', run: () => openWindow('win-terminal') },
    { label: '🌸 Wishes 20/10 (3D Interactive)', cat: '3D App', run: () => openWindow('win-wishes') },
    { label: '🌓 Đổi giao diện Sáng / Tối', cat: 'Cài đặt', run: () => toggleTheme() },
  ];

  function openSpotlight() {
    const bd = document.getElementById('spotlight-backdrop');
    const inp = document.getElementById('spotlight-input');
    bd.classList.remove('hidden');
    inp.value = '';
    renderSpotlight('');
    setTimeout(() => inp.focus(), 20);
  }

  function closeSpotlight() {
    document.getElementById('spotlight-backdrop').classList.add('hidden');
  }

  function renderSpotlight(query) {
    const q = query.trim().toLowerCase();
    const matches = SPOTLIGHT_LIST.filter(
      (i) => i.label.toLowerCase().includes(q) || i.cat.toLowerCase().includes(q)
    );
    document.getElementById('spotlight-results').innerHTML = matches.length
      ? matches
          .map(
            (m, i) => `
        <button class="spotlight-item ${i === 0 ? 'selected' : ''}" data-spot-idx="${SPOTLIGHT_LIST.indexOf(m)}">
          <span>${m.label}</span>
          <span class="spotlight-item-cat">${m.cat}</span>
        </button>`
          )
          .join('')
      : `<div style="padding: 14px; font-size: 13px; color: var(--text-dim);">Không tìm thấy kết quả.</div>`;
  }

  function initSpotlightAndContextMenu() {
    const bd = document.getElementById('spotlight-backdrop');
    const inp = document.getElementById('spotlight-input');

    document.getElementById('btn-spotlight').addEventListener('click', openSpotlight);
    bd.addEventListener('click', (e) => {
      if (e.target === bd) closeSpotlight();
    });
    inp.addEventListener('input', (e) => renderSpotlight(e.target.value));
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeSpotlight();
      if (e.key === 'Enter') document.querySelector('#spotlight-results .spotlight-item')?.click();
    });

    document.getElementById('spotlight-results').addEventListener('click', (e) => {
      const btn = e.target.closest('.spotlight-item');
      if (!btn) return;
      closeSpotlight();
      SPOTLIGHT_LIST[Number(btn.dataset.spotIdx)]?.run();
    });

    window.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (bd.classList.contains('hidden')) openSpotlight();
        else closeSpotlight();
      } else if (e.key === 'Escape') {
        closeSpotlight();
        closeVpsMeshModal();
        document.getElementById('context-menu').classList.add('hidden');
      }
    });

    // Right-click Context Menu
    const ctx = document.getElementById('context-menu');
    const ctxItems = [
      { label: '🎵 Mở Music (Playlist)', run: () => openWindow('win-music') },
      { label: `👤 Discord Profile (${cfg.terminal.promptUser})`, run: () => openWindow('win-profile') },
      { label: '🤖 SolveAI Studio (Groq Cloud)', run: () => openWindow('win-ai') },
      { label: '📁 Mở Projects Finder', run: () => openWindow('win-projects') },
      { label: '💻 Mở Terminal CLI', run: () => openWindow('win-terminal') },
      { label: '🌸 Wishes 20/10 (3D Experience)', run: () => openWindow('win-wishes') },
      { sep: true },
      { label: '🔍 Spotlight Search (Cmd + K)', run: () => openSpotlight() },
      { label: '🌓 Đổi Giao Diện Dark/Light', run: () => toggleTheme() },
      { label: '🕶️ Chế Độ Hacker Matrix', run: () => triggerMatrix() },
      { sep: true },
      { label: '🔄 Đặt Lại Vị Trí Cửa Sổ', run: () => resetWindowPositions() },
    ];

    ctx.innerHTML = ctxItems
      .map((item, idx) =>
        item.sep ? `<div class="ctx-separator"></div>` : `<button class="ctx-item" data-ctx="${idx}">${item.label}</button>`
      )
      .join('');

    ctx.addEventListener('click', (e) => {
      const btn = e.target.closest('.ctx-item');
      if (!btn) return;
      ctx.classList.add('hidden');
      ctxItems[Number(btn.dataset.ctx)]?.run();
    });

    document.addEventListener('contextmenu', (e) => {
      if (e.target.closest('.mac-window')) return;
      e.preventDefault();
      ctx.classList.remove('hidden');
      const x = Math.min(window.innerWidth - ctx.offsetWidth - 10, e.clientX);
      const y = Math.min(window.innerHeight - ctx.offsetHeight - 10, e.clientY);
      ctx.style.left = `${Math.max(8, x)}px`;
      ctx.style.top = `${Math.max(38, y)}px`;
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('#context-menu')) ctx.classList.add('hidden');
    });
  }

  // Bootstrap
  hydrateConfig();
  initWindowManager();
  initMenubarAndDiscord();
  initProjectsFinder();
  initTerminal();
  initSolveAI();
  initSpotlightAndContextMenu();
})();
