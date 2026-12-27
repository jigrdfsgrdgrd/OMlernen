/* ==========================================================================
   OM Lernen — Living Editorial Backgrounds Engine
   Calm studio daylight, brass/glass glints, architectural light sweeps,
   and cross-fading blurred ambient page backdrop synced to the active photo.
   ========================================================================== */

(function () {
  'use strict';

  const ANIM_KEY = 'om_anim_bg_v1';

  let enabled = true;
  try {
    const saved = localStorage.getItem(ANIM_KEY);
    if (saved === '0') enabled = false;
    else if (saved === null && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      enabled = false;
    }
  } catch (_) {}

  function detectScene(src) {
    if (!src) return 'sunbeams';
    if (src.includes('compass-desk')) return 'brass';
    if (src.includes('drafting-curve')) return 'drafting';
    if (src.includes('pendulum-clock')) return 'pendulum';
    if (src.includes('workshop-gears')) return 'workshop';
    if (src.includes('marble-queue')) return 'queue';
    if (src.includes('glass-bottles')) return 'glass';
    if (src.includes('warehouse-crates')) return 'warehouse';
    if (src.includes('blueprint-blocks')) return 'blocks';
    return 'sunbeams';
  }

  function createMotes(count) {
    const motes = [];
    for (let i = 0; i < count; i++) {
      motes.push({
        x: Math.random(),
        y: Math.random(),
        vx: (Math.random() - 0.35) * 0.015,
        vy: -0.007 - Math.random() * 0.013,
        r: 1.1 + Math.random() * 2.1,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.2 + Math.random() * 0.34
      });
    }
    return motes;
  }

  function buildStateFor(scene) {
    if (scene === 'glass') {
      return {
        motes: createMotes(12),
        glints: [
          { x: 0.28, y: 0.52, phase: 0.2, speed: 0.45 },
          { x: 0.46, y: 0.48, phase: 1.7, speed: 0.41 },
          { x: 0.64, y: 0.52, phase: 3.3, speed: 0.49 },
          { x: 0.78, y: 0.49, phase: 4.8, speed: 0.38 }
        ]
      };
    }
    if (scene === 'brass' || scene === 'workshop') {
      return {
        motes: createMotes(14),
        glints: [
          { x: 0.42, y: 0.54, phase: 0.5, speed: 0.44 },
          { x: 0.61, y: 0.44, phase: 2.6, speed: 0.39 }
        ]
      };
    }
    return { motes: createMotes(14) };
  }

  function drawSoftMotes(ctx, w, h, motes, t, dt, tint) {
    for (const m of motes) {
      m.x = (m.x + m.vx * dt + 1) % 1;
      m.y = (m.y + m.vy * dt + 1) % 1;
      const pulse = 0.55 + 0.45 * Math.sin(t * 1.05 + m.phase);
      const px = m.x * w;
      const py = m.y * h;
      const rad = m.r * (0.9 + 0.2 * pulse);
      const grad = ctx.createRadialGradient(px, py, 0, px, py, rad * 2.4);
      grad.addColorStop(0, `rgba(${tint}, ${(m.alpha * pulse).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${tint}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(px, py, rad * 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawSunbeams(ctx, w, h, t, rgba) {
    ctx.save();
    const sway = Math.sin(t * 0.28) * w * 0.055;
    for (let i = 0; i < 2; i++) {
      const startX = w * (0.14 + i * 0.36) + sway * (i === 0 ? 1 : -0.7);
      const beamW = w * (0.25 + i * 0.08);
      const grad = ctx.createLinearGradient(startX, 0, startX + w * 0.22, h);
      const a = 0.08 + 0.045 * Math.sin(t * 0.42 + i * 1.9);
      grad.addColorStop(0, `rgba(${rgba}, ${a.toFixed(3)})`);
      grad.addColorStop(0.55, `rgba(${rgba}, ${(a * 0.45).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${rgba}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(startX, 0);
      ctx.lineTo(startX + beamW, 0);
      ctx.lineTo(startX + beamW + w * 0.28, h);
      ctx.lineTo(startX + w * 0.2, h);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function drawGlint(ctx, px, py, radius, alpha) {
    if (alpha <= 0.01) return;
    const grad = ctx.createRadialGradient(px, py, 0, px, py, radius);
    grad.addColorStop(0, `rgba(255, 252, 240, ${alpha.toFixed(3)})`);
    grad.addColorStop(0.45, `rgba(244, 232, 198, ${(alpha * 0.35).toFixed(3)})`);
    grad.addColorStop(1, 'rgba(244, 232, 198, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(px, py, radius, 0, Math.PI * 2);
    ctx.fill();

    if (alpha > 0.15) {
      const arm = radius * 0.5;
      ctx.save();
      ctx.strokeStyle = `rgba(255, 253, 245, ${(alpha * 0.65).toFixed(3)})`;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(px - arm, py);
      ctx.lineTo(px + arm, py);
      ctx.moveTo(px, py - arm);
      ctx.lineTo(px, py + arm);
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawSheenSweep(ctx, w, h, t) {
    const sweep = ((t * 0.13) % 1.9) - 0.45;
    const sx = sweep * w;
    const grad = ctx.createLinearGradient(sx - w * 0.26, 0, sx + w * 0.26, h);
    grad.addColorStop(0, 'rgba(250, 252, 255, 0)');
    grad.addColorStop(0.5, 'rgba(250, 252, 255, 0.15)');
    grad.addColorStop(1, 'rgba(250, 252, 255, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
  }

  function drawSceneFrame(inst, t, dt) {
    const { ctx, w, h, scene, state } = inst;
    ctx.clearRect(0, 0, w, h);

    if (scene === 'glass' || scene === 'brass' || scene === 'workshop') {
      drawSunbeams(ctx, w, h, t, '252, 245, 226');
      for (const g of state.glints) {
        const wave = Math.max(0, Math.sin(t * g.speed + g.phase));
        const sharp = wave * wave * wave;
        drawGlint(ctx, g.x * w, g.y * h, 24 + sharp * 16, 0.34 * sharp);
      }
      drawSoftMotes(ctx, w, h, state.motes, t, dt, '255, 249, 232');
      return;
    }

    if (scene === 'drafting' || scene === 'blocks' || scene === 'queue') {
      drawSheenSweep(ctx, w, h, t);
      drawSoftMotes(ctx, w, h, state.motes, t, dt, '248, 250, 252');
      return;
    }

    if (scene === 'pendulum') {
      const sway = Math.sin(t * 0.9) * 0.08;
      drawSunbeams(ctx, w, h, t + sway, '255, 244, 218');
      drawSoftMotes(ctx, w, h, state.motes, t, dt, '255, 246, 224');
      return;
    }

    drawSunbeams(ctx, w, h, t, '252, 246, 230');
    drawSoftMotes(ctx, w, h, state.motes, t, dt, '252, 248, 238');
  }

  // -------------------- Ambient Full-Page Blurred Photo Backdrop --------------------

  const ambientEl = document.createElement('div');
  ambientEl.className = 'ambient-backdrop';
  ambientEl.setAttribute('aria-hidden', 'true');
  ambientEl.innerHTML = '<div class="ambient-layer is-a"></div><div class="ambient-layer is-b"></div>';
  document.body.prepend(ambientEl);

  const layerA = ambientEl.querySelector('.is-a');
  const layerB = ambientEl.querySelector('.is-b');
  let activeLayer = 'a';
  let currentAmbientSrc = '';

  function setAmbientPhoto(src) {
    if (!src || src === currentAmbientSrc) return;
    currentAmbientSrc = src;
    const next = activeLayer === 'a' ? layerB : layerA;
    const prev = activeLayer === 'a' ? layerA : layerB;
    next.style.backgroundImage = `url("${src}")`;
    next.classList.add('is-visible');
    prev.classList.remove('is-visible');
    activeLayer = activeLayer === 'a' ? 'b' : 'a';
  }

  // -------------------- Managed Living Media Slots --------------------

  const slots = [];

  function attachSlot(containerSelector, imgSelector) {
    const container = document.querySelector(containerSelector);
    const img = document.querySelector(imgSelector);
    if (!container || !img) return;

    container.classList.add('living-media');
    img.classList.add('living-img');

    const canvas = document.createElement('canvas');
    canvas.className = 'living-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    img.insertAdjacentElement('afterend', canvas);

    const ctx = canvas.getContext('2d');
    const scene = detectScene(img.getAttribute('src'));
    const inst = {
      container,
      img,
      canvas,
      ctx,
      w: 320,
      h: 160,
      scene,
      state: buildStateFor(scene)
    };

    function syncScene() {
      const src = img.getAttribute('src') || '';
      const nextScene = detectScene(src);
      if (nextScene !== inst.scene) {
        inst.scene = nextScene;
        inst.state = buildStateFor(nextScene);
      }
      const parentView = container.closest('.view');
      if (parentView && parentView.classList.contains('view-active')) {
        setAmbientPhoto(src);
      }
    }

    const obs = new MutationObserver(syncScene);
    obs.observe(img, { attributes: true, attributeFilter: ['src'] });

    slots.push(inst);
  }

  function resizeSlots() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    for (const s of slots) {
      const rect = s.container.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) continue;
      const nw = Math.round(rect.width * dpr);
      const nh = Math.round(rect.height * dpr);
      if (s.canvas.width !== nw || s.canvas.height !== nh) {
        s.canvas.width = nw;
        s.canvas.height = nh;
      }
      s.w = nw;
      s.h = nh;
    }
  }

  let rafId = null;
  let lastTs = 0;

  function tick(ts) {
    if (!enabled) {
      rafId = null;
      return;
    }
    const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
    lastTs = ts;
    const t = ts / 1000;

    if (!document.hidden) {
      for (const s of slots) {
        const parentView = s.container.closest('.view');
        if (parentView && !parentView.classList.contains('view-active')) continue;
        const rect = s.container.getBoundingClientRect();
        if (rect.width < 10 || rect.height < 10) continue;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const nw = Math.round(rect.width * dpr);
        const nh = Math.round(rect.height * dpr);
        if (s.canvas.width !== nw || s.canvas.height !== nh) {
          s.canvas.width = nw;
          s.canvas.height = nh;
          s.w = nw;
          s.h = nh;
        }
        drawSceneFrame(s, t, dt);
      }
    }
    rafId = requestAnimationFrame(tick);
  }

  function applyEnabledState(next) {
    enabled = Boolean(next);
    document.documentElement.classList.toggle('living-off', !enabled);
    try { localStorage.setItem(ANIM_KEY, enabled ? '1' : '0'); } catch (_) {}

    if (enabled) {
      lastTs = 0;
      if (!rafId) rafId = requestAnimationFrame(tick);
    } else {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      for (const s of slots) {
        s.ctx.clearRect(0, 0, s.w, s.h);
      }
    }
  }

  function init() {
    attachSlot('#view-home .hero-media', '#hero-img');
    attachSlot('#view-quiz .card-media', '#card-img');
    attachSlot('#view-summary .summary-media', '#summary-img');

    const heroImg = document.getElementById('hero-img');
    if (heroImg && heroImg.getAttribute('src')) {
      setAmbientPhoto(heroImg.getAttribute('src'));
    }

    resizeSlots();
    window.addEventListener('resize', resizeSlots, { passive: true });
    applyEnabledState(enabled);
  }

  window.OM_LIVING = {
    isEnabled: () => enabled,
    setEnabled: applyEnabledState,
    setAmbient: setAmbientPhoto,
    refreshActive() {
      const activeView = document.querySelector('.view.view-active');
      if (!activeView) return;
      const img = activeView.querySelector('.living-img');
      if (img && img.getAttribute('src')) {
        setAmbientPhoto(img.getAttribute('src'));
      }
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
