/**
 * ============================================================================
 * FILE CẤU HÌNH TRUNG TÂM — CHỈ CẦN SỬA FILE NÀY ĐỂ ĐỔI THÔNG TIN CỦA BẠN!
 * ============================================================================
 * Mẹo: Tìm chữ "[THAY ĐỔI Ở ĐÂY]" để điền nhanh tên, link, nhạc, profile, dự án.
 */
window.STUDIO_CONFIG = {
  // 1. [THAY ĐỔI Ở ĐÂY] Tên Studio trên Menubar & Watermark góc dưới bên phải
  brandName: 'luxz Studio',
  watermark: '© 2026 luxz (luxz_skibidi) • solvetools.tech',
  statusPrefix: 'NAT', // Chữ hiển thị ở pill ping góc phải Menubar (VD: NAT: 9ms)

  // 2. [THAY ĐỔI Ở ĐÂY] Nội dung giấy ghi chú (Sticky Note) góc trên bên trái
  stickyNote: {
    title: "luxz Desktop",
    bullets: [
      '• Nhạc playlist SoundCloud đã bật sẵn ở giữa màn hình 🎧',
      '• Bấm các icon ở thanh <strong>Dock</strong> dưới để mở thêm AI Studio, Profile, Projects, Terminal!',
      '• <strong>Chuột phải</strong> bất kỳ đâu để mở menu macOS.',
    ],
  },

  // 3. [THAY ĐỔI Ở ĐÂY] Nhạc SoundCloud (Thay link playlist/bài hát SoundCloud của bạn)
  music: {
    menubarLabel: '🎵 peak songs',
    windowTitle: 'Music — peak (luxz)',
    playlistTitle: 'Playlist: peak',
    curator: 'Curated by luxz',
    externalUrl: 'hhttps://soundcloud.com/luxz-973820607/sets/sigma',
    // Dán link playlist hoặc bài hát SoundCloud vào đây (hoặc giữ nguyên api.soundcloud.com/playlists/...)
    embedTargetUrl: 'https://soundcloud.com/luxz-973820607/sets/sigma',
  },

  // 4. [THAY ĐỔI Ở ĐÂY] Hồ sơ Discord & Kỹ năng
  profile: {
    // Điền Discord User ID của bạn (nếu muốn tự động đồng bộ tên/avatar từ Discord API)
    // Đặt fetchLiveDiscord: false nếu bạn chỉ muốn dùng thông tin tĩnh bên dưới
    discordUserId: '1290909998129610782',
    fetchLiveDiscord: true,

    windowTitle: 'Discord Profile — luxz',
    displayName: '🩴 luxz  ᶻ 𝗓 𐰁 .ᐟ',
    username: '@luxzisriel',
    clanTag: '👑 WZRD',

    // Ảnh banner (có thể đổi thành link ảnh hoặc mã màu gradient CSS)
    bannerStyle: 'linear-gradient(135deg, #2b2d42, #111827)',
    // Link ảnh đại diện mặc định (nếu không dùng fetchLiveDiscord hoặc mạng lỗi)
    avatarUrl: 'https://cdn.discordapp.com/avatars/1279723989610266677/0c2e6972f1bf89bc5cf92fc71ecb4c85.png?size=256',
    // Link khung avatar Discord (để chuỗi rỗng '' nếu không muốn hiện khung)
    decorationUrl: 'https://cdn.discordapp.com/media/v1/collectibles-shop/1578106176036409555/animated',

    badges: [
      { title: 'HypeSquad Balance', iconUrl: 'https://cdn.discordapp.com/badge-icons/011940fd013da3f7fb926e4a1cd2e618.png' },
      { title: 'Nitro Subscriber', iconUrl: 'https://cdn.discordapp.com/badge-icons/2ba85e8026a8614b640c2837bcdfe21b.png' },
    ],

    // Hoạt động RPC giả lập
    rpc: {
      iconUrl: 'https://cdn.discordapp.com/embed/avatars/1.png',
      title: 'Building Solvers on VS Code',
      detail: 'Workspace: solvetools.tech',
    },

    // Danh sách kỹ năng (pill tags)
    skills: [
      '⚡ Node.js / Express',
      '🐍 Python',
      '🤖 Playwright',
      '🗄️ SQLite',
      '🛡️ Cloudflare Zero Trust',
    ],

    // 3 nút liên kết dưới cùng Profile
    links: {
      discordUrl: 'https://discord.com/users/1290909998129610782',
      websiteLabel: 'update soon',
      websiteUrl: 'update soon',
      githubUrl: 'update soon',
    },
  },

  // 5. [THAY ĐỔI Ở ĐÂY] Shortcut ngoài Desktop & thanh Dock (nút thứ 6 ngoài Desktop là link ngoài)
  externalShortcut: {
    label: 'update soon',
    dockTitle: 'update soon',
    url: '',
  },

  // 6. [THAY ĐỔI Ở ĐÂY] Danh sách dự án trong Projects Explorer (Finder)
  projects: [
    {
      badge: '⭐ Live Production',
      badgeColor: '',
      category: 'automation',
      title: 'IOE Web Standalone Solver',
      desc: 'Hệ thống giải đề thi Olympic Tiếng Anh tự động với OCR AI, quản lý credit, giao diện macOS Pro.',
      tags: ['Node.js', 'Express 5', 'SQLite'],
      externalUrl: '',
    },
    {
      badge: '🤖 AI Powered',
      badgeColor: '#0a84ff',
      category: 'ai',
      title: 'SolveAI Studio (Groq LPU)',
      desc: 'Trợ lý hội thoại và giải thuật siêu tốc sử dụng mạng lưới suy luận Groq Cloud và Llama 3.3.',
      tags: ['Llama 3.3', 'Groq API', 'Streaming'],
      openWindow: 'win-ai',
    },
    {
      badge: '🌸 Special 20/10',
      badgeColor: '#ff758c',
      category: 'special',
      title: '3D Interactive Wishes (20/10)',
      desc: 'Trải nghiệm thiệp mừng 20/10 tương tác không gian 3D Three.js với hiệu ứng ánh sáng, cánh hoa và lời chúc ấm áp.',
      tags: ['Three.js', 'WebGL 3D', 'Interactive'],
      openWindow: 'win-wishes',
    },
    {
      badge: '🚀 In Development',
      badgeColor: '#c084fc',
      category: 'ai',
      title: 'SolveTools Engine Hub',
      desc: 'Cổng giải đề và trợ lý học tập đa năng tích hợp AI Llama-3 siêu tốc.',
      tags: ['AI Solver', 'Groq API'],
      alertText: 'SolveTools Hub đang được phát triển!',
    },
    {
      badge: '🛡️ Infrastructure',
      badgeColor: '#10b981',
      category: 'infra',
      title: 'Cloudflare NAT VPS Mesh',
      desc: 'Kiến trúc Multi-Domain trên VPS NAT với Cloudflare Zero Trust Tunnel.',
      tags: ['cloudflared', 'PM2', 'Interactive ⚡'],
      openModal: 'mesh',
    },
  ],

  // 7. [THAY ĐỔI Ở ĐÂY] Nội dung Modal Kiến trúc VPS Mesh
  meshModal: {
    modalTitle: '🛡️ Cloudflare NAT VPS Mesh Topology',
    heading: 'Kiến Trúc Mạng Zero Trust Multi-Domain',
    desc: 'Hệ thống tunnel mã hóa end-to-end kết nối toàn bộ domain cá nhân qua Cloudflare Edge tới VPS NAT đặt tại Nha Trang.',
    nodes: [
      { icon: '🌐', name: 'Client (Web)', sub: 'HTTPS / WSS', color: 'var(--text-dim)' },
      { icon: '☁️', name: 'Cloudflare Edge', sub: 'WAF + SSL', color: 'var(--accent)' },
      { icon: '🖥️', name: 'cloudflared', sub: 'Zero Trust', color: 'var(--green)' },
      { icon: '⚡', name: 'NAT VPS (:3001)', sub: 'Nha Trang', color: '#f59e0b' },
    ],
  },

  // 8. [THAY ĐỔI Ở ĐÂY] Thông tin trong Terminal (neofetch & whoami)
  terminal: {
    promptUser: 'luxz',
    promptHost: 'sigmatay',
    headerTitle: ' luxz Studio — macOS Pro Grid Edition',
    os: 'Ubuntu 22.04 LTS (NAT VPS • Ca Mau)',
    host: 'solvetools.tech',
    kernel: 'Linux 5.15.0-x86_64',
    uptime: '99.98% High Availability',
    shell: 'zsh 5.9 (macOS Mock Shell)',
    edge: 'Cloudflare Zero Trust Tunnel Mesh',
    stack: 'Node.js 20 • Python 3 • Playwright • SQLite • Express 5',
    whoami: 'luxz (guest@solvetools.tech)',
  },
};
