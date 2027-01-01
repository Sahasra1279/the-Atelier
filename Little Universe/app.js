/* ==========================================================================
   Little Universe — Local-First Celestial Sanctuary PWA
   Pure Vanilla JS · IndexedDB · Living Celestial Canvas · Zero Frameworks
   ========================================================================== */

(() => {
  'use strict';

  /* ==================== CONSTANTS & CATALOGS ==================== */
  const DB_NAME = 'LittleUniverseDB';
  const DB_VERSION = 1;
  const BACKUP_VERSION = 1;

  const THEME_META = {
    sunrise: {
      label: 'Sunrise',
      metaColor: '#f3c6d2',
      subtitle: 'Soft golden morning breaking',
      greeting: 'Good morning',
      whisper: 'Let the warm blush of morning meet you gently.'
    },
    daylight: {
      label: 'Daylight',
      metaColor: '#a7cdf5',
      subtitle: 'Under airy powder skies',
      greeting: 'Soft afternoon',
      whisper: 'Small quiet joys drift like white clouds overhead.'
    },
    sunset: {
      label: 'Sunset',
      metaColor: '#4c2f5c',
      subtitle: 'Golden hour & dusty rose',
      greeting: 'Golden evening',
      whisper: 'Pause to gather the amber light before it fades.'
    },
    moonlight: {
      label: 'Moonlight',
      metaColor: '#0c132d',
      subtitle: 'Under quiet starlight',
      greeting: 'Quiet night',
      whisper: 'Every small quiet moment belongs in your constellation.'
    }
  };

  const MOODS = [
    { id: 'radiant', label: 'Radiant', color: '#f9ca7d', icon: 'sun' },
    { id: 'peaceful', label: 'Peaceful', color: '#9ed6cb', icon: 'wave' },
    { id: 'grateful', label: 'Grateful', color: '#f4a7b9', icon: 'heart' },
    { id: 'hopeful', label: 'Hopeful', color: '#b7d98c', icon: 'spark' },
    { id: 'dreamy', label: 'Dreamy', color: '#b8b6f8', icon: 'cloud' },
    { id: 'tender', label: 'Tender', color: '#f1b99e', icon: 'petal' },
    { id: 'tired', label: 'Tired', color: '#9cb2d6', icon: 'moon' },
    { id: 'heavy', label: 'Heavy', color: '#8697bf', icon: 'drop' }
  ];

  const MEMORY_CATEGORIES = [
    'Moment', 'Friend', 'Nature', 'Dream', 'Gratitude', 'Milestone', 'Travel', 'Sound'
  ];

  const ACCENT_SWATCHES = [
    '#f4c98c', '#f4a7b9', '#b8b6f8', '#9ed6cb', '#9bc4ff', '#f3b290', '#d1a8f0', '#b7d98c'
  ];

  const TAB_ORDER = ['home', 'goals', 'habits', 'memories', 'insights'];

  const ICONS = {
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/></svg>',
    sunrise: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v3M5.6 7.6l2.1 2.1M18.4 7.6l-2.1 2.1M3 16h18M7 16a5 5 0 0 1 10 0M5 20h14"/></svg>',
    sunset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 10V3M9.5 6.5 12 4l2.5 2.5M3 16h18M7 16a5 5 0 0 1 10 0M5 20h14"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5Z"/></svg>',
    auto: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.7 4.7L18.5 9.5l-4.8 1.8L12 16l-1.7-4.7L5.5 9.5l4.8-1.8L12 3Z"/><path d="M18.5 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2Z"/></svg>',
    wave: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 12c2.5-3 5-3 7.5 0s5 3 7.5 0 2.5-1.5 3-2"/><path d="M3 17c2.5-3 5-3 7.5 0s5 3 7.5 0 2.5-1.5 3-2" opacity="0.65"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7.5-4.7-9.2-9C1.6 7.8 3.8 4.8 7 4.8c2 0 3.7 1.1 5 2.8 1.3-1.7 3-2.8 5-2.8 3.2 0 5.4 3 4.2 6.2-1.7 4.3-9.2 9-9.2 9Z"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.2 6.3L20.5 11.5l-6.3 2.2L12 20l-2.2-6.3L3.5 11.5l6.3-2.2L12 3Z"/></svg>',
    cloud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6.8 18h10.4a4.2 4.2 0 0 0 .5-8.37 5.5 5.5 0 0 0-10.57-1.25A3.9 3.9 0 0 0 6.8 18Z"/></svg>',
    petal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20c4.5-3.2 7-7.4 7-11.5A4.5 4.5 0 0 0 12 4.6 4.5 4.5 0 0 0 5 8.5C5 12.6 7.5 16.8 12 20Z"/><path d="M12 20v-7"/></svg>',
    drop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5S6 10.6 6 14.5a6 6 0 0 0 12 0C18 10.6 12 3.5 12 3.5Z"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19c2-7 8-13 14-14-1 6-7 12-14 14Z"/><path d="M5 19l8-8"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Z"/><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/></svg>',
    cup: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 9h11v5.5a5.5 5.5 0 0 1-11 0V9Z"/><path d="M16 10.5h1.5a2.5 2.5 0 0 1 0 5H16M6 20h10M8.5 5.5v1M12 4.5v2"/></svg>',
    music: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/></svg>',
    feather: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.2 3.8a5 5 0 0 0-7 0L5 12v7h7l8.2-8.2a5 5 0 0 0 0-7Z"/><path d="M16 8 3 21"/></svg>',
    compass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m16.2 7.8-2.1 6.3-6.3 2.1 2.1-6.3 6.3-2.1Z"/></svg>',
    camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/><circle cx="12" cy="13" r="3.2"/></svg>',
    mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.8 4.8L19 7.5"/></svg>',
    edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2m-9 0 1 14h8l1-14"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5.5v13l11-6.5-11-6.5Z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6.5" y="5" width="4" height="14" rx="1"/><rect x="13.5" y="5" width="4" height="14" rx="1"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3.2v5.8c0 5-3.4 8.3-8 9.8-4.6-1.5-8-4.8-8-9.8V6.2L12 3Z"/><path d="m9 12 2.2 2.2L15.5 9.8"/></svg>',
    target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9L12 3Z"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="9" cy="8.5" r="3"/><circle cx="16.5" cy="9.5" r="2.3"/><path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5M15 14.5c2.2 0 4.2 1.3 4.8 4"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>'
  };

  const HABIT_ICON_KEYS = [
    'drop', 'spark', 'leaf', 'sun', 'moon', 'book', 'cup', 'heart', 'feather', 'music', 'cloud', 'compass'
  ];

  /* ==================== HELPERS ==================== */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function uid(prefix = 'id') {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  }

  function formatDateISO(dateObj = new Date()) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, '0');
    const d = String(dateObj.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function parseISODate(iso) {
    if (!iso || typeof iso !== 'string') return new Date();
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(y, (m || 1) - 1, d || 1);
  }

  function addDays(dateObj, delta) {
    const d = new Date(dateObj);
    d.setDate(d.getDate() + delta);
    return d;
  }

  function formatPrettyDate(iso, options = { month: 'short', day: 'numeric', year: 'numeric' }) {
    return parseISODate(iso).toLocaleDateString(undefined, options);
  }

  function formatDuration(seconds = 0) {
    const s = Math.max(0, Math.round(Number(seconds) || 0));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${m}:${String(rem).padStart(2, '0')}`;
  }

  function formatBytes(bytes) {
    if (!bytes || bytes < 1024) return `${Math.round(bytes || 0)} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  function escapeHTML(str = '') {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  function getMoodById(id) {
    return MOODS.find((m) => m.id === id) || MOODS[0];
  }

  function deterministicTilt(seedStr = '') {
    let h = 0;
    for (let i = 0; i < seedStr.length; i++) {
      h = ((h << 5) - h) + seedStr.charCodeAt(i);
      h |= 0;
    }
    const norm = ((Math.abs(h) % 100) / 100) * 6.2 - 3.1;
    return Math.abs(norm) < 0.7 ? (norm < 0 ? -1.4 : 1.4) : Number(norm.toFixed(2));
  }

  function showToast(message, duration = 2600) {
    const stack = $('#toastStack');
    if (!stack) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    stack.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('out');
      setTimeout(() => toast.remove(), 280);
    }, duration);
  }

  function detectSkyTheme(date = new Date()) {
    const h = date.getHours();
    if (h >= 6 && h < 10) return 'sunrise';
    if (h >= 10 && h < 16) return 'daylight';
    if (h >= 16 && h < 19) return 'sunset';
    return 'moonlight';
  }

  /* ==================== INDEXEDDB WRAPPER ==================== */
  class UniverseDB {
    constructor() {
      this.db = null;
    }

    open() {
      return new Promise((resolve, reject) => {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains('settings')) {
            db.createObjectStore('settings', { keyPath: 'key' });
          }
          if (!db.objectStoreNames.contains('moods')) {
            db.createObjectStore('moods', { keyPath: 'date' });
          }
          if (!db.objectStoreNames.contains('goals')) {
            db.createObjectStore('goals', { keyPath: 'id' });
          }
          if (!db.objectStoreNames.contains('habits')) {
            db.createObjectStore('habits', { keyPath: 'id' });
          }
          if (!db.objectStoreNames.contains('habitLogs')) {
            db.createObjectStore('habitLogs', { keyPath: 'key' });
          }
          if (!db.objectStoreNames.contains('memories')) {
            db.createObjectStore('memories', { keyPath: 'id' });
          }
        };
        req.onsuccess = (e) => {
          this.db = e.target.result;
          resolve(this.db);
        };
        req.onerror = () => reject(req.error);
      });
    }

    tx(storeName, mode = 'readonly') {
      return this.db.transaction(storeName, mode).objectStore(storeName);
    }

    getAll(storeName) {
      return new Promise((resolve, reject) => {
        const req = this.tx(storeName).getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => reject(req.error);
      });
    }

    put(storeName, value) {
      return new Promise((resolve, reject) => {
        const req = this.tx(storeName, 'readwrite').put(value);
        req.onsuccess = () => resolve(value);
        req.onerror = () => reject(req.error);
      });
    }

    delete(storeName, key) {
      return new Promise((resolve, reject) => {
        const req = this.tx(storeName, 'readwrite').delete(key);
        req.onsuccess = () => resolve();
        req.onerror = () => reject(req.error);
      });
    }

    clear(storeName) {
      return new Promise((resolve, reject) => {
        const req = this.tx(storeName, 'readwrite').clear();
        req.onsuccess = () => resolve();
        req.onerror = () => reject(req.error);
      });
    }

    bulkPut(storeName, items = []) {
      return new Promise((resolve, reject) => {
        if (!items.length) return resolve();
        const transaction = this.db.transaction(storeName, 'readwrite');
        const store = transaction.objectStore(storeName);
        items.forEach((item) => store.put(item));
        transaction.oncomplete = () => resolve();
        transaction.onerror = () => reject(transaction.error);
      });
    }
  }

  /* ==================== LIVING CELESTIAL CANVAS ENGINE ==================== */
  class CelestialSky {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.theme = 'moonlight';
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.rafId = null;
      this.lastTs = 0;
      this.time = 0;
      this.reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      this.stars = [];
      this.constellations = [];
      this.shootingStars = [];
      this.nextShootAt = 2.6;
      this.clouds = [];
      this.motes = [];
      this.moonSprite = this.buildMoonSprite();

      this.initEntities();
      this.resize();
      window.addEventListener('resize', () => this.resize(), { passive: true });
    }

    buildMoonSprite() {
      const size = 160;
      const off = document.createElement('canvas');
      off.width = size;
      off.height = size;
      const c = off.getContext('2d');
      const cx = size * 0.5;
      const cy = size * 0.5;
      const r = size * 0.34;

      // Soft outer halo
      const halo = c.createRadialGradient(cx, cy, r * 0.4, cx, cy, size * 0.5);
      halo.addColorStop(0, 'rgba(232, 232, 255, 0.34)');
      halo.addColorStop(0.55, 'rgba(176, 186, 255, 0.10)');
      halo.addColorStop(1, 'rgba(160, 170, 255, 0)');
      c.fillStyle = halo;
      c.beginPath();
      c.arc(cx, cy, size * 0.5, 0, Math.PI * 2);
      c.fill();

      // Draw crisp crescent onto a temporary canvas to cleanly destination-out
      const mCanvas = document.createElement('canvas');
      mCanvas.width = size;
      mCanvas.height = size;
      const mc = mCanvas.getContext('2d');

      const moonGrad = mc.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
      moonGrad.addColorStop(0, '#fffdf6');
      moonGrad.addColorStop(0.6, '#f4f0ff');
      moonGrad.addColorStop(1, '#d9defa');
      mc.fillStyle = moonGrad;
      mc.beginPath();
      mc.arc(cx, cy, r, 0, Math.PI * 2);
      mc.fill();

      // Subtle moon crater dimples
      mc.fillStyle = 'rgba(170, 176, 212, 0.18)';
      mc.beginPath();
      mc.arc(cx - r * 0.36, cy + r * 0.18, r * 0.16, 0, Math.PI * 2);
      mc.arc(cx - r * 0.18, cy - r * 0.32, r * 0.11, 0, Math.PI * 2);
      mc.fill();

      // Crescent cutout
      mc.globalCompositeOperation = 'destination-out';
      mc.beginPath();
      mc.arc(cx + r * 0.42, cy - r * 0.24, r * 0.86, 0, Math.PI * 2);
      mc.fill();

      c.drawImage(mCanvas, 0, 0);
      return off;
    }

    initEntities() {
      // Twinkling stars
      this.stars = Array.from({ length: 105 }, () => {
        const hueRoll = Math.random();
        let color = '255, 250, 238';
        if (hueRoll > 0.72) color = '206, 218, 255';
        else if (hueRoll > 0.50) color = '255, 232, 198';
        return {
          x: Math.random(),
          y: Math.random() * 0.88,
          r: Math.random() * 1.55 + 0.45,
          phase: Math.random() * Math.PI * 2,
          speed: Math.random() * 1.4 + 0.6,
          baseAlpha: Math.random() * 0.55 + 0.30,
          color
        };
      });

      // Subtle celestial constellations (normalized viewport coords)
      this.constellations = [
        {
          points: [[0.14, 0.16], [0.22, 0.13], [0.29, 0.18], [0.25, 0.26], [0.35, 0.29], [0.43, 0.24]],
          edges: [[0, 1], [1, 2], [2, 3], [3, 0], [2, 4], [4, 5]]
        },
        {
          points: [[0.62, 0.34], [0.71, 0.30], [0.78, 0.37], [0.87, 0.33]],
          edges: [[0, 1], [1, 2], [2, 3]]
        },
        {
          points: [[0.16, 0.54], [0.24, 0.49], [0.31, 0.56], [0.23, 0.62]],
          edges: [[0, 1], [1, 2], [2, 3], [3, 0]]
        }
      ];

      // Translucent drifting clouds
      this.clouds = Array.from({ length: 8 }, (_, i) => ({
        x: (i / 8) * 1.3 - 0.15,
        y: 0.14 + (i % 4) * 0.18 + Math.random() * 0.08,
        w: 0.30 + Math.random() * 0.26,
        h: 0.055 + Math.random() * 0.045,
        speed: 0.0045 + Math.random() * 0.0055,
        opacity: 0.22 + Math.random() * 0.22
      }));

      // Floating warm dust motes / sunlit shimmer particles
      this.motes = Array.from({ length: 38 }, () => ({
        x: Math.random(),
        y: Math.random(),
        r: Math.random() * 2.4 + 0.9,
        speedY: 0.008 + Math.random() * 0.015,
        driftX: (Math.random() - 0.5) * 0.01,
        phase: Math.random() * Math.PI * 2,
        alpha: Math.random() * 0.5 + 0.22
      }));
    }

    setTheme(theme) {
      this.theme = theme;
    }

    resize() {
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = Math.round(this.width * this.dpr);
      this.canvas.height = Math.round(this.height * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      if (this.reducedMotion) this.render();
    }

    start() {
      if (this.reducedMotion) {
        this.render();
        return;
      }
      this.lastTs = performance.now();
      const loop = (ts) => {
        const dt = Math.min((ts - this.lastTs) / 1000, 0.05);
        this.lastTs = ts;
        this.update(dt);
        this.render();
        this.rafId = requestAnimationFrame(loop);
      };
      this.rafId = requestAnimationFrame(loop);
    }

    update(dt) {
      this.time += dt;

      // Drift clouds
      for (const c of this.clouds) {
        c.x += c.speed * dt;
        if (c.x - c.w > 1.2) {
          c.x = -c.w - 0.12;
        }
      }

      // Drift warm motes upward softly
      for (const m of this.motes) {
        m.y -= m.speedY * dt;
        m.x += Math.sin(this.time * 0.6 + m.phase) * 0.006 * dt + m.driftX * dt;
        if (m.y < -0.05) {
          m.y = 1.05;
          m.x = Math.random();
        }
        if (m.x < -0.05) m.x = 1.05;
        if (m.x > 1.05) m.x = -0.05;
      }

      // Shooting stars (moonlight)
      if (this.theme === 'moonlight') {
        if (this.time >= this.nextShootAt) {
          this.shootingStars.push({
            x: Math.random() * 0.68 + 0.12,
            y: Math.random() * 0.30 + 0.04,
            vx: 0.42 + Math.random() * 0.18,
            vy: 0.22 + Math.random() * 0.10,
            life: 0,
            duration: 0.95 + Math.random() * 0.45,
            length: 85 + Math.random() * 55
          });
          this.nextShootAt = this.time + 5.5 + Math.random() * 7.5;
        }

        for (let i = this.shootingStars.length - 1; i >= 0; i--) {
          const s = this.shootingStars[i];
          s.life += dt;
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          if (s.life >= s.duration) {
            this.shootingStars.splice(i, 1);
          }
        }
      } else {
        this.shootingStars.length = 0;
      }
    }

    drawCloud(x, y, w, h, rgb, alpha) {
      const ctx = this.ctx;
      ctx.save();
      const grad = ctx.createRadialGradient(x, y, h * 0.12, x, y, w * 0.52);
      grad.addColorStop(0, `rgba(${rgb}, ${alpha})`);
      grad.addColorStop(0.55, `rgba(${rgb}, ${alpha * 0.45})`);
      grad.addColorStop(1, `rgba(${rgb}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(x, y, w * 0.5, h * 0.95, 0, 0, Math.PI * 2);
      ctx.fill();

      // Secondary wispy puff
      const grad2 = ctx.createRadialGradient(x + w * 0.18, y - h * 0.25, h * 0.1, x + w * 0.18, y - h * 0.25, w * 0.34);
      grad2.addColorStop(0, `rgba(${rgb}, ${alpha * 0.8})`);
      grad2.addColorStop(1, `rgba(${rgb}, 0)`);
      ctx.fillStyle = grad2;
      ctx.beginPath();
      ctx.ellipse(x + w * 0.18, y - h * 0.22, w * 0.32, h * 0.72, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    render() {
      const ctx = this.ctx;
      const w = this.width;
      const h = this.height;
      ctx.clearRect(0, 0, w, h);

      if (this.theme === 'sunrise') this.renderSunrise(w, h);
      else if (this.theme === 'daylight') this.renderDaylight(w, h);
      else if (this.theme === 'sunset') this.renderSunset(w, h);
      else this.renderMoonlight(w, h);
    }

    renderSunrise(w, h) {
      const ctx = this.ctx;
      const sunX = w * 0.5;
      const sunY = h * 0.92 - Math.sin(this.time * 0.12) * 14;

      // Soft golden rising sunbeams
      ctx.save();
      ctx.translate(sunX, sunY);
      const beamCount = 7;
      for (let i = 0; i < beamCount; i++) {
        const angle = -Math.PI + (Math.PI * (i + 0.5)) / beamCount + Math.sin(this.time * 0.18 + i) * 0.04;
        const beamLen = Math.max(w, h) * 1.05;
        ctx.save();
        ctx.rotate(angle);
        const rayGrad = ctx.createLinearGradient(0, 0, beamLen, 0);
        const alpha = 0.11 + 0.04 * Math.sin(this.time * 0.5 + i * 1.3);
        rayGrad.addColorStop(0, `rgba(255, 224, 152, ${alpha})`);
        rayGrad.addColorStop(0.55, `rgba(255, 214, 178, ${alpha * 0.42})`);
        rayGrad.addColorStop(1, 'rgba(255, 230, 200, 0)');
        ctx.fillStyle = rayGrad;
        ctx.beginPath();
        ctx.moveTo(0, -10);
        ctx.lineTo(beamLen, -75);
        ctx.lineTo(beamLen, 75);
        ctx.lineTo(0, 10);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();

      // Warm rising sun glow
      const orb = ctx.createRadialGradient(sunX, sunY, 12, sunX, sunY, w * 0.55);
      orb.addColorStop(0, 'rgba(255, 248, 220, 0.78)');
      orb.addColorStop(0.28, 'rgba(255, 204, 156, 0.42)');
      orb.addColorStop(1, 'rgba(255, 198, 176, 0)');
      ctx.fillStyle = orb;
      ctx.fillRect(0, 0, w, h);

      // Drifting translucent blush & cream clouds
      for (const c of this.clouds) {
        this.drawCloud(c.x * w, c.y * h, c.w * w, c.h * h, '255, 244, 238', c.opacity * 1.05);
      }

      // Soft warm motes
      for (let i = 0; i < 18; i++) {
        const m = this.motes[i];
        const twinkle = 0.6 + 0.4 * Math.sin(this.time * 1.4 + m.phase);
        ctx.fillStyle = `rgba(255, 242, 202, ${m.alpha * twinkle * 0.7})`;
        ctx.beginPath();
        ctx.arc(m.x * w, m.y * h, m.r * 0.9, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    renderDaylight(w, h) {
      const ctx = this.ctx;
      const sx = w * 0.78;
      const sy = h * 0.16;

      // Subtle sunlight shimmer halo
      const shimmer = 1 + 0.06 * Math.sin(this.time * 0.8);
      const sunHalo = ctx.createRadialGradient(sx, sy, 8, sx, sy, w * 0.44 * shimmer);
      sunHalo.addColorStop(0, 'rgba(255, 255, 255, 0.72)');
      sunHalo.addColorStop(0.35, 'rgba(232, 242, 255, 0.34)');
      sunHalo.addColorStop(1, 'rgba(220, 224, 255, 0)');
      ctx.fillStyle = sunHalo;
      ctx.fillRect(0, 0, w, h);

      // Slow wispy cloud-white & lavender clouds
      for (let i = 0; i < this.clouds.length; i++) {
        const c = this.clouds[i];
        const rgb = i % 2 === 0 ? '255, 255, 255' : '236, 230, 255';
        this.drawCloud(c.x * w, c.y * h, c.w * w * 1.15, c.h * h * 1.1, rgb, c.opacity * 1.15);
      }

      // Delicate sunlit shimmer bokeh specks
      for (let i = 0; i < 20; i++) {
        const m = this.motes[i];
        const pulse = 0.4 + 0.6 * Math.sin(this.time * 1.1 + m.phase);
        ctx.fillStyle = `rgba(255, 255, 255, ${m.alpha * pulse * 0.55})`;
        ctx.beginPath();
        ctx.arc(m.x * w, m.y * h, m.r * 1.25, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    renderSunset(w, h) {
      const ctx = this.ctx;
      const hx = w * 0.5;
      const hy = h * 0.94;

      // Glowing golden-hour horizon orb
      const glow = ctx.createRadialGradient(hx, hy, 18, hx, hy, Math.max(w, h) * 0.62);
      glow.addColorStop(0, 'rgba(255, 236, 178, 0.68)');
      glow.addColorStop(0.28, 'rgba(255, 176, 128, 0.36)');
      glow.addColorStop(0.6, 'rgba(218, 124, 146, 0.14)');
      glow.addColorStop(1, 'rgba(130, 72, 118, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // Soft dusty-rose cloud ribbons
      for (let i = 0; i < 6; i++) {
        const c = this.clouds[i];
        const rgb = i % 2 === 0 ? '255, 198, 174' : '196, 126, 152';
        this.drawCloud(c.x * w, (c.y * 0.8 + 0.18) * h, c.w * w * 1.2, c.h * h * 0.8, rgb, c.opacity * 0.65);
      }

      // First faint evening stars near the mauve zenith
      for (let i = 0; i < 22; i++) {
        const s = this.stars[i];
        if (s.y > 0.35) continue;
        const tw = 0.45 + 0.55 * Math.sin(this.time * s.speed + s.phase);
        ctx.fillStyle = `rgba(255, 240, 232, ${s.baseAlpha * tw * 0.55})`;
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r * 0.78, 0, Math.PI * 2);
        ctx.fill();
      }

      // Floating warm golden dust motes
      for (const m of this.motes) {
        const tw = 0.5 + 0.5 * Math.sin(this.time * 1.3 + m.phase);
        ctx.fillStyle = `rgba(255, 224, 168, ${m.alpha * tw * 0.85})`;
        ctx.beginPath();
        ctx.arc(m.x * w, m.y * h, m.r * 0.95, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    renderMoonlight(w, h) {
      const ctx = this.ctx;

      // Subtle constellation lines
      ctx.save();
      ctx.lineWidth = 0.85;
      for (const con of this.constellations) {
        ctx.strokeStyle = 'rgba(202, 214, 255, 0.14)';
        ctx.beginPath();
        for (const [a, b] of con.edges) {
          const pa = con.points[a];
          const pb = con.points[b];
          ctx.moveTo(pa[0] * w, pa[1] * h);
          ctx.lineTo(pb[0] * w, pb[1] * h);
        }
        ctx.stroke();

        // Anchor constellation stars
        for (const [px, py] of con.points) {
          const twinkle = 0.68 + 0.32 * Math.sin(this.time * 1.4 + px * 12);
          ctx.fillStyle = `rgba(244, 246, 255, ${0.72 * twinkle})`;
          ctx.beginPath();
          ctx.arc(px * w, py * h, 1.85, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();

      // Twinkling stars
      for (const s of this.stars) {
        const tw = 0.42 + 0.58 * Math.sin(this.time * s.speed + s.phase);
        const alpha = s.baseAlpha * tw;
        ctx.fillStyle = `rgba(${s.color}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        ctx.fill();

        if (s.r > 1.55) {
          const glowR = s.r * 4.2;
          const sg = ctx.createRadialGradient(s.x * w, s.y * h, 0, s.x * w, s.y * h, glowR);
          sg.addColorStop(0, `rgba(${s.color}, ${alpha * 0.45})`);
          sg.addColorStop(1, `rgba(${s.color}, 0)`);
          ctx.fillStyle = sg;
          ctx.beginPath();
          ctx.arc(s.x * w, s.y * h, glowR, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Luminous crescent moon
      const moonSize = Math.min(w * 0.32, 148);
      const moonX = w * 0.79 - moonSize * 0.5;
      const moonY = h * 0.14 - moonSize * 0.5 + Math.sin(this.time * 0.25) * 3;
      ctx.drawImage(this.moonSprite, moonX, moonY, moonSize, moonSize);

      // Gentle shooting stars
      for (const s of this.shootingStars) {
        const progress = s.life / s.duration;
        const fade = Math.sin(progress * Math.PI);
        const headX = s.x * w;
        const headY = s.y * h;
        const mag = Math.hypot(s.vx, s.vy);
        const tailX = headX - (s.vx / mag) * s.length;
        const tailY = headY - (s.vy / mag) * s.length;

        const g = ctx.createLinearGradient(headX, headY, tailX, tailY);
        g.addColorStop(0, `rgba(255, 250, 232, ${fade * 0.9})`);
        g.addColorStop(0.35, `rgba(218, 224, 255, ${fade * 0.42})`);
        g.addColorStop(1, 'rgba(200, 212, 255, 0)');
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.8;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(headX, headY);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        ctx.fillStyle = `rgba(255, 253, 240, ${fade})`;
        ctx.beginPath();
        ctx.arc(headX, headY, 2.1, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  /* ==================== IMAGE COMPRESSION ==================== */
  function compressImageFile(file, maxDim = 1080, quality = 0.78) {
    return new Promise((resolve, reject) => {
      if (!file || !file.type.startsWith('image/')) {
        return reject(new Error('Please select a valid image file.'));
      }
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Could not read the image.'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('Could not load the image.'));
        img.onload = () => {
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            const ratio = Math.min(maxDim / width, maxDim / height);
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL('image/jpeg', quality);
          resolve(dataUrl);
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function fileToDataURL(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error('Could not read file.'));
      reader.readAsDataURL(file);
    });
  }

  /* ==================== APPLICATION STATE ==================== */
  const db = new UniverseDB();
  let sky = null;

  const state = {
    activeTab: 'home',
    settings: {
      userName: 'You',
      friendName: 'My Friend',
      themeOverride: 'auto',
      lastBackupAt: null,
      initialized: false
    },
    moods: new Map(),      // date -> { date, mood, note, updatedAt }
    goals: [],             // array of goal objects
    habits: [],            // array of habit objects
    habitLogs: new Map(),  // `${habitId}_${date}` -> log obj
    memories: [],          // array of memory objects

    // UI filters & selections
    goalFilter: 'all',
    habitSelectedDate: formatDateISO(),
    memoryViewMode: 'gallery',
    memoryTypeFilter: 'all',
    memoryMoodFilter: 'all',
    memoryCategoryFilter: 'all',
    memorySearch: '',
    calendarMonth: new Date(),
    timelineSelectedDate: formatDateISO(),
    moodRange: '30',

    // Modal draft state
    goalDraftMilestones: [],
    goalDraftColor: ACCENT_SWATCHES[0],
    habitDraftIcon: 'drop',
    habitDraftColor: ACCENT_SWATCHES[3],
    memoryDraftPhoto: null,
    memoryDraftAudio: null,
    memoryDraftAudioDuration: 0,
    memoryDraftCategory: 'Moment',
    memoryDraftMood: 'peaceful',
    activeDetailMemoryId: null,
    pendingImportData: null,

    // Voice recording
    mediaRecorder: null,
    audioChunks: [],
    recTimerInterval: null,
    recStartMs: 0,

    // Active detail audio playback
    activeAudioEl: null,
    // Route camera input to quick capture or composer
    cameraTarget: 'quick',
    // PWA install prompt
    deferredInstallPrompt: null
  };

  /* ==================== DATA LOADING & FIRST-LAUNCH SEED ==================== */
  async function loadAllData() {
    await db.open();
    const [settingsRows, moodRows, goalRows, habitRows, logRows, memoryRows] = await Promise.all([
      db.getAll('settings'),
      db.getAll('moods'),
      db.getAll('goals'),
      db.getAll('habits'),
      db.getAll('habitLogs'),
      db.getAll('memories')
    ]);

    settingsRows.forEach((row) => {
      state.settings[row.key] = row.value;
    });

    state.moods = new Map(moodRows.map((m) => [m.date, m]));
    state.goals = goalRows.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    state.habits = habitRows.sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
    state.habitLogs = new Map(logRows.map((l) => [l.key, l]));
    state.memories = memoryRows.sort((a, b) => {
      const dateCmp = (b.date || '').localeCompare(a.date || '');
      return dateCmp !== 0 ? dateCmp : (b.createdAt || 0) - (a.createdAt || 0);
    });

    if (!state.settings.initialized) {
      await seedWelcomeData();
    }
  }

  async function saveSetting(key, value) {
    state.settings[key] = value;
    await db.put('settings', { key, value });
  }

  async function seedWelcomeData() {
    const now = Date.now();
    const today = formatDateISO();

    const starterHabits = [
      { id: uid('hab'), title: 'Slow glass of water', icon: 'drop', color: '#9bc4ff', note: 'Start gently before the rush', createdAt: now },
      { id: uid('hab'), title: 'Notice the sky once', icon: 'cloud', color: '#b8b6f8', note: 'Pause and look up for a breath', createdAt: now + 1 },
      { id: uid('hab'), title: 'One kind gratitude note', icon: 'feather', color: '#f4c98c', note: 'Even a tiny ordinary moment counts', createdAt: now + 2 }
    ];

    const starterGoal = {
      id: uid('goal'),
      title: 'Make 2027 a gentle, memorable year',
      description: 'Collect quiet skies, honest pages, and warm memories with my favorite person.',
      category: 'Shared',
      deadline: '2027-12-31',
      color: '#f4a7b9',
      manualProgress: 0,
      milestones: [
        { id: uid('ms'), text: 'Personalize our names on Home', done: false },
        { id: uid('ms'), text: 'Capture our first Polaroid memory', done: false },
        { id: uid('ms'), text: 'Record a voice note time capsule', done: false },
        { id: uid('ms'), text: 'Save a JSON backup snapshot', done: false }
      ],
      createdAt: now,
      updatedAt: now
    };

    const starterMemory = {
      id: uid('mem'),
      type: 'journal',
      date: today,
      title: 'Opening Little Universe',
      caption: 'a quiet place beneath our own sky',
      text: 'This sanctuary stays completely private on your device. Capture Polaroids, write letters to your future self, record fleeting voice notes, and track gentle rhythms as 2027 unfolds.',
      category: 'Dream',
      mood: 'hopeful',
      photoData: null,
      audioData: null,
      audioDuration: 0,
      tilt: -1.4,
      createdAt: now
    };

    await Promise.all([
      saveSetting('userName', 'You'),
      saveSetting('friendName', 'My Friend'),
      saveSetting('themeOverride', 'auto'),
      saveSetting('lastBackupAt', null),
      saveSetting('initialized', true),
      db.bulkPut('habits', starterHabits),
      db.put('goals', starterGoal),
      db.put('memories', starterMemory)
    ]);

    state.habits = starterHabits;
    state.goals = [starterGoal];
    state.memories = [starterMemory];
  }

  /* ==================== THEME & HEADER ==================== */
  function getActiveTheme() {
    const ov = state.settings.themeOverride || 'auto';
    return ov === 'auto' ? detectSkyTheme() : ov;
  }

  function applyTheme() {
    const override = state.settings.themeOverride || 'auto';
    const active = getActiveTheme();
    const meta = THEME_META[active];

    document.documentElement.dataset.theme = active;
    const themeColorMeta = $('#themeColorMeta');
    if (themeColorMeta) themeColorMeta.setAttribute('content', meta.metaColor);

    if (sky) sky.setTheme(active);

    // Header pill update
    const skyIconKey = active === 'daylight' ? 'sun' : (active === 'moonlight' ? 'moon' : active);
    $('#themePillLabel').textContent = override === 'auto' ? `Auto · ${meta.label}` : meta.label;
    const pillIcon = override === 'auto' ? ICONS.auto : ICONS[skyIconKey];
    $('#themePillIcon').innerHTML = pillIcon;

    // Popover aria-checked state
    $$('.theme-option').forEach((btn) => {
      btn.setAttribute('aria-checked', String(btn.dataset.themeChoice === override));
    });

    // Greeting copy
    const greetingName = state.settings.userName || 'You';
    $('#skySubtitle').textContent = meta.subtitle;
    $('#greetingHeading').textContent = `${meta.greeting}, ${greetingName}`;
    $('#dailyWhisper').textContent = meta.whisper;
    $('#heroSkyBadge').innerHTML = ICONS[skyIconKey];

    // Header date
    $('#headerDate').textContent = new Date().toLocaleDateString(undefined, {
      weekday: 'short', month: 'short', day: 'numeric', year: 'numeric'
    });
  }

  /* ==================== 2027 YEAR PROGRESS ==================== */
  function renderYearProgress() {
    const now = new Date();
    const start2027 = new Date(2027, 0, 1, 0, 0, 0, 0);
    const end2027 = new Date(2028, 0, 1, 0, 0, 0, 0);
    const totalMs = end2027 - start2027;
    const circumference = 2 * Math.PI * 50; // r=50

    let pct = 0;
    let badge = 'Day 0 / 365';
    let headline = '2027 Year Progress';
    let desc = '';
    let elapsedMeta = '0 days passed';
    let remainingMeta = '365 days ahead';

    if (now < start2027) {
      const msLeft = start2027 - now;
      const hoursLeft = Math.floor(msLeft / 3600000);
      const minsLeft = Math.floor((msLeft % 3600000) / 60000);
      const daysLeft = Math.floor(hoursLeft / 24);
      pct = 0;
      badge = 'Arriving Soon';
      headline = 'Counting Down to 2027';
      desc = daysLeft >= 1
        ? `A brand-new sky opens in ${daysLeft}d ${hoursLeft % 24}h.`
        : `A brand-new sky opens in ${hoursLeft}h ${minsLeft}m.`;
      elapsedMeta = 'Ready for Day 1';
      remainingMeta = '365 fresh pages';
    } else if (now >= end2027) {
      pct = 100;
      badge = '365 / 365';
      headline = '2027 Complete';
      desc = 'Every single sunrise and starlit night of 2027 is now part of your story.';
      elapsedMeta = '365 days lived';
      remainingMeta = 'All memories kept';
    } else {
      const elapsedMs = now - start2027;
      pct = Math.min(100, Math.max(0, (elapsedMs / totalMs) * 100));
      const dayOfYear = Math.floor(elapsedMs / 86400000) + 1;
      const daysLeft = Math.max(0, 365 - dayOfYear);
      badge = `Day ${dayOfYear} / 365`;
      headline = '2027 Year Progress';
      desc = `You are gently moving through ${now.toLocaleDateString(undefined, { month: 'long' })} of 2027.`;
      elapsedMeta = `${dayOfYear} ${dayOfYear === 1 ? 'day' : 'days'} lived`;
      remainingMeta = `${daysLeft} ${daysLeft === 1 ? 'day' : 'days'} ahead`;
    }

    const displayPct = pct === 0 || pct === 100 ? `${pct}%` : `${pct.toFixed(1)}%`;
    $('#yearPercentLabel').textContent = displayPct;
    $('#yearStatusBadge').textContent = badge;
    $('#yearHeadline').textContent = headline;
    $('#yearDescription').textContent = desc;
    $('#yearElapsedMeta').textContent = elapsedMeta;
    $('#yearRemainingMeta').textContent = remainingMeta;

    const ringOffset = circumference * (1 - pct / 100);
    $('#yearRingFill').style.strokeDashoffset = ringOffset.toFixed(2);

    // Move tiny orbiting star dot along circle r=50 centered (60,60)
    const angleRad = (pct / 100) * Math.PI * 2;
    const starX = 60 + 50 * Math.cos(angleRad);
    const starY = 60 + 50 * Math.sin(angleRad);
    const starEl = $('#yearRingStar');
    starEl.setAttribute('cx', starX.toFixed(2));
    starEl.setAttribute('cy', starY.toFixed(2));

    $('#yearLinearFill').style.width = `${pct.toFixed(2)}%`;
    $('#yearLinearBarWrap').setAttribute('aria-valuenow', Math.round(pct));
  }

  /* ==================== TAB NAVIGATION & DOCK ==================== */
  function switchTab(tabId) {
    if (!TAB_ORDER.includes(tabId)) return;
    state.activeTab = tabId;

    $$('.tab-view').forEach((sec) => {
      sec.classList.toggle('active', sec.dataset.view === tabId);
    });

    const idx = TAB_ORDER.indexOf(tabId);
    $$('.dock-btn').forEach((btn) => {
      const active = btn.dataset.tab === tabId;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-current', active ? 'page' : 'false');
    });

    $('#dockIndicator').style.transform = `translateX(${idx * 100}%)`;
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (tabId === 'home') renderHome();
    else if (tabId === 'goals') renderGoals();
    else if (tabId === 'habits') renderHabits();
    else if (tabId === 'memories') renderMemories();
    else if (tabId === 'insights') renderInsights();
  }

  /* ==================== MODAL SYSTEM ==================== */
  let openModalId = null;

  function openModal(id) {
    closeAllModals(true);
    const modal = $(`#${id}`);
    const backdrop = $('#modalBackdrop');
    if (!modal || !backdrop) return;
    openModalId = id;
    backdrop.classList.remove('hidden');
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeAllModals(keepBackdrop = false) {
    stopVoiceRecording(true);
    stopDetailAudio();
    $$('.modal-sheet').forEach((m) => m.classList.add('hidden'));
    if (!keepBackdrop) {
      $('#modalBackdrop').classList.add('hidden');
      document.body.style.overflow = '';
      openModalId = null;
    }
  }

  function showConfirm({ title, message, okLabel = 'Delete' }) {
    return new Promise((resolve) => {
      $('#confirmTitle').textContent = title;
      $('#confirmMessage').textContent = message;
      const okBtn = $('#confirmOkBtn');
      const cancelBtn = $('#confirmCancelBtn');
      okBtn.textContent = okLabel;

      openModal('confirmModal');

      const cleanup = (result) => {
        okBtn.removeEventListener('click', onOk);
        cancelBtn.removeEventListener('click', onCancel);
        closeAllModals();
        resolve(result);
      };
      const onOk = () => cleanup(true);
      const onCancel = () => cleanup(false);

      okBtn.addEventListener('click', onOk);
      cancelBtn.addEventListener('click', onCancel);
    });
  }

  /* ==================== HOME VIEW ==================== */
  function renderHome() {
    applyTheme();
    $('#namesDisplay').textContent = `${state.settings.userName || 'You'} & ${state.settings.friendName || 'My Friend'}`;
    renderYearProgress();
    renderMoodSelector();
    renderHomeHabits();
    renderHomePolaroid();
  }

  function renderMoodSelector() {
    const today = formatDateISO();
    const entry = state.moods.get(today);
    const grid = $('#moodSelectorGrid');

    grid.innerHTML = MOODS.map((m) => `
      <button type="button" class="mood-btn ${entry && entry.mood === m.id ? 'selected' : ''}" data-mood="${m.id}" style="--mood-color: ${m.color}" aria-pressed="${entry && entry.mood === m.id}">
        <span class="mood-icon">${ICONS[m.icon]}</span>
        <span class="mood-label">${m.label}</span>
      </button>
    `).join('');

    if (entry) {
      const m = getMoodById(entry.mood);
      $('#todayMoodBadge').textContent = m.label;
      $('#todayMoodSubtitle').textContent = entry.note ? `"${entry.note}"` : `Checked in as ${m.label.toLowerCase()} today`;
      $('#moodNoteRow').classList.remove('hidden');
      $('#moodNoteInput').value = entry.note || '';
    } else {
      $('#todayMoodBadge').textContent = 'Unlogged';
      $('#todayMoodSubtitle').textContent = 'Tap a mood to check in with yourself';
      $('#moodNoteRow').classList.add('hidden');
      $('#moodNoteInput').value = '';
    }
  }

  function renderHomeHabits() {
    const today = formatDateISO();
    const listEl = $('#homeHabitsList');
    const previewHabits = state.habits.slice(0, 4);

    if (!previewHabits.length) {
      listEl.innerHTML = `<p class="card-sub">No habits yet. Tap “View all” to create a gentle daily ritual.</p>`;
      $('#homeHabitSummary').textContent = 'Ready whenever you are';
      return;
    }

    const doneCount = state.habits.filter((h) => state.habitLogs.has(`${h.id}_${today}`)).length;
    $('#homeHabitSummary').textContent = doneCount === 0
      ? 'Rest or start small — your pace is perfect'
      : `${doneCount} of ${state.habits.length} gentle check-ins today`;

    listEl.innerHTML = previewHabits.map((h) => {
      const checked = state.habitLogs.has(`${h.id}_${today}`);
      return `
        <div class="home-habit-row ${checked ? 'done' : ''}" style="--habit-color: ${escapeHTML(h.color || '#f4c98c')}">
          <button type="button" class="habit-check-btn ${checked ? 'checked' : ''}" data-toggle-habit="${escapeHTML(h.id)}" data-toggle-date="${today}" aria-label="${checked ? 'Uncheck' : 'Check in'} ${escapeHTML(h.title)}" aria-pressed="${checked}">
            ${ICONS.check}
          </button>
          <div class="home-habit-info">
            <div class="home-habit-title">${escapeHTML(h.title)}</div>
            ${h.note ? `<div class="home-habit-sub">${escapeHTML(h.note)}</div>` : ''}
          </div>
          <span class="habit-row-icon">${ICONS[h.icon] || ICONS.spark}</span>
        </div>
      `;
    }).join('');
  }

  function renderHomePolaroid() {
    const latestPhotoMem = state.memories.find((m) => !!m.photoData);
    const slot = $('#homePolaroidPhoto');
    const cap = $('#homePolaroidCaption');
    const card = $('#homeLatestPolaroid');

    if (latestPhotoMem) {
      slot.innerHTML = `<img src="${latestPhotoMem.photoData}" alt="${escapeHTML(latestPhotoMem.caption || 'Latest Polaroid')}" />`;
      cap.textContent = latestPhotoMem.caption || formatPrettyDate(latestPhotoMem.date, { month: 'short', day: 'numeric' });
      card.dataset.latestId = latestPhotoMem.id;
    } else {
      slot.innerHTML = ICONS.camera;
      cap.textContent = 'capture a little moment';
      delete card.dataset.latestId;
    }
  }

  async function toggleMood(moodId) {
    const today = formatDateISO();
    const existing = state.moods.get(today);
    const now = Date.now();
    const record = {
      date: today,
      mood: moodId,
      note: existing ? existing.note || '' : '',
      createdAt: existing ? existing.createdAt : now,
      updatedAt: now
    };
    await db.put('moods', record);
    state.moods.set(today, record);
    renderMoodSelector();
    const moodObj = getMoodById(moodId);
    showToast(`Logged today as ${moodObj.label}`);
  }

  async function saveMoodNote() {
    const today = formatDateISO();
    const existing = state.moods.get(today);
    if (!existing) return;
    existing.note = $('#moodNoteInput').value.trim();
    existing.updatedAt = Date.now();
    await db.put('moods', existing);
    state.moods.set(today, existing);
    renderMoodSelector();
    showToast('Whisper note saved');
  }

  /* ==================== GOALS VIEW ==================== */
  function computeGoalProgress(goal) {
    if (Array.isArray(goal.milestones) && goal.milestones.length > 0) {
      const done = goal.milestones.filter((m) => m.done).length;
      return Math.round((done / goal.milestones.length) * 100);
    }
    return Math.min(100, Math.max(0, Number(goal.manualProgress) || 0));
  }

  function formatDeadlineLabel(deadline, pct) {
    if (pct >= 100) return 'Reached ✨';
    if (!deadline) return 'Open horizon';
    const today = parseISODate(formatDateISO());
    const target = parseISODate(deadline);
    const diffDays = Math.round((target - today) / 86400000);
    if (diffDays === 0) return 'Due today';
    if (diffDays > 0) return `${diffDays}d left · ${formatPrettyDate(deadline, { month: 'short', day: 'numeric' })}`;
    return `${formatPrettyDate(deadline, { month: 'short', day: 'numeric' })} · gentle nudge`;
  }

  function renderGoals() {
    const total = state.goals.length;
    const completed = state.goals.filter((g) => computeGoalProgress(g) >= 100).length;
    const active = total - completed;
    const avg = total ? Math.round(state.goals.reduce((sum, g) => sum + computeGoalProgress(g), 0) / total) : 0;

    $('#goalsTotalCount').textContent = active;
    $('#goalsCompletedCount').textContent = completed;
    $('#goalsAvgProgress').textContent = `${avg}%`;
    $('#goalsOverallBar').style.width = `${avg}%`;

    $$('#goalsFilterBar .chip-btn').forEach((btn) => {
      const isAct = btn.dataset.goalFilter === state.goalFilter;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-selected', String(isAct));
    });

    const filtered = state.goals.filter((g) => {
      const pct = computeGoalProgress(g);
      if (state.goalFilter === 'active') return pct < 100;
      if (state.goalFilter === 'completed') return pct >= 100;
      return true;
    });

    const container = $('#goalsList');
    if (!filtered.length) {
      container.innerHTML = `
        <div class="glass-card empty-state">
          <div class="empty-icon">${ICONS.target}</div>
          <h3 class="empty-title">${total === 0 ? 'Chart your first constellation' : 'Nothing in this filter'}</h3>
          <p class="empty-copy">${total === 0 ? 'Add a meaningful 2027 intention with small milestones you can check off gently.' : 'Try switching filters or create a new goal.'}</p>
          <button type="button" class="btn-soft compact" id="emptyNewGoalBtn">+ Create Goal</button>
        </div>
      `;
      $('#emptyNewGoalBtn')?.addEventListener('click', () => openGoalModal());
      return;
    }

    container.innerHTML = filtered.map((g) => {
      const pct = computeGoalProgress(g);
      const color = escapeHTML(g.color || '#f4c98c');
      const milestonesHtml = (g.milestones && g.milestones.length)
        ? `
          <div class="milestones-inline">
            ${g.milestones.map((ms) => `
              <label class="milestone-item ${ms.done ? 'done' : ''}">
                <input type="checkbox" data-goal-id="${escapeHTML(g.id)}" data-ms-id="${escapeHTML(ms.id)}" ${ms.done ? 'checked' : ''} />
                <span>${escapeHTML(ms.text)}</span>
              </label>
            `).join('')}
          </div>
        `
        : '';

      return `
        <article class="glass-card goal-card ${pct >= 100 ? 'completed' : ''}" style="--goal-color: ${color}">
          <div class="goal-top-row">
            <div style="min-width:0;flex:1;">
              <div class="goal-meta-badges">
                <span class="goal-cat-pill">${escapeHTML(g.category || 'Personal')}</span>
                <span class="goal-deadline-pill">${escapeHTML(formatDeadlineLabel(g.deadline, pct))}</span>
              </div>
              <h3 class="card-heading">${escapeHTML(g.title)}</h3>
              ${g.description ? `<p class="card-copy">${escapeHTML(g.description)}</p>` : ''}
            </div>
            <div class="goal-actions">
              <button type="button" class="btn-icon-soft" data-edit-goal="${escapeHTML(g.id)}" aria-label="Edit goal">${ICONS.edit}</button>
              <button type="button" class="btn-icon-soft danger" data-delete-goal="${escapeHTML(g.id)}" aria-label="Delete goal">${ICONS.trash}</button>
            </div>
          </div>

          <div class="goal-progress-row">
            <div class="linear-progress">
              <div class="linear-progress-fill" style="width:${pct}%"></div>
            </div>
            <span class="goal-pct-text">${pct}%</span>
          </div>

          ${milestonesHtml}
        </article>
      `;
    }).join('');
  }

  function renderGoalColorSwatches() {
    $('#goalColorSwatches').innerHTML = ACCENT_SWATCHES.map((hex) => `
      <button type="button" class="color-dot-btn ${state.goalDraftColor === hex ? 'selected' : ''}" style="background:${hex}" data-goal-color="${hex}" aria-label="Choose color ${hex}"></button>
    `).join('');
  }

  function renderDraftMilestones() {
    const list = $('#goalMilestoneList');
    if (!state.goalDraftMilestones.length) {
      list.innerHTML = '';
      $('#goalManualProgressField').classList.remove('hidden');
      return;
    }
    $('#goalManualProgressField').classList.add('hidden');
    list.innerHTML = state.goalDraftMilestones.map((ms, idx) => `
      <div class="milestone-draft-row">
        <span>${ms.done ? '✓ ' : ''}${escapeHTML(ms.text)}</span>
        <button type="button" class="btn-icon-soft danger" style="width:28px;height:28px" data-remove-ms="${idx}" aria-label="Remove milestone">×</button>
      </div>
    `).join('');
  }

  function openGoalModal(goal = null) {
    $('#goalModalTitle').textContent = goal ? 'Edit Goal' : 'New Goal';
    $('#goalEditId').value = goal ? goal.id : '';
    $('#goalTitleInput').value = goal ? goal.title : '';
    $('#goalDescInput').value = goal ? (goal.description || '') : '';
    $('#goalCategoryInput').value = goal ? (goal.category || 'Personal') : 'Personal';
    $('#goalDeadlineInput').value = goal ? (goal.deadline || '') : '2027-12-31';
    $('#goalManualProgressInput').value = goal ? (goal.manualProgress || 0) : 0;
    $('#goalManualProgressVal').textContent = `${$('#goalManualProgressInput').value}%`;
    $('#newMilestoneInput').value = '';

    state.goalDraftColor = goal ? (goal.color || ACCENT_SWATCHES[0]) : ACCENT_SWATCHES[Math.floor(Math.random() * ACCENT_SWATCHES.length)];
    state.goalDraftMilestones = goal && Array.isArray(goal.milestones)
      ? goal.milestones.map((m) => ({ ...m }))
      : [];

    renderGoalColorSwatches();
    renderDraftMilestones();
    openModal('goalModal');
  }

  async function saveGoalForm(e) {
    e.preventDefault();
    const title = $('#goalTitleInput').value.trim();
    if (!title) return;

    const editId = $('#goalEditId').value;
    const existing = editId ? state.goals.find((g) => g.id === editId) : null;
    const now = Date.now();

    const goal = {
      id: existing ? existing.id : uid('goal'),
      title,
      description: $('#goalDescInput').value.trim(),
      category: $('#goalCategoryInput').value,
      deadline: $('#goalDeadlineInput').value,
      color: state.goalDraftColor,
      milestones: state.goalDraftMilestones,
      manualProgress: Number($('#goalManualProgressInput').value) || 0,
      createdAt: existing ? existing.createdAt : now,
      updatedAt: now
    };

    await db.put('goals', goal);
    if (existing) {
      const idx = state.goals.findIndex((g) => g.id === existing.id);
      if (idx >= 0) state.goals[idx] = goal;
      showToast('Goal updated');
    } else {
      state.goals.unshift(goal);
      showToast('New goal placed in your sky');
    }

    closeAllModals();
    renderGoals();
    if (computeGoalProgress(goal) === 100 && (!existing || computeGoalProgress(existing) < 100)) {
      showToast('✨ Constellation complete! Well done.', 3200);
    }
  }

  /* ==================== HABITS VIEW ==================== */
  function renderHabits() {
    const todayIso = formatDateISO();
    const selectedIso = state.habitSelectedDate;
    const isToday = selectedIso === todayIso;

    $('#habitSelectedDateLabel').textContent = isToday
      ? 'Today'
      : formatPrettyDate(selectedIso, { weekday: 'short', month: 'short', day: 'numeric' });
    $('#habitJumpTodayBtn').classList.toggle('hidden', isToday);

    // Build rolling 7 days ending today
    const weekDates = [];
    for (let i = 6; i >= 0; i--) {
      weekDates.push(addDays(new Date(), -i));
    }

    $('#habitWeekStrip').innerHTML = weekDates.map((d) => {
      const iso = formatDateISO(d);
      const hasAny = state.habits.some((h) => state.habitLogs.has(`${h.id}_${iso}`));
      return `
        <button type="button" class="day-bubble ${iso === selectedIso ? 'selected' : ''} ${iso === todayIso ? 'today' : ''} ${hasAny ? 'has-logs' : ''}" data-habit-date="${iso}">
          <span class="dow">${d.toLocaleDateString(undefined, { weekday: 'short' }).slice(0, 2)}</span>
          <span class="dom">${d.getDate()}</span>
          <span class="day-dot"></span>
        </button>
      `;
    }).join('');

    const doneSelected = state.habits.filter((h) => state.habitLogs.has(`${h.id}_${selectedIso}`)).length;
    const gentleMsgs = [
      'Every check-in is a kindness, never a test. Rest days belong here too.',
      'Showing up softly still counts as showing up.',
      'No unbroken chains needed — just begin wherever you are.',
      'Lovely quiet rhythm today. Be proud of every tiny step.'
    ];
    $('#habitGentleBanner').textContent = doneSelected > 0
      ? (doneSelected === state.habits.length && state.habits.length > 0
        ? 'You tended every little ritual today. Rest softly. ✨'
        : gentleMsgs[3])
      : gentleMsgs[0];

    const listEl = $('#habitsList');
    if (!state.habits.length) {
      listEl.innerHTML = `
        <div class="glass-card empty-state">
          <div class="empty-icon">${ICONS.spark}</div>
          <h3 class="empty-title">No daily habits yet</h3>
          <p class="empty-copy">Add a gentle ritual you’d love to return to — zero streaks, zero pressure.</p>
          <button type="button" class="btn-soft compact" id="emptyNewHabitBtn">+ Add Habit</button>
        </div>
      `;
      $('#emptyNewHabitBtn')?.addEventListener('click', () => openHabitModal());
      return;
    }

    listEl.innerHTML = state.habits.map((h) => {
      const checked = state.habitLogs.has(`${h.id}_${selectedIso}`);
      const color = escapeHTML(h.color || '#9ed6cb');
      const weekCount = weekDates.filter((d) => state.habitLogs.has(`${h.id}_${formatDateISO(d)}`)).length;

      const dotsHtml = weekDates.map((d) => {
        const iso = formatDateISO(d);
        const filled = state.habitLogs.has(`${h.id}_${iso}`);
        return `<span class="rhythm-dot ${filled ? 'filled' : ''} ${iso === selectedIso ? 'active-day' : ''}" title="${formatPrettyDate(iso, { weekday: 'short', month: 'short', day: 'numeric' })}"></span>`;
      }).join('');

      const countPhrase = weekCount === 0
        ? 'Here whenever you’re ready'
        : `${weekCount} gentle ${weekCount === 1 ? 'check-in' : 'check-ins'} this week`;

      return `
        <article class="glass-card habit-card" style="--habit-color:${color}">
          <div class="habit-card-top">
            <button type="button" class="habit-check-btn ${checked ? 'checked' : ''}" data-toggle-habit="${escapeHTML(h.id)}" data-toggle-date="${selectedIso}" aria-label="${checked ? 'Uncheck' : 'Check in'} ${escapeHTML(h.title)}" aria-pressed="${checked}">
              ${ICONS.check}
            </button>
            <div class="habit-card-info">
              <div class="habit-card-title">${ICONS[h.icon] || ICONS.spark}<span>${escapeHTML(h.title)}</span></div>
              ${h.note ? `<p class="habit-card-note">${escapeHTML(h.note)}</p>` : ''}
            </div>
            <div class="goal-actions">
              <button type="button" class="btn-icon-soft" data-edit-habit="${escapeHTML(h.id)}" aria-label="Edit habit">${ICONS.edit}</button>
              <button type="button" class="btn-icon-soft danger" data-delete-habit="${escapeHTML(h.id)}" aria-label="Delete habit">${ICONS.trash}</button>
            </div>
          </div>
          <div class="habit-card-footer">
            <div class="rhythm-dots" aria-label="Past 7 days">${dotsHtml}</div>
            <span class="habit-gentle-count">${countPhrase}</span>
          </div>
        </article>
      `;
    }).join('');
  }

  async function toggleHabitLog(habitId, dateIso) {
    const key = `${habitId}_${dateIso}`;
    if (state.habitLogs.has(key)) {
      await db.delete('habitLogs', key);
      state.habitLogs.delete(key);
    } else {
      const log = { key, habitId, date: dateIso, completedAt: Date.now() };
      await db.put('habitLogs', log);
      state.habitLogs.set(key, log);
    }
    if (state.activeTab === 'home') renderHomeHabits();
    if (state.activeTab === 'habits') renderHabits();
  }

  function renderHabitPickers() {
    $('#habitIconPicker').innerHTML = HABIT_ICON_KEYS.map((key) => `
      <button type="button" class="icon-pick-btn ${state.habitDraftIcon === key ? 'selected' : ''}" data-habit-icon="${key}" aria-label="Icon ${key}">
        ${ICONS[key]}
      </button>
    `).join('');

    $('#habitColorSwatches').innerHTML = ACCENT_SWATCHES.map((hex) => `
      <button type="button" class="color-dot-btn ${state.habitDraftColor === hex ? 'selected' : ''}" style="background:${hex}" data-habit-color="${hex}" aria-label="Color ${hex}"></button>
    `).join('');
  }

  function openHabitModal(habit = null) {
    $('#habitModalTitle').textContent = habit ? 'Edit Habit' : 'New Gentle Habit';
    $('#habitEditId').value = habit ? habit.id : '';
    $('#habitTitleInput').value = habit ? habit.title : '';
    $('#habitNoteInput').value = habit ? (habit.note || '') : '';
    state.habitDraftIcon = habit ? (habit.icon || 'spark') : 'spark';
    state.habitDraftColor = habit ? (habit.color || ACCENT_SWATCHES[3]) : ACCENT_SWATCHES[3];
    renderHabitPickers();
    openModal('habitModal');
  }

  async function saveHabitForm(e) {
    e.preventDefault();
    const title = $('#habitTitleInput').value.trim();
    if (!title) return;
    const editId = $('#habitEditId').value;
    const existing = editId ? state.habits.find((h) => h.id === editId) : null;
    const habit = {
      id: existing ? existing.id : uid('hab'),
      title,
      note: $('#habitNoteInput').value.trim(),
      icon: state.habitDraftIcon,
      color: state.habitDraftColor,
      createdAt: existing ? existing.createdAt : Date.now()
    };
    await db.put('habits', habit);
    if (existing) {
      const idx = state.habits.findIndex((h) => h.id === existing.id);
      if (idx >= 0) state.habits[idx] = habit;
      showToast('Habit updated');
    } else {
      state.habits.push(habit);
      showToast('Gentle habit added');
    }
    closeAllModals();
    renderHabits();
    renderHomeHabits();
  }

  /* ==================== MEMORIES VIEW ==================== */
  function populateFilterSelects() {
    const moodSel = $('#memoryMoodFilter');
    if (moodSel.options.length <= 1) {
      MOODS.forEach((m) => {
        const opt = document.createElement('option');
        opt.value = m.id;
        opt.textContent = m.label;
        moodSel.appendChild(opt);
      });
    }
    const catSel = $('#memoryCategoryFilter');
    if (catSel.options.length <= 1) {
      MEMORY_CATEGORIES.forEach((c) => {
        const opt = document.createElement('option');
        opt.value = c;
        opt.textContent = c;
        catSel.appendChild(opt);
      });
    }
  }

  function matchesMemoryFilter(mem) {
    if (state.memoryTypeFilter === 'photo' && !mem.photoData) return false;
    if (state.memoryTypeFilter === 'journal' && !mem.text) return false;
    if (state.memoryTypeFilter === 'voice' && !mem.audioData) return false;
    if (state.memoryMoodFilter !== 'all' && mem.mood !== state.memoryMoodFilter) return false;
    if (state.memoryCategoryFilter !== 'all' && mem.category !== state.memoryCategoryFilter) return false;
    if (state.memorySearch) {
      const q = state.memorySearch.toLowerCase();
      const hay = `${mem.title || ''} ${mem.caption || ''} ${mem.text || ''} ${mem.category || ''} ${mem.mood || ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }

  function renderMemories() {
    populateFilterSelects();

    $$('.segment-btn').forEach((btn) => {
      const active = btn.dataset.memoryView === state.memoryViewMode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    $$('#memoryTypeFilters .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.memType === state.memoryTypeFilter);
    });

    $('#memoriesGalleryView').classList.toggle('hidden', state.memoryViewMode !== 'gallery');
    $('#memoriesTimelineView').classList.toggle('hidden', state.memoryViewMode !== 'timeline');

    if (state.memoryViewMode === 'gallery') renderMemoriesGallery();
    else renderMemoriesTimeline();
  }

  function renderMemoriesGallery() {
    const filtered = state.memories.filter(matchesMemoryFilter);
    const grid = $('#memoriesGrid');

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="glass-card empty-state">
          <div class="empty-icon">${ICONS.camera}</div>
          <h3 class="empty-title">${state.memories.length === 0 ? 'Your sky awaits its first memory' : 'No matching memories'}</h3>
          <p class="empty-copy">${state.memories.length === 0 ? 'Add a Polaroid photo, journal note, or gentle voice echo to begin your keepsake archive.' : 'Try adjusting your search or clearing the active filters.'}</p>
          <button type="button" class="btn-soft compact" id="emptyNewMemoryBtn">${state.memories.length === 0 ? '+ Keep a Memory' : 'Clear Filters'}</button>
        </div>
      `;
      $('#emptyNewMemoryBtn')?.addEventListener('click', () => {
        if (state.memories.length === 0) openMemoryModal();
        else clearMemoryFilters();
      });
      return;
    }

    grid.innerHTML = filtered.map((mem) => {
      const mood = getMoodById(mem.mood);
      const dateStr = formatPrettyDate(mem.date, { month: 'short', day: 'numeric' });
      const tilt = typeof mem.tilt === 'number' ? mem.tilt : deterministicTilt(mem.id);

      if (mem.photoData) {
        return `
          <button type="button" class="polaroid-card" style="--tilt:${tilt}deg;--tape-rot:${(tilt * -0.9).toFixed(1)}deg" data-open-memory="${escapeHTML(mem.id)}">
            <span class="polaroid-tape" aria-hidden="true"></span>
            <div class="polaroid-media">
              <img src="${mem.photoData}" alt="${escapeHTML(mem.caption || mem.title || 'Polaroid memory')}" loading="lazy" />
              ${mem.audioData ? `<span class="polaroid-voice-pill">${ICONS.mic}${formatDuration(mem.audioDuration)}</span>` : ''}
            </div>
            <span class="polaroid-caption-text">${escapeHTML(mem.caption || mem.title || 'a fleeting moment')}</span>
            <span class="polaroid-foot">
              <span>${escapeHTML(dateStr)}</span>
              <span style="display:inline-flex;align-items:center;gap:4px;"><i style="width:6px;height:6px;border-radius:50%;background:${mood.color};display:inline-block;"></i>${escapeHTML(mem.category || 'Moment')}</span>
            </span>
          </button>
        `;
      }

      return `
        <button type="button" class="glass-card memory-note-card" data-open-memory="${escapeHTML(mem.id)}">
          <div class="memory-badges">
            <span class="mem-badge"><i style="width:7px;height:7px;border-radius:50%;background:${mood.color};display:inline-block;"></i>${mood.label}</span>
            <span class="mem-badge">${escapeHTML(mem.category || 'Moment')}</span>
            <span class="mem-badge" style="margin-left:auto">${escapeHTML(dateStr)}</span>
          </div>
          ${mem.title ? `<h3 class="card-heading">${escapeHTML(mem.title)}</h3>` : (mem.caption ? `<p class="polaroid-caption" style="text-align:left;color:var(--text-primary);font-size:1.25rem;margin:0">${escapeHTML(mem.caption)}</p>` : '')}
          ${mem.text ? `<p class="memory-note-excerpt">${escapeHTML(mem.text)}</p>` : ''}
          ${mem.audioData ? `<span class="memory-voice-strip">${ICONS.mic} Voice echo · ${formatDuration(mem.audioDuration)}</span>` : ''}
        </button>
      `;
    }).join('');
  }

  function renderMemoriesTimeline() {
    const viewDate = state.calendarMonth;
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const todayIso = formatDateISO();

    $('#calendarMonthLabel').textContent = viewDate.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });

    const firstDay = new Date(year, month, 1);
    const startOffset = firstDay.getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const prevMonthDays = new Date(year, month, 0).getDate();

    const filteredAll = state.memories.filter(matchesMemoryFilter);
    const byDate = new Map();
    for (const mem of filteredAll) {
      if (!byDate.has(mem.date)) byDate.set(mem.date, []);
      byDate.get(mem.date).push(mem);
    }

    const cells = [];
    // Leading prev month days
    for (let i = startOffset - 1; i >= 0; i--) {
      const d = new Date(year, month - 1, prevMonthDays - i);
      cells.push({ date: d, other: true });
    }
    // Current month days
    for (let day = 1; day <= daysInMonth; day++) {
      cells.push({ date: new Date(year, month, day), other: false });
    }
    // Trailing next month days to fill grid row cleanly
    while (cells.length % 7 !== 0) {
      const nextDay = cells.length - startOffset - daysInMonth + 1;
      cells.push({ date: new Date(year, month + 1, nextDay), other: true });
    }

    $('#calendarDaysGrid').innerHTML = cells.map(({ date, other }) => {
      const iso = formatDateISO(date);
      const dayMems = byDate.get(iso) || [];
      const hasPhoto = dayMems.some((m) => !!m.photoData);
      const hasJournal = dayMems.some((m) => !m.photoData && !!m.text);
      const hasVoice = dayMems.some((m) => !!m.audioData);
      const hasMood = state.moods.has(iso);

      return `
        <button type="button" class="cal-day ${other ? 'other-month' : ''} ${iso === todayIso ? 'today' : ''} ${iso === state.timelineSelectedDate ? 'selected' : ''}" data-cal-date="${iso}">
          <span>${date.getDate()}</span>
          <span class="cal-dots">
            ${hasPhoto ? '<i class="cal-dot dot-photo"></i>' : ''}
            ${hasJournal ? '<i class="cal-dot dot-journal"></i>' : ''}
            ${hasVoice ? '<i class="cal-dot dot-voice"></i>' : ''}
            ${hasMood ? '<i class="cal-dot dot-mood"></i>' : ''}
          </span>
        </button>
      `;
    }).join('');

    // Render selected day list
    const selIso = state.timelineSelectedDate;
    $('#timelineSelectedDateTitle').textContent = formatPrettyDate(selIso, { weekday: 'long', month: 'short', day: 'numeric' });
    const dayMemories = byDate.get(selIso) || [];
    const dayMood = state.moods.get(selIso);
    const listEl = $('#timelineDayMemories');

    let html = '';
    if (dayMood) {
      const mObj = getMoodById(dayMood.mood);
      html += `
        <div class="glass-card timeline-item-card" style="cursor:default">
          <div class="timeline-thumb" style="background:color-mix(in srgb, ${mObj.color} 22%, transparent);color:${mObj.color}">${ICONS[mObj.icon]}</div>
          <div class="timeline-item-body">
            <span class="card-kicker">Sky Mood</span>
            <div style="font-weight:600;font-size:0.94rem;">Felt ${mObj.label}</div>
            ${dayMood.note ? `<p class="card-sub">"${escapeHTML(dayMood.note)}"</p>` : ''}
          </div>
        </div>
      `;
    }

    html += dayMemories.map((mem) => {
      const thumb = mem.photoData
        ? `<img src="${mem.photoData}" alt="Memory thumbnail" />`
        : (mem.audioData ? ICONS.mic : ICONS.feather);
      return `
        <button type="button" class="glass-card timeline-item-card" data-open-memory="${escapeHTML(mem.id)}" style="text-align:left">
          <div class="timeline-thumb">${thumb}</div>
          <div class="timeline-item-body">
            <span class="card-kicker">${escapeHTML(mem.category || 'Moment')}${mem.audioData ? ' · Voice' : ''}</span>
            <div style="font-weight:600;font-size:0.94rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHTML(mem.title || mem.caption || 'Saved Memory')}</div>
            ${mem.text ? `<p class="card-sub" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHTML(mem.text)}</p>` : ''}
          </div>
        </button>
      `;
    }).join('');

    if (!html) {
      html = `
        <div class="glass-card empty-state">
          <p class="empty-copy">No memories or mood check-ins on this date yet.</p>
        </div>
      `;
    }

    listEl.innerHTML = html;
  }

  function clearMemoryFilters() {
    state.memoryTypeFilter = 'all';
    state.memoryMoodFilter = 'all';
    state.memoryCategoryFilter = 'all';
    state.memorySearch = '';
    $('#memorySearchInput').value = '';
    $('#memoryMoodFilter').value = 'all';
    $('#memoryCategoryFilter').value = 'all';
    renderMemories();
  }

  /* ==================== MEMORY COMPOSER & VOICE RECORDER ==================== */
  function renderComposerPickers() {
    $('#memoryCategoryPicker').innerHTML = MEMORY_CATEGORIES.map((c) => `
      <button type="button" class="chip-btn ${state.memoryDraftCategory === c ? 'active' : ''}" data-mem-cat="${c}">${c}</button>
    `).join('');

    $('#memoryMoodPicker').innerHTML = MOODS.map((m) => `
      <button type="button" class="mood-mini-btn ${state.memoryDraftMood === m.id ? 'selected' : ''}" data-mem-mood="${m.id}" style="--mood-color:${m.color}">
        ${ICONS[m.icon]}<span>${m.label}</span>
      </button>
    `).join('');
  }

  function updateComposerMediaUI() {
    const img = $('#composerPhotoPreview');
    const placeholder = $('#composerPhotoPlaceholder');
    const rmBtn = $('#removeMemoryPhotoBtn');

    if (state.memoryDraftPhoto) {
      img.src = state.memoryDraftPhoto;
      img.classList.remove('hidden');
      placeholder.classList.add('hidden');
      rmBtn.classList.remove('hidden');
    } else {
      img.src = '';
      img.classList.add('hidden');
      placeholder.classList.remove('hidden');
      rmBtn.classList.add('hidden');
    }

    const previewRow = $('#voicePreviewRow');
    const audioEl = $('#voicePreviewAudio');
    if (state.memoryDraftAudio) {
      audioEl.src = state.memoryDraftAudio;
      previewRow.classList.remove('hidden');
      $('#voiceTimerLabel').textContent = formatDuration(state.memoryDraftAudioDuration);
    } else {
      audioEl.removeAttribute('src');
      previewRow.classList.add('hidden');
      if (!state.mediaRecorder) $('#voiceTimerLabel').textContent = '0:00';
    }
  }

  function openMemoryModal(memory = null, prefill = {}) {
    $('#memoryModalTitle').textContent = memory ? 'Edit Memory' : 'New Memory';
    $('#memoryEditId').value = memory ? memory.id : '';
    $('#memoryTitleInput').value = memory ? (memory.title || '') : '';
    $('#memoryCaptionInput').value = memory ? (memory.caption || '') : '';
    $('#memoryTextInput').value = memory ? (memory.text || '') : '';
    $('#memoryDateInput').value = memory ? memory.date : (prefill.date || formatDateISO());

    state.memoryDraftPhoto = memory ? (memory.photoData || null) : (prefill.photoData || null);
    state.memoryDraftAudio = memory ? (memory.audioData || null) : null;
    state.memoryDraftAudioDuration = memory ? (memory.audioDuration || 0) : 0;
    state.memoryDraftCategory = memory ? (memory.category || 'Moment') : (prefill.category || 'Moment');
    state.memoryDraftMood = memory ? (memory.mood || 'peaceful') : (state.moods.get(formatDateISO())?.mood || 'peaceful');

    updateComposerMediaUI();
    renderComposerPickers();
    openModal('memoryModal');

    if (prefill.photoData) {
      setTimeout(() => $('#memoryCaptionInput').focus(), 220);
    }
  }

  async function handleVoiceRecordToggle() {
    if (state.mediaRecorder && state.mediaRecorder.state === 'recording') {
      stopVoiceRecording(false);
      return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
      showToast('Voice recording unavailable here — try Upload audio.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
        ? 'audio/webm;codecs=opus'
        : (MediaRecorder.isTypeSupported('audio/mp4') ? 'audio/mp4' : '');

      const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
      state.audioChunks = [];
      state.mediaRecorder = recorder;
      state.recStartMs = Date.now();

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) state.audioChunks.push(ev.data);
      };

      recorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        clearInterval(state.recTimerInterval);
        state.recTimerInterval = null;

        const btn = $('#voiceRecordBtn');
        btn.classList.remove('recording');
        $('#voiceRecordLabel').textContent = 'Record voice';

        if (!state.audioChunks.length) {
          state.mediaRecorder = null;
          return;
        }

        const duration = Math.max(1, (Date.now() - state.recStartMs) / 1000);
        const blob = new Blob(state.audioChunks, { type: recorder.mimeType || 'audio/webm' });
        const reader = new FileReader();
        reader.onload = () => {
          state.memoryDraftAudio = reader.result;
          state.memoryDraftAudioDuration = duration;
          updateComposerMediaUI();
          showToast('Voice note ready');
        };
        reader.readAsDataURL(blob);
        state.mediaRecorder = null;
      };

      recorder.start();
      $('#voiceRecordBtn').classList.add('recording');
      $('#voiceRecordLabel').textContent = 'Stop recording';
      $('#voiceTimerLabel').textContent = '0:00';

      state.recTimerInterval = setInterval(() => {
        const secs = (Date.now() - state.recStartMs) / 1000;
        $('#voiceTimerLabel').textContent = formatDuration(secs);
        if (secs >= 180) {
          stopVoiceRecording(false);
          showToast('3-minute gentle cap reached');
        }
      }, 250);
    } catch {
      showToast('Microphone permission declined — you can upload audio instead.');
    }
  }

  function stopVoiceRecording(discard = false) {
    if (state.recTimerInterval) {
      clearInterval(state.recTimerInterval);
      state.recTimerInterval = null;
    }
    if (state.mediaRecorder && state.mediaRecorder.state === 'recording') {
      if (discard) state.audioChunks = [];
      state.mediaRecorder.stop();
    }
    const btn = $('#voiceRecordBtn');
    if (btn) btn.classList.remove('recording');
    const lbl = $('#voiceRecordLabel');
    if (lbl) lbl.textContent = 'Record voice';
  }

  async function saveMemoryForm(e) {
    e.preventDefault();
    const title = $('#memoryTitleInput').value.trim();
    const caption = $('#memoryCaptionInput').value.trim();
    const text = $('#memoryTextInput').value.trim();
    const date = $('#memoryDateInput').value || formatDateISO();

    if (!state.memoryDraftPhoto && !state.memoryDraftAudio && !text && !title && !caption) {
      showToast('Add a photo, caption, note, or voice echo first.');
      return;
    }

    const editId = $('#memoryEditId').value;
    const existing = editId ? state.memories.find((m) => m.id === editId) : null;
    const id = existing ? existing.id : uid('mem');
    const type = state.memoryDraftPhoto ? 'photo' : (state.memoryDraftAudio ? 'voice' : 'journal');

    const mem = {
      id,
      type,
      date,
      title,
      caption,
      text,
      category: state.memoryDraftCategory,
      mood: state.memoryDraftMood,
      photoData: state.memoryDraftPhoto,
      audioData: state.memoryDraftAudio,
      audioDuration: state.memoryDraftAudioDuration,
      tilt: existing && typeof existing.tilt === 'number' ? existing.tilt : deterministicTilt(id),
      createdAt: existing ? existing.createdAt : Date.now()
    };

    await db.put('memories', mem);
    if (existing) {
      const idx = state.memories.findIndex((m) => m.id === existing.id);
      if (idx >= 0) state.memories[idx] = mem;
      showToast('Memory updated');
    } else {
      state.memories.push(mem);
      showToast('Memory tucked safely away');
    }

    state.memories.sort((a, b) => {
      const cmp = (b.date || '').localeCompare(a.date || '');
      return cmp !== 0 ? cmp : (b.createdAt || 0) - (a.createdAt || 0);
    });

    closeAllModals();
    renderHomePolaroid();
    if (state.activeTab === 'memories') renderMemories();
    else if (state.activeTab === 'insights') renderInsights();
  }

  /* ==================== MEMORY DETAIL LIGHTBOX ==================== */
  function stopDetailAudio() {
    if (state.activeAudioEl) {
      state.activeAudioEl.pause();
      state.activeAudioEl = null;
    }
  }

  function openMemoryDetail(id) {
    const mem = state.memories.find((m) => m.id === id);
    if (!mem) return;
    state.activeDetailMemoryId = mem.id;
    const mood = getMoodById(mem.mood);

    $('#detailDateMeta').textContent = formatPrettyDate(mem.date, { weekday: 'short', month: 'long', day: 'numeric', year: 'numeric' });

    const parts = [];
    if (mem.photoData) {
      parts.push(`
        <div class="detail-polaroid">
          <img src="${mem.photoData}" alt="${escapeHTML(mem.caption || mem.title || 'Polaroid')}" />
          ${mem.caption ? `<div class="detail-polaroid-caption">${escapeHTML(mem.caption)}</div>` : ''}
        </div>
      `);
    }

    parts.push(`
      <div class="memory-badges">
        <span class="mem-badge"><i style="width:7px;height:7px;border-radius:50%;background:${mood.color};display:inline-block;"></i>${mood.label}</span>
        <span class="mem-badge">${escapeHTML(mem.category || 'Moment')}</span>
      </div>
    `);

    if (mem.title) {
      parts.push(`<h2 class="modal-title" style="font-size:1.62rem;">${escapeHTML(mem.title)}</h2>`);
    } else if (!mem.photoData && mem.caption) {
      parts.push(`<p class="detail-polaroid-caption" style="text-align:left;color:var(--text-primary);margin:0;">${escapeHTML(mem.caption)}</p>`);
    }

    if (mem.audioData) {
      parts.push(`
        <div class="custom-audio-player">
          <button type="button" class="audio-play-btn" id="detailAudioPlayBtn" aria-label="Play voice note">${ICONS.play}</button>
          <div class="audio-track-wrap">
            <div class="audio-progress" id="detailAudioTrack" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
              <div class="audio-progress-fill" id="detailAudioFill"></div>
            </div>
            <div class="audio-time-row">
              <span id="detailAudioCur">0:00</span>
              <span id="detailAudioDur">${formatDuration(mem.audioDuration)}</span>
            </div>
          </div>
        </div>
      `);
    }

    if (mem.text) {
      parts.push(`<p class="detail-journal-text">${escapeHTML(mem.text)}</p>`);
    }

    $('#memoryDetailContent').innerHTML = parts.join('');
    openModal('memoryDetailModal');

    if (mem.audioData) {
      const audio = new Audio(mem.audioData);
      state.activeAudioEl = audio;
      const playBtn = $('#detailAudioPlayBtn');
      const fill = $('#detailAudioFill');
      const curEl = $('#detailAudioCur');
      const durEl = $('#detailAudioDur');
      const track = $('#detailAudioTrack');

      audio.addEventListener('loadedmetadata', () => {
        if (isFinite(audio.duration) && audio.duration > 0) {
          durEl.textContent = formatDuration(audio.duration);
        }
      });
      audio.addEventListener('timeupdate', () => {
        const dur = isFinite(audio.duration) && audio.duration > 0 ? audio.duration : (mem.audioDuration || 1);
        const pct = Math.min(100, (audio.currentTime / dur) * 100);
        fill.style.width = `${pct}%`;
        curEl.textContent = formatDuration(audio.currentTime);
        track.setAttribute('aria-valuenow', Math.round(pct));
      });
      audio.addEventListener('ended', () => {
        playBtn.innerHTML = ICONS.play;
        fill.style.width = '0%';
        curEl.textContent = '0:00';
      });
      playBtn.addEventListener('click', () => {
        if (audio.paused) {
          audio.play().catch(() => showToast('Could not play audio clip'));
          playBtn.innerHTML = ICONS.pause;
        } else {
          audio.pause();
          playBtn.innerHTML = ICONS.play;
        }
      });
      track.addEventListener('click', (ev) => {
        const rect = track.getBoundingClientRect();
        const ratio = Math.min(1, Math.max(0, (ev.clientX - rect.left) / rect.width));
        const dur = isFinite(audio.duration) && audio.duration > 0 ? audio.duration : (mem.audioDuration || 0);
        if (dur > 0) audio.currentTime = ratio * dur;
      });
    }
  }

  /* ==================== INSIGHTS VIEW ==================== */
  async function renderInsights() {
    const photos = state.memories.filter((m) => !!m.photoData).length;
    const voices = state.memories.filter((m) => !!m.audioData).length;
    const journals = state.memories.filter((m) => !!m.text).length;
    const totalCheckins = state.habitLogs.size;

    const cutoff30 = formatDateISO(addDays(new Date(), -29));
    let checkins30 = 0;
    state.habitLogs.forEach((l) => { if (l.date >= cutoff30) checkins30++; });

    const goalsDone = state.goals.filter((g) => computeGoalProgress(g) >= 100).length;
    const avgGoal = state.goals.length
      ? Math.round(state.goals.reduce((s, g) => s + computeGoalProgress(g), 0) / state.goals.length)
      : 0;

    const activeDays = new Set([
      ...state.moods.keys(),
      ...state.memories.map((m) => m.date)
    ]).size;

    $('#insightsStatsGrid').innerHTML = `
      <div class="glass-card stat-card">
        <span class="stat-card-value">${state.memories.length}</span>
        <span class="stat-card-label">Memories Kept</span>
        <span class="stat-card-sub">${photos} photo · ${voices} voice · ${journals} notes</span>
      </div>
      <div class="glass-card stat-card">
        <span class="stat-card-value">${totalCheckins}</span>
        <span class="stat-card-label">Gentle Check-ins</span>
        <span class="stat-card-sub">${checkins30} in the last 30 days</span>
      </div>
      <div class="glass-card stat-card">
        <span class="stat-card-value">${goalsDone}/${state.goals.length}</span>
        <span class="stat-card-label">Goals Reached</span>
        <span class="stat-card-sub">${avgGoal}% average progress</span>
      </div>
      <div class="glass-card stat-card">
        <span class="stat-card-value">${activeDays}</span>
        <span class="stat-card-label">Days Reflected</span>
        <span class="stat-card-sub">${state.moods.size} mood check-ins</span>
      </div>
    `;

    renderMoodBreakdown();
    renderWeeklyRhythmChart();
    renderBadges();
    await renderStorageMeta();
  }

  function renderMoodBreakdown() {
    $$('.mini-toggle-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.moodRange === state.moodRange);
    });

    const cutoff = state.moodRange === '30' ? formatDateISO(addDays(new Date(), -29)) : '';
    const counts = new Map();
    MOODS.forEach((m) => counts.set(m.id, 0));

    state.moods.forEach((entry) => {
      if (cutoff && entry.date < cutoff) return;
      counts.set(entry.mood, (counts.get(entry.mood) || 0) + 1);
    });
    state.memories.forEach((mem) => {
      if (!mem.mood) return;
      if (cutoff && mem.date < cutoff) return;
      counts.set(mem.mood, (counts.get(mem.mood) || 0) + 1);
    });

    const total = Array.from(counts.values()).reduce((a, b) => a + b, 0);
    const wrap = $('#moodBreakdownWrap');

    if (total === 0) {
      wrap.innerHTML = `<p class="card-copy" style="text-align:center;padding:12px 0;">Log a mood on Home or save a memory to see your emotional constellation appear here.</p>`;
      return;
    }

    const sorted = MOODS.map((m) => ({ ...m, count: counts.get(m.id) || 0 }))
      .filter((m) => m.count > 0)
      .sort((a, b) => b.count - a.count);

    const radius = 42;
    const circ = 2 * Math.PI * radius;
    let offset = 0;

    const segments = sorted.map((item) => {
      const len = (item.count / total) * circ;
      const seg = `<circle cx="56" cy="56" r="${radius}" fill="none" stroke="${item.color}" stroke-width="14" stroke-dasharray="${len.toFixed(2)} ${circ.toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" stroke-linecap="butt" />`;
      offset += len;
      return seg;
    }).join('');

    const bars = sorted.slice(0, 6).map((item) => {
      const pct = Math.round((item.count / total) * 100);
      return `
        <div class="mood-bar-item">
          <span class="mood-bar-label">${item.label}</span>
          <div class="mood-bar-track">
            <div class="mood-bar-fill" style="width:${pct}%;background:${item.color}"></div>
          </div>
          <span class="mood-bar-count">${item.count}</span>
        </div>
      `;
    }).join('');

    wrap.innerHTML = `
      <div class="mood-donut-row">
        <svg class="mood-donut-svg" viewBox="0 0 112 112" aria-hidden="true">
          <circle cx="56" cy="56" r="${radius}" fill="none" stroke="var(--ring-track)" stroke-width="14" />
          ${segments}
        </svg>
        <div class="mood-bars">${bars}</div>
      </div>
    `;
  }

  function renderWeeklyRhythmChart() {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = addDays(new Date(), -i);
      const iso = formatDateISO(d);
      let count = 0;
      state.habitLogs.forEach((l) => { if (l.date === iso) count++; });
      days.push({
        label: d.toLocaleDateString(undefined, { weekday: 'short' }).slice(0, 2),
        count
      });
    }
    const maxVal = Math.max(1, state.habits.length, ...days.map((d) => d.count));
    const totalWeek = days.reduce((s, d) => s + d.count, 0);
    $('#weeklyRhythmSubtitle').textContent = `${totalWeek} gentle ${totalWeek === 1 ? 'check-in' : 'check-ins'} across the past 7 days`;

    $('#weeklyRhythmChart').innerHTML = days.map((d) => `
      <div class="rhythm-col">
        <span class="rhythm-col-val">${d.count || ''}</span>
        <div class="rhythm-bar-track">
          <div class="rhythm-bar-fill" style="height:${Math.round((d.count / maxVal) * 100)}%"></div>
        </div>
        <span class="rhythm-col-lbl">${d.label}</span>
      </div>
    `).join('');
  }

  function renderBadges() {
    const distinctMoods = new Set([
      ...Array.from(state.moods.values()).map((m) => m.mood),
      ...state.memories.map((m) => m.mood).filter(Boolean)
    ]).size;

    const customNames = (state.settings.userName && state.settings.userName !== 'You') ||
      (state.settings.friendName && state.settings.friendName !== 'My Friend');

    const badges = [
      {
        name: 'First Whisper',
        desc: 'Save your first memory',
        icon: 'feather',
        unlocked: state.memories.length >= 1
      },
      {
        name: 'Starlight Keeper',
        desc: 'Collect 5 memories',
        icon: 'star',
        unlocked: state.memories.length >= 5
      },
      {
        name: 'Polaroid Poet',
        desc: 'Pin a photo memory',
        icon: 'camera',
        unlocked: state.memories.some((m) => !!m.photoData)
      },
      {
        name: 'Echo Collector',
        desc: 'Record a voice note',
        icon: 'mic',
        unlocked: state.memories.some((m) => !!m.audioData)
      },
      {
        name: 'Soft Rhythm',
        desc: '7 gentle habit check-ins',
        icon: 'leaf',
        unlocked: state.habitLogs.size >= 7
      },
      {
        name: 'Dream Architect',
        desc: 'Create a 2027 goal',
        icon: 'compass',
        unlocked: state.goals.length >= 1
      },
      {
        name: 'Constellation Complete',
        desc: 'Reach 100% on a goal',
        icon: 'spark',
        unlocked: state.goals.some((g) => computeGoalProgress(g) >= 100)
      },
      {
        name: 'Emotional Compass',
        desc: 'Explore 5 distinct moods',
        icon: 'heart',
        unlocked: distinctMoods >= 5
      },
      {
        name: 'Shared Horizon',
        desc: 'Personalize your names',
        icon: 'users',
        unlocked: !!customNames
      },
      {
        name: 'Safe Harbor',
        desc: 'Export a JSON backup',
        icon: 'shield',
        unlocked: !!state.settings.lastBackupAt
      }
    ];

    const unlockedCount = badges.filter((b) => b.unlocked).length;
    $('#badgesCountSubtitle').textContent = `${unlockedCount} of ${badges.length} milestones unlocked`;

    $('#badgesGrid').innerHTML = badges.map((b) => `
      <div class="badge-card ${b.unlocked ? 'unlocked' : ''}">
        <div class="badge-icon">${ICONS[b.icon]}</div>
        <div class="badge-info">
          <div class="badge-name">${b.name}</div>
          <div class="badge-desc">${b.desc}</div>
        </div>
      </div>
    `).join('');
  }

  async function renderStorageMeta() {
    let estimateText = 'Local IndexedDB';
    if (navigator.storage && navigator.storage.estimate) {
      try {
        const est = await navigator.storage.estimate();
        if (typeof est.usage === 'number') {
          estimateText = formatBytes(est.usage);
        }
      } catch {
        // Fallback below
      }
    }
    if (estimateText === 'Local IndexedDB') {
      const approxBytes = JSON.stringify(state.memories).length + JSON.stringify(state.goals).length;
      estimateText = `~${formatBytes(approxBytes)}`;
    }
    $('#storageEstimateLabel').textContent = estimateText;
    $('#lastBackupLabel').textContent = state.settings.lastBackupAt
      ? new Date(state.settings.lastBackupAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
      : 'Not yet';
  }

  /* ==================== JSON EXPORT / IMPORT / RESET ==================== */
  async function exportBackupJSON() {
    const nowIso = new Date().toISOString();
    await saveSetting('lastBackupAt', nowIso);

    const payload = {
      app: 'Little Universe',
      schemaVersion: BACKUP_VERSION,
      exportedAt: nowIso,
      data: {
        settings: Object.entries(state.settings).map(([key, value]) => ({ key, value })),
        moods: Array.from(state.moods.values()),
        goals: state.goals,
        habits: state.habits,
        habitLogs: Array.from(state.habitLogs.values()),
        memories: state.memories
      }
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `little-universe-backup-${formatDateISO()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);

    showToast('Backup JSON downloaded safely');
    renderBadges();
    renderStorageMeta();
  }

  async function handleImportFileSelected(file) {
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const data = parsed.data || parsed;
      if (!data || typeof data !== 'object') throw new Error('Invalid format');

      const normalized = {
        settings: Array.isArray(data.settings) ? data.settings : [],
        moods: Array.isArray(data.moods) ? data.moods : [],
        goals: Array.isArray(data.goals) ? data.goals : [],
        habits: Array.isArray(data.habits) ? data.habits : [],
        habitLogs: Array.isArray(data.habitLogs) ? data.habitLogs : [],
        memories: Array.isArray(data.memories) ? data.memories : []
      };

      state.pendingImportData = normalized;
      $('#importSummaryText').textContent = parsed.exportedAt
        ? `Backup from ${new Date(parsed.exportedAt).toLocaleString()} is ready.`
        : 'Backup file validated and ready to restore.';

      $('#importCountsGrid').innerHTML = `
        <div class="import-count-pill"><span>Memories</span><strong>${normalized.memories.length}</strong></div>
        <div class="import-count-pill"><span>Goals</span><strong>${normalized.goals.length}</strong></div>
        <div class="import-count-pill"><span>Habits</span><strong>${normalized.habits.length}</strong></div>
        <div class="import-count-pill"><span>Moods</span><strong>${normalized.moods.length}</strong></div>
      `;

      openModal('importModal');
    } catch {
      showToast('Could not read that JSON backup file.');
    }
  }

  async function applyImport(mode) {
    const data = state.pendingImportData;
    if (!data) return;

    if (mode === 'replace') {
      await Promise.all([
        db.clear('settings'),
        db.clear('moods'),
        db.clear('goals'),
        db.clear('habits'),
        db.clear('habitLogs'),
        db.clear('memories')
      ]);
      // Preserve initialized flag so welcome data doesn't re-seed
      await db.put('settings', { key: 'initialized', value: true });
    }

    await Promise.all([
      db.bulkPut('settings', data.settings.filter((s) => s && s.key)),
      db.bulkPut('moods', data.moods.filter((m) => m && m.date)),
      db.bulkPut('goals', data.goals.filter((g) => g && g.id)),
      db.bulkPut('habits', data.habits.filter((h) => h && h.id)),
      db.bulkPut('habitLogs', data.habitLogs.filter((l) => l && l.key)),
      db.bulkPut('memories', data.memories.filter((m) => m && m.id))
    ]);

    await db.put('settings', { key: 'initialized', value: true });
    state.pendingImportData = null;

    await loadAllData();
    closeAllModals();
    applyTheme();
    renderHome();
    renderGoals();
    renderHabits();
    renderMemories();
    renderInsights();
    showToast(mode === 'replace' ? 'Universe restored from backup' : 'Backup merged gently');
  }

  async function resetAllData() {
    const ok = await showConfirm({
      title: 'Reset all local data?',
      message: 'This clears every memory, Polaroid, voice note, goal, habit, and mood stored on this device. Export a JSON backup first if you want to keep them.',
      okLabel: 'Clear everything'
    });
    if (!ok) return;

    await Promise.all([
      db.clear('settings'),
      db.clear('moods'),
      db.clear('goals'),
      db.clear('habits'),
      db.clear('habitLogs'),
      db.clear('memories')
    ]);

    await db.put('settings', { key: 'initialized', value: true });
    await db.put('settings', { key: 'userName', value: 'You' });
    await db.put('settings', { key: 'friendName', value: 'My Friend' });
    await db.put('settings', { key: 'themeOverride', value: 'auto' });

    state.settings = { userName: 'You', friendName: 'My Friend', themeOverride: 'auto', lastBackupAt: null, initialized: true };
    state.moods.clear();
    state.goals = [];
    state.habits = [];
    state.habitLogs.clear();
    state.memories = [];

    renderHome();
    renderGoals();
    renderHabits();
    renderMemories();
    renderInsights();
    showToast('Fresh sky cleared and ready');
  }

  /* ==================== EVENT BINDINGS ==================== */
  function bindEvents() {
    // Bottom dock navigation
    $$('.dock-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Cross-tab inline links
    document.addEventListener('click', (e) => {
      const navTarget = e.target.closest('[data-nav-target]');
      if (navTarget) {
        switchTab(navTarget.dataset.navTarget);
        return;
      }

      // Close modal buttons
      if (e.target.closest('[data-close-modal]')) {
        closeAllModals();
        return;
      }

      // Mood selection on Home
      const moodBtn = e.target.closest('.mood-btn');
      if (moodBtn) {
        toggleMood(moodBtn.dataset.mood);
        return;
      }

      // Habit check-in toggle (Home or Habits tab)
      const habitCheck = e.target.closest('[data-toggle-habit]');
      if (habitCheck) {
        toggleHabitLog(habitCheck.dataset.toggleHabit, habitCheck.dataset.toggleDate);
        return;
      }

      // Habit week strip date select
      const dayBubble = e.target.closest('[data-habit-date]');
      if (dayBubble) {
        state.habitSelectedDate = dayBubble.dataset.habitDate;
        renderHabits();
        return;
      }

      // Edit / delete habit
      const editHab = e.target.closest('[data-edit-habit]');
      if (editHab) {
        const h = state.habits.find((x) => x.id === editHab.dataset.editHabit);
        if (h) openHabitModal(h);
        return;
      }
      const delHab = e.target.closest('[data-delete-habit]');
      if (delHab) {
        const id = delHab.dataset.deleteHabit;
        const h = state.habits.find((x) => x.id === id);
        if (!h) return;
        showConfirm({
          title: 'Remove habit?',
          message: `Remove "${h.title}" and its check-in history from your list?`,
          okLabel: 'Remove'
        }).then(async (ok) => {
          if (!ok) return;
          await db.delete('habits', id);
          state.habits = state.habits.filter((x) => x.id !== id);
          const keysToDelete = [];
          state.habitLogs.forEach((l, k) => { if (l.habitId === id) keysToDelete.push(k); });
          for (const k of keysToDelete) {
            await db.delete('habitLogs', k);
            state.habitLogs.delete(k);
          }
          renderHabits();
          renderHomeHabits();
          showToast('Habit removed');
        });
        return;
      }

      // Goal filter pills
      const goalFilterBtn = e.target.closest('[data-goal-filter]');
      if (goalFilterBtn) {
        state.goalFilter = goalFilterBtn.dataset.goalFilter;
        renderGoals();
        return;
      }

      // Edit / delete goal
      const editGoal = e.target.closest('[data-edit-goal]');
      if (editGoal) {
        const g = state.goals.find((x) => x.id === editGoal.dataset.editGoal);
        if (g) openGoalModal(g);
        return;
      }
      const delGoal = e.target.closest('[data-delete-goal]');
      if (delGoal) {
        const id = delGoal.dataset.deleteGoal;
        const g = state.goals.find((x) => x.id === id);
        if (!g) return;
        showConfirm({
          title: 'Delete goal?',
          message: `Delete "${g.title}" from your 2027 constellations?`,
          okLabel: 'Delete'
        }).then(async (ok) => {
          if (!ok) return;
          await db.delete('goals', id);
          state.goals = state.goals.filter((x) => x.id !== id);
          renderGoals();
          showToast('Goal deleted');
        });
        return;
      }

      // Goal color swatches
      const goalColorBtn = e.target.closest('[data-goal-color]');
      if (goalColorBtn) {
        state.goalDraftColor = goalColorBtn.dataset.goalColor;
        renderGoalColorSwatches();
        return;
      }

      // Remove milestone draft
      const rmMsBtn = e.target.closest('[data-remove-ms]');
      if (rmMsBtn) {
        state.goalDraftMilestones.splice(Number(rmMsBtn.dataset.removeMs), 1);
        renderDraftMilestones();
        return;
      }

      // Habit pickers inside modal
      const habIconBtn = e.target.closest('[data-habit-icon]');
      if (habIconBtn) {
        state.habitDraftIcon = habIconBtn.dataset.habitIcon;
        renderHabitPickers();
        return;
      }
      const habColorBtn = e.target.closest('[data-habit-color]');
      if (habColorBtn) {
        state.habitDraftColor = habColorBtn.dataset.habitColor;
        renderHabitPickers();
        return;
      }

      // Memory view switch & filters
      const segBtn = e.target.closest('[data-memory-view]');
      if (segBtn) {
        state.memoryViewMode = segBtn.dataset.memoryView;
        renderMemories();
        return;
      }
      const typeChip = e.target.closest('[data-mem-type]');
      if (typeChip) {
        state.memoryTypeFilter = typeChip.dataset.memType;
        renderMemories();
        return;
      }
      const memCatBtn = e.target.closest('[data-mem-cat]');
      if (memCatBtn) {
        state.memoryDraftCategory = memCatBtn.dataset.memCat;
        renderComposerPickers();
        return;
      }
      const memMoodBtn = e.target.closest('[data-mem-mood]');
      if (memMoodBtn) {
        state.memoryDraftMood = memMoodBtn.dataset.memMood;
        renderComposerPickers();
        return;
      }

      // Open memory detail lightbox
      const openMemBtn = e.target.closest('[data-open-memory]');
      if (openMemBtn) {
        openMemoryDetail(openMemBtn.dataset.openMemory);
        return;
      }

      // Calendar date click
      const calDayBtn = e.target.closest('[data-cal-date]');
      if (calDayBtn) {
        state.timelineSelectedDate = calDayBtn.dataset.calDate;
        const d = parseISODate(state.timelineSelectedDate);
        if (d.getMonth() !== state.calendarMonth.getMonth() || d.getFullYear() !== state.calendarMonth.getFullYear()) {
          state.calendarMonth = new Date(d.getFullYear(), d.getMonth(), 1);
        }
        renderMemoriesTimeline();
        return;
      }

      // Insights mood timeframe toggle
      const rangeBtn = e.target.closest('[data-mood-range]');
      if (rangeBtn) {
        state.moodRange = rangeBtn.dataset.moodRange;
        renderMoodBreakdown();
        return;
      }

      // Theme popover choice
      const themeOpt = e.target.closest('[data-theme-choice]');
      if (themeOpt) {
        const choice = themeOpt.dataset.themeChoice;
        saveSetting('themeOverride', choice).then(() => {
          applyTheme();
          $('#themePopover').classList.add('hidden');
          $('#themeToggleBtn').setAttribute('aria-expanded', 'false');
          showToast(choice === 'auto' ? 'Sky set to follow time' : `Sky switched to ${THEME_META[choice].label}`);
        });
        return;
      }

      // Close theme popover if clicked outside
      if (!e.target.closest('.theme-control')) {
        const pop = $('#themePopover');
        if (pop && !pop.classList.contains('hidden')) {
          pop.classList.add('hidden');
          $('#themeToggleBtn').setAttribute('aria-expanded', 'false');
        }
      }
    });

    // Inline goal milestone checkbox toggles
    document.addEventListener('change', async (e) => {
      const cb = e.target;
      if (cb.matches('input[type="checkbox"][data-goal-id][data-ms-id]')) {
        const goal = state.goals.find((g) => g.id === cb.dataset.goalId);
        if (!goal) return;
        const prevPct = computeGoalProgress(goal);
        const ms = goal.milestones.find((m) => m.id === cb.dataset.msId);
        if (ms) ms.done = cb.checked;
        goal.updatedAt = Date.now();
        await db.put('goals', goal);
        renderGoals();
        if (computeGoalProgress(goal) === 100 && prevPct < 100) {
          showToast('✨ Goal reached! Celebrate this gentle win.', 3000);
        }
      }
    });

    // Theme popover toggle
    $('#themeToggleBtn').addEventListener('click', (e) => {
      e.stopPropagation();
      const pop = $('#themePopover');
      const open = pop.classList.toggle('hidden') === false;
      $('#themeToggleBtn').setAttribute('aria-expanded', String(open));
    });

    // Backdrop click closes modal
    $('#modalBackdrop').addEventListener('click', () => closeAllModals());

    // Escape key closes modal/popover
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (openModalId) closeAllModals();
        $('#themePopover').classList.add('hidden');
        $('#themeToggleBtn').setAttribute('aria-expanded', 'false');
      }
    });

    // Mood whisper note save
    $('#saveMoodNoteBtn').addEventListener('click', saveMoodNote);
    $('#moodNoteInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        saveMoodNote();
      }
    });

    // Names editor
    $('#editNamesBtn').addEventListener('click', () => {
      $('#userNameInput').value = state.settings.userName || '';
      $('#friendNameInput').value = state.settings.friendName || '';
      openModal('namesModal');
    });
    $('#namesForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const me = $('#userNameInput').value.trim() || 'You';
      const friend = $('#friendNameInput').value.trim() || 'My Friend';
      await Promise.all([saveSetting('userName', me), saveSetting('friendName', friend)]);
      closeAllModals();
      renderHome();
      showToast(`Welcome, ${me} & ${friend}`);
    });

    // Home quick Polaroid buttons
    $('#quickCameraBtn').addEventListener('click', () => {
      state.cameraTarget = 'quick';
      $('#quickCameraInput').click();
    });
    $('#quickUploadBtn').addEventListener('click', () => $('#quickUploadInput').click());
    $('#homeLatestPolaroid').addEventListener('click', () => {
      const latestId = $('#homeLatestPolaroid').dataset.latestId;
      if (latestId) openMemoryDetail(latestId);
      else $('#quickUploadInput').click();
    });
    $('#homeLatestPolaroid').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        $('#homeLatestPolaroid').click();
      }
    });

    const handleQuickPhoto = async (inputEl, fromCamera = false) => {
      const file = inputEl.files && inputEl.files[0];
      inputEl.value = '';
      if (!file) return;
      try {
        const compressed = await compressImageFile(file);
        if (fromCamera && state.cameraTarget === 'composer' && openModalId === 'memoryModal') {
          state.memoryDraftPhoto = compressed;
          updateComposerMediaUI();
          showToast('Photo attached to Polaroid');
        } else {
          openMemoryModal(null, { photoData: compressed, category: 'Moment' });
        }
        state.cameraTarget = 'quick';
      } catch (err) {
        showToast(err.message || 'Could not process photo');
      }
    };
    $('#quickCameraInput').addEventListener('change', (e) => handleQuickPhoto(e.target, true));
    $('#quickUploadInput').addEventListener('change', (e) => handleQuickPhoto(e.target, false));

    // Goal modal controls
    $('#newGoalBtn').addEventListener('click', () => openGoalModal());
    $('#goalForm').addEventListener('submit', saveGoalForm);
    $('#goalManualProgressInput').addEventListener('input', (e) => {
      $('#goalManualProgressVal').textContent = `${e.target.value}%`;
    });
    $('#addMilestoneBtn').addEventListener('click', () => {
      const text = $('#newMilestoneInput').value.trim();
      if (!text) return;
      state.goalDraftMilestones.push({ id: uid('ms'), text, done: false });
      $('#newMilestoneInput').value = '';
      renderDraftMilestones();
    });
    $('#newMilestoneInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        $('#addMilestoneBtn').click();
      }
    });

    // Habit modal controls
    $('#newHabitBtn').addEventListener('click', () => openHabitModal());
    $('#habitForm').addEventListener('submit', saveHabitForm);
    $('#habitJumpTodayBtn').addEventListener('click', () => {
      state.habitSelectedDate = formatDateISO();
      renderHabits();
    });

    // Memory controls & filters
    $('#newMemoryBtn').addEventListener('click', () => openMemoryModal());
    $('#memoryForm').addEventListener('submit', saveMemoryForm);
    $('#composerPickPhotoBtn').addEventListener('click', () => $('#memoryPhotoInput').click());
    $('#composerCameraBtn').addEventListener('click', () => {
      state.cameraTarget = 'composer';
      $('#quickCameraInput').click();
    });
    $('#memoryPhotoInput').addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!file) return;
      try {
        state.memoryDraftPhoto = await compressImageFile(file);
        updateComposerMediaUI();
      } catch (err) {
        showToast(err.message || 'Could not load image');
      }
    });
    $('#removeMemoryPhotoBtn').addEventListener('click', () => {
      state.memoryDraftPhoto = null;
      updateComposerMediaUI();
    });

    // Voice note controls
    $('#voiceRecordBtn').addEventListener('click', handleVoiceRecordToggle);
    $('#uploadAudioBtn').addEventListener('click', () => $('#memoryAudioInput').click());
    $('#memoryAudioInput').addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!file) return;
      if (file.size > 6 * 1024 * 1024) {
        showToast('Please choose an audio clip under 6 MB.');
        return;
      }
      try {
        const dataUrl = await fileToDataURL(file);
        const probe = new Audio(dataUrl);
        probe.addEventListener('loadedmetadata', () => {
          state.memoryDraftAudioDuration = isFinite(probe.duration) ? probe.duration : 0;
          updateComposerMediaUI();
        });
        state.memoryDraftAudio = dataUrl;
        state.memoryDraftAudioDuration = 0;
        updateComposerMediaUI();
        showToast('Audio clip attached');
      } catch {
        showToast('Could not read audio file.');
      }
    });
    $('#removeVoiceBtn').addEventListener('click', () => {
      state.memoryDraftAudio = null;
      state.memoryDraftAudioDuration = 0;
      updateComposerMediaUI();
    });

    // Search & extra filters
    $('#memorySearchInput').addEventListener('input', (e) => {
      state.memorySearch = e.target.value.trim();
      renderMemories();
    });
    $('#toggleExtraFiltersBtn').addEventListener('click', () => {
      const panel = $('#extraFiltersPanel');
      const expanded = panel.classList.toggle('hidden') === false;
      $('#toggleExtraFiltersBtn').setAttribute('aria-expanded', String(expanded));
    });
    $('#memoryMoodFilter').addEventListener('change', (e) => {
      state.memoryMoodFilter = e.target.value;
      renderMemories();
    });
    $('#memoryCategoryFilter').addEventListener('change', (e) => {
      state.memoryCategoryFilter = e.target.value;
      renderMemories();
    });
    $('#clearMemoryFiltersBtn').addEventListener('click', clearMemoryFilters);

    // Calendar navigation
    $('#calPrevMonthBtn').addEventListener('click', () => {
      state.calendarMonth = new Date(state.calendarMonth.getFullYear(), state.calendarMonth.getMonth() - 1, 1);
      renderMemoriesTimeline();
    });
    $('#calNextMonthBtn').addEventListener('click', () => {
      state.calendarMonth = new Date(state.calendarMonth.getFullYear(), state.calendarMonth.getMonth() + 1, 1);
      renderMemoriesTimeline();
    });
    $('#calTodayBtn').addEventListener('click', () => {
      state.calendarMonth = new Date();
      state.timelineSelectedDate = formatDateISO();
      renderMemoriesTimeline();
    });
    $('#addMemoryOnDateBtn').addEventListener('click', () => {
      openMemoryModal(null, { date: state.timelineSelectedDate });
    });

    // Detail lightbox edit/delete
    $('#detailEditBtn').addEventListener('click', () => {
      const mem = state.memories.find((m) => m.id === state.activeDetailMemoryId);
      if (mem) openMemoryModal(mem);
    });
    $('#detailDeleteBtn').addEventListener('click', async () => {
      const mem = state.memories.find((m) => m.id === state.activeDetailMemoryId);
      if (!mem) return;
      const ok = await showConfirm({
        title: 'Delete this memory?',
        message: 'This will permanently remove the memory from your local archive.',
        okLabel: 'Delete'
      });
      if (!ok) return;
      await db.delete('memories', mem.id);
      state.memories = state.memories.filter((m) => m.id !== mem.id);
      renderHomePolaroid();
      renderMemories();
      showToast('Memory removed');
    });

    // Backup export / import / reset
    $('#exportJsonBtn').addEventListener('click', exportBackupJSON);
    $('#importJsonBtn').addEventListener('click', () => $('#importJsonInput').click());
    $('#importJsonInput').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = '';
      handleImportFileSelected(file);
    });
    $('#importMergeBtn').addEventListener('click', () => applyImport('merge'));
    $('#importReplaceBtn').addEventListener('click', () => applyImport('replace'));
    $('#resetDataBtn').addEventListener('click', resetAllData);

    // PWA Install Prompt
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      state.deferredInstallPrompt = e;
      $('#installAppBtn').classList.remove('hidden');
    });
    $('#installAppBtn').addEventListener('click', async () => {
      if (!state.deferredInstallPrompt) return;
      state.deferredInstallPrompt.prompt();
      const { outcome } = await state.deferredInstallPrompt.userChoice;
      state.deferredInstallPrompt = null;
      $('#installAppBtn').classList.add('hidden');
      if (outcome === 'accepted') showToast('Little Universe installed ✨');
    });
    window.addEventListener('appinstalled', () => {
      $('#installAppBtn').classList.add('hidden');
    });
  }

  /* ==================== BOOTSTRAP ==================== */
  async function init() {
    sky = new CelestialSky($('#celestialCanvas'));
    sky.start();

    try {
      await loadAllData();
    } catch (err) {
      console.error('IndexedDB init error:', err);
      showToast('Local storage had a hiccup — please check browser privacy settings.');
    }

    bindEvents();
    applyTheme();
    renderHome();
    renderGoals();
    renderHabits();
    renderMemories();
    renderInsights();

    // Update sky automatically every minute & year progress smoothly
    setInterval(() => {
      if ((state.settings.themeOverride || 'auto') === 'auto') {
        applyTheme();
      }
      renderYearProgress();
    }, 60000);

    // Register Service Worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        // Silent fail when opened via file:// during local inspection
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
