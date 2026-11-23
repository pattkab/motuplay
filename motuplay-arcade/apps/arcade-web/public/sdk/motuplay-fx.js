/* ============================================================
   MotuPlay Arcade — Visual FX Engine
   Lightweight, dependency-free canvas polish layer:
   particles, floating score text, shockwaves, confetti,
   screen shake, speed lines, ambient motes and draw helpers.

   Usage:
     MPFX.burst(x, y, { color: '#fff', count: 14 });
     MPFX.floatText(x, y, '+150', { color: '#facc15' });
     MPFX.shake(10);
     MPFX.setSpeedLines(18);
   The engine renders into its own transparent overlay canvas
   aligned to the game canvas, so game code stays untouched.
   ============================================================ */
(function () {
  "use strict";

  const TAU = Math.PI * 2;
  const M = {};
  const state = {
    particles: [],
    texts: [],
    rings: [],
    confetti: [],
    speed: { count: 0, color: "#ffffff", mode: "horizontal", alpha: 0.22, lines: [] },
    ambient: { count: 0, color: "#ffffff", type: "dust", motes: [], alpha: 0.5 },
    shakeT: 0,
    shakeDur: 0,
    shakeMag: 0,
    flashColor: "#ffffff",
    flashAlpha: 0,
    flashDecay: 0
  };

  let gameCanvas = null;
  let overlay = null;
  let octx = null;
  let container = null;
  let baseTransform = "";
  let last = 0;
  let raf = 0;

  const rnd = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const pick = (arr) => arr[(Math.random() * arr.length) | 0];

  M.TAU = TAU;
  M.rnd = rnd;
  M.clamp = clamp;
  M.pick = pick;

  /* ------------------------------------------------------------
     Draw helpers (usable directly from game draw loops)
     ------------------------------------------------------------ */
  M.roundRect = function (ctx, x, y, w, h, r) {
    if (typeof r === "number") r = [r, r, r, r];
    const [tl, tr, br, bl] = r;
    ctx.beginPath();
    ctx.moveTo(x + tl, y);
    ctx.lineTo(x + w - tr, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + tr);
    ctx.lineTo(x + w, y + h - br);
    ctx.quadraticCurveTo(x + w, y + h, x + w - br, y + h);
    ctx.lineTo(x + bl, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - bl);
    ctx.lineTo(x, y + tl);
    ctx.quadraticCurveTo(x, y, x + tl, y);
    ctx.closePath();
  };

  M.grad = function (ctx, x0, y0, x1, y1, stops) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    for (const s of stops) g.addColorStop(s[0], s[1]);
    return g;
  };

  M.radial = function (ctx, x, y, r, stops) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    for (const s of stops) g.addColorStop(s[0], s[1]);
    return g;
  };

  M.glow = function (ctx, color, blur, fn) {
    ctx.save();
    ctx.shadowColor = color;
    ctx.shadowBlur = blur;
    fn();
    ctx.restore();
  };

  M.glossyBall = function (ctx, x, y, r, color, opts) {
    opts = opts || {};
    const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.42, r * 0.08, x, y, r);
    g.addColorStop(0, opts.highlight || "rgba(255,255,255,0.92)");
    g.addColorStop(0.22, color);
    g.addColorStop(0.78, color);
    g.addColorStop(1, opts.edge || "rgba(0,0,0,0.55)");
    ctx.save();
    if (opts.shadow !== false) {
      ctx.shadowColor = "rgba(0,0,0,0.45)";
      ctx.shadowBlur = opts.shadowBlur || r * 0.7;
      ctx.shadowOffsetY = opts.shadowY == null ? r * 0.25 : opts.shadowY;
    }
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
    ctx.restore();

    if (opts.rim !== false) {
      ctx.save();
      ctx.strokeStyle = opts.rimColor || "rgba(255,255,255,0.28)";
      ctx.lineWidth = Math.max(1, r * 0.06);
      ctx.beginPath();
      ctx.arc(x, y, r - 0.5, Math.PI * 0.9, Math.PI * 1.75);
      ctx.stroke();
      ctx.restore();
    }
    if (opts.shine !== false) {
      ctx.save();
      ctx.globalAlpha = 0.55;
      ctx.fillStyle = "rgba(255,255,255,0.9)";
      ctx.beginPath();
      ctx.ellipse(x - r * 0.36, y - r * 0.42, r * 0.26, r * 0.16, -0.6, 0, TAU);
      ctx.fill();
      ctx.restore();
    }
  };

  M.star = function (ctx, x, y, outer, inner, points, rotation) {
    ctx.beginPath();
    for (let i = 0; i < points * 2; i++) {
      const rad = i % 2 === 0 ? outer : inner;
      const a = (i / (points * 2)) * TAU + (rotation || -Math.PI / 2);
      const px = x + Math.cos(a) * rad;
      const py = y + Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
  };

  M.vignette = function (ctx, w, h, alpha) {
    const g = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.25, w / 2, h / 2, Math.max(w, h) * 0.72);
    g.addColorStop(0, "rgba(0,0,0,0)");
    g.addColorStop(1, "rgba(0,0,0," + (alpha == null ? 0.45 : alpha) + ")");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  };

  M.panel = function (ctx, x, y, w, h, r, top, bottom, stroke) {
    ctx.save();
    M.roundRect(ctx, x, y, w, h, r);
    ctx.fillStyle = M.grad(ctx, x, y, x, y + h, [[0, top], [1, bottom]]);
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.restore();
  };

  /* ------------------------------------------------------------
     Particles
     ------------------------------------------------------------ */
  M.burst = function (x, y, opts) {
    opts = opts || {};
    const count = opts.count == null ? 14 : opts.count;
    const colors = opts.colors || [opts.color || "#ffffff"];
    const angle = opts.angle == null ? 0 : opts.angle;
    const spread = opts.spread == null ? TAU : opts.spread;
    const speed = opts.speed || [40, 260];
    const size = opts.size || [2, 5];
    const life = opts.life || [0.3, 0.85];
    const gravity = opts.gravity == null ? 260 : opts.gravity;
    const drag = opts.drag == null ? 1.8 : opts.drag;

    for (let i = 0; i < count; i++) {
      const a = angle + rnd(-spread / 2, spread / 2);
      const sp = rnd(speed[0], speed[1]);
      const l = rnd(life[0], life[1]);
      state.particles.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        life: l, max: l,
        size: rnd(size[0], size[1]),
        color: pick(colors),
        gravity, drag,
        shape: opts.shape || "circle",
        glow: opts.glow !== false,
        additive: opts.additive !== false
      });
    }
    if (state.particles.length > 520) state.particles.splice(0, state.particles.length - 520);
  };

  M.spark = function (x, y, color, opts) {
    opts = opts || {};
    M.burst(x, y, {
      count: opts.count || 6,
      color: color || "#fde047",
      speed: opts.speed || [30, 160],
      size: [1.5, 3.5],
      life: [0.2, 0.55],
      gravity: opts.gravity == null ? 120 : opts.gravity,
      glow: true
    });
  };

  M.floatText = function (x, y, text, opts) {
    opts = opts || {};
    state.texts.push({
      x, y,
      text: String(text),
      color: opts.color || "#ffffff",
      size: opts.size || 26,
      life: opts.life || 1.0,
      max: opts.life || 1.0,
      vy: opts.vy == null ? -56 : opts.vy,
      stroke: opts.stroke || "rgba(0,0,0,0.6)",
      weight: opts.weight || 900
    });
  };

  M.ring = function (x, y, color, opts) {
    opts = opts || {};
    const life = opts.life || 0.5;
    state.rings.push({
      x, y,
      color: color || "#ffffff",
      r0: opts.r0 == null ? 4 : opts.r0,
      r1: opts.r1 == null ? 60 : opts.r1,
      life, max: life,
      width: opts.width || 3
    });
  };

  M.confetti = function (count, colors) {
    colors = colors || ["#f43f5e", "#f59e0b", "#22c55e", "#3b82f6", "#a855f7", "#facc15"];
    const w = gameCanvas ? gameCanvas.width : 600;
    for (let i = 0; i < (count || 80); i++) {
      state.confetti.push({
        x: rnd(0, w),
        y: rnd(-40, -4),
        vx: rnd(-70, 70),
        vy: rnd(80, 260),
        w: rnd(4, 10),
        h: rnd(6, 14),
        rot: rnd(0, TAU),
        vr: rnd(-7, 7),
        color: pick(colors),
        life: rnd(2.2, 4.2)
      });
    }
  };

  M.flash = function (color, alpha, duration) {
    state.flashColor = color || "#ffffff";
    state.flashAlpha = alpha == null ? 0.5 : alpha;
    state.flashDecay = state.flashAlpha / Math.max(0.05, duration || 0.3);
  };

  M.shake = function (strength, duration) {
    state.shakeMag = Math.max(state.shakeMag, strength == null ? 8 : strength);
    state.shakeDur = Math.max(state.shakeDur, duration || 0.35);
    state.shakeT = state.shakeDur;
  };

  /* ------------------------------------------------------------
     Persistent ambient layers
     ------------------------------------------------------------ */
  M.setSpeedLines = function (count, opts) {
    opts = opts || {};
    state.speed.count = count || 0;
    state.speed.color = opts.color || state.speed.color || "#ffffff";
    state.speed.mode = opts.mode || state.speed.mode;
    state.speed.alpha = opts.alpha == null ? state.speed.alpha : opts.alpha;
    while (state.speed.lines.length < state.speed.count) {
      state.speed.lines.push(makeSpeedLine(true));
    }
    if (state.speed.lines.length > state.speed.count) {
      state.speed.lines.length = state.speed.count;
    }
  };

  function makeSpeedLine(initial) {
    const vertical = state.speed.mode === "vertical";
    const w = gameCanvas ? gameCanvas.width : 600;
    const h = gameCanvas ? gameCanvas.height : 600;
    return {
      x: vertical ? rnd(0, w) : (initial ? rnd(0, w) : w + rnd(0, 120)),
      y: vertical ? (initial ? rnd(0, h) : -rnd(0, 120)) : rnd(0, h),
      len: rnd(30, 110),
      speed: rnd(320, 760),
      alpha: rnd(0.12, 0.5),
      width: rnd(1, 2.6)
    };
  }

  M.setAmbient = function (count, opts) {
    opts = opts || {};
    state.ambient.count = count || 0;
    state.ambient.color = opts.color || state.ambient.color;
    state.ambient.type = opts.type || state.ambient.type;
    state.ambient.alpha = opts.alpha == null ? state.ambient.alpha : opts.alpha;
    while (state.ambient.motes.length < state.ambient.count) {
      state.ambient.motes.push(makeMote());
    }
    if (state.ambient.motes.length > state.ambient.count) {
      state.ambient.motes.length = state.ambient.count;
    }
  };

  function makeMote() {
    const w = gameCanvas ? gameCanvas.width : 600;
    const h = gameCanvas ? gameCanvas.height : 600;
    return {
      x: rnd(0, w),
      y: rnd(0, h),
      r: rnd(1, 3.4),
      vx: rnd(-14, 14),
      vy: rnd(-18, -4),
      phase: rnd(0, TAU),
      alpha: rnd(0.2, 0.8)
    };
  }

  /* ------------------------------------------------------------
     Update / render
     ------------------------------------------------------------ */
  function update(dt) {
    const w = gameCanvas ? gameCanvas.width : 600;
    const h = gameCanvas ? gameCanvas.height : 600;

    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      p.life -= dt;
      if (p.life <= 0) { state.particles.splice(i, 1); continue; }
      p.vx -= p.vx * p.drag * dt;
      p.vy += p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }

    for (let i = state.texts.length - 1; i >= 0; i--) {
      const t = state.texts[i];
      t.life -= dt;
      if (t.life <= 0) { state.texts.splice(i, 1); continue; }
      t.y += t.vy * dt;
      t.vy *= 0.97;
    }

    for (let i = state.rings.length - 1; i >= 0; i--) {
      const r = state.rings[i];
      r.life -= dt;
      if (r.life <= 0) state.rings.splice(i, 1);
    }

    for (let i = state.confetti.length - 1; i >= 0; i--) {
      const c = state.confetti[i];
      c.life -= dt;
      if (c.life <= 0 || c.y > h + 40) { state.confetti.splice(i, 1); continue; }
      c.vy += 220 * dt;
      c.vx += Math.sin(c.rot) * 18 * dt;
      c.x += c.vx * dt;
      c.y += c.vy * dt;
      c.rot += c.vr * dt;
    }

    if (state.speed.count > 0) {
      const vertical = state.speed.mode === "vertical";
      for (const l of state.speed.lines) {
        if (vertical) {
          l.y += l.speed * dt;
          if (l.y - l.len > h) Object.assign(l, makeSpeedLine(false));
        } else {
          l.x -= l.speed * dt;
          if (l.x + l.len < 0) Object.assign(l, makeSpeedLine(false));
        }
      }
    }

    if (state.ambient.count > 0) {
      for (const m of state.ambient.motes) {
        m.phase += dt * 2;
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        if (m.y < -10 || m.x < -10 || m.x > w + 10 || m.y > h + 10) {
          Object.assign(m, makeMote());
          m.y = h + 6;
          m.x = rnd(0, w);
        }
      }
    }

    if (state.flashAlpha > 0) {
      state.flashAlpha = Math.max(0, state.flashAlpha - state.flashDecay * dt);
    }

    if (state.shakeT > 0) {
      state.shakeT -= dt;
      if (state.shakeT <= 0) {
        state.shakeT = 0;
        state.shakeDur = 0;
        state.shakeMag = 0;
      }
    }
  }

  function render() {
    if (!octx) return;
    const w = overlay.width;
    const h = overlay.height;
    octx.clearRect(0, 0, w, h);
    octx.save();

    /* Ambient motes */
    if (state.ambient.count > 0) {
      octx.globalCompositeOperation = "lighter";
      for (const m of state.ambient.motes) {
        const twinkle = 0.55 + 0.45 * Math.sin(m.phase);
        octx.globalAlpha = m.alpha * state.ambient.alpha * twinkle;
        octx.fillStyle = state.ambient.color;
        octx.shadowColor = state.ambient.color;
        octx.shadowBlur = state.ambient.type === "firefly" ? 14 : 6;
        octx.beginPath();
        octx.arc(m.x, m.y, m.r, 0, TAU);
        octx.fill();
      }
      octx.shadowBlur = 0;
      octx.globalAlpha = 1;
      octx.globalCompositeOperation = "source-over";
    }

    /* Speed lines */
    if (state.speed.count > 0) {
      const vertical = state.speed.mode === "vertical";
      octx.globalCompositeOperation = "lighter";
      for (const l of state.speed.lines) {
        const g = vertical
          ? octx.createLinearGradient(l.x, l.y - l.len, l.x, l.y)
          : octx.createLinearGradient(l.x, l.y, l.x + l.len, l.y);
        g.addColorStop(0, "rgba(255,255,255,0)");
        g.addColorStop(0.5, state.speed.color);
        g.addColorStop(1, "rgba(255,255,255,0)");
        octx.globalAlpha = l.alpha * state.speed.alpha;
        octx.strokeStyle = g;
        octx.lineWidth = l.width;
        octx.beginPath();
        if (vertical) {
          octx.moveTo(l.x, l.y - l.len);
          octx.lineTo(l.x, l.y);
        } else {
          octx.moveTo(l.x, l.y);
          octx.lineTo(l.x + l.len, l.y);
        }
        octx.stroke();
      }
      octx.globalAlpha = 1;
      octx.globalCompositeOperation = "source-over";
    }

    /* Rings */
    for (const r of state.rings) {
      const k = 1 - r.life / r.max;
      const rad = r.r0 + (r.r1 - r.r0) * (1 - Math.pow(1 - k, 2));
      octx.globalAlpha = (1 - k) * 0.9;
      octx.strokeStyle = r.color;
      octx.lineWidth = r.width * (1 - k * 0.6);
      octx.shadowColor = r.color;
      octx.shadowBlur = 16;
      octx.beginPath();
      octx.arc(r.x, r.y, rad, 0, TAU);
      octx.stroke();
    }
    octx.shadowBlur = 0;
    octx.globalAlpha = 1;

    /* Particles */
    octx.globalCompositeOperation = "lighter";
    for (const p of state.particles) {
      const a = clamp(p.life / p.max, 0, 1);
      octx.globalAlpha = a;
      octx.fillStyle = p.color;
      if (p.glow) {
        octx.shadowColor = p.color;
        octx.shadowBlur = p.size * 2.4;
      } else {
        octx.shadowBlur = 0;
      }
      if (p.shape === "square") {
        octx.save();
        octx.translate(p.x, p.y);
        octx.rotate(a * 6);
        octx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        octx.restore();
      } else {
        octx.beginPath();
        octx.arc(p.x, p.y, p.size * (0.4 + a * 0.6), 0, TAU);
        octx.fill();
      }
    }
    octx.shadowBlur = 0;
    octx.globalAlpha = 1;
    octx.globalCompositeOperation = "source-over";

    /* Floating text */
    for (const t of state.texts) {
      const a = clamp(t.life / t.max, 0, 1);
      const scale = 0.85 + (1 - a) * 0.25;
      octx.save();
      octx.globalAlpha = Math.min(1, a * 1.6);
      octx.translate(t.x, t.y);
      octx.scale(scale, scale);
      octx.font = "900 " + t.size + "px Inter, system-ui, sans-serif";
      octx.textAlign = "center";
      octx.textBaseline = "middle";
      octx.lineWidth = Math.max(3, t.size * 0.14);
      octx.strokeStyle = t.stroke;
      octx.strokeText(t.text, 0, 0);
      octx.fillStyle = t.color;
      octx.shadowColor = t.color;
      octx.shadowBlur = 14;
      octx.fillText(t.text, 0, 0);
      octx.restore();
    }

    /* Confetti */
    for (const c of state.confetti) {
      octx.save();
      octx.globalAlpha = Math.min(1, c.life);
      octx.translate(c.x, c.y);
      octx.rotate(c.rot);
      octx.fillStyle = c.color;
      octx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
      octx.restore();
    }

    /* Flash */
    if (state.flashAlpha > 0) {
      octx.globalAlpha = state.flashAlpha;
      octx.fillStyle = state.flashColor;
      octx.fillRect(0, 0, w, h);
      octx.globalAlpha = 1;
    }

    octx.restore();
  }

  function applyShake() {
    if (!gameCanvas || !overlay) return;
    if (state.shakeT > 0 && state.shakeMag > 0) {
      const k = state.shakeT / Math.max(0.001, state.shakeDur);
      const mag = state.shakeMag * k;
      const dx = rnd(-mag, mag);
      const dy = rnd(-mag, mag);
      const tf = "translate3d(" + dx.toFixed(2) + "px," + dy.toFixed(2) + "px,0)";
      gameCanvas.style.transform = baseTransform + " " + tf;
      overlay.style.transform = tf;
    } else if (gameCanvas.style.transform) {
      gameCanvas.style.transform = baseTransform;
      overlay.style.transform = "";
    }
  }

  function frame(now) {
    const dt = Math.min((now - last) / 1000 || 0.016, 0.05);
    last = now;
    update(dt);
    applyShake();
    render();
    raf = requestAnimationFrame(frame);
  }

  /* ------------------------------------------------------------
     Init
     ------------------------------------------------------------ */
  function syncSize() {
    if (!gameCanvas || !overlay || !container) return;
    const cr = container.getBoundingClientRect();
    const r = gameCanvas.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return;
    overlay.style.left = (r.left - cr.left) + "px";
    overlay.style.top = (r.top - cr.top) + "px";
    overlay.style.width = r.width + "px";
    overlay.style.height = r.height + "px";
    const cs = getComputedStyle(gameCanvas);
    overlay.style.borderRadius = cs.borderRadius;
    if (overlay.width !== gameCanvas.width) overlay.width = gameCanvas.width;
    if (overlay.height !== gameCanvas.height) overlay.height = gameCanvas.height;
  }

  function attach() {
    container = document.getElementById("canvas-container");
    gameCanvas = document.getElementById("gameCanvas");
    if (!gameCanvas && container) {
      // Tiny Wheels creates its canvas dynamically.
      gameCanvas = container.querySelector("canvas");
    }
    if (!container || !gameCanvas) return false;

    overlay = document.getElementById("mp-fx-canvas");
    if (!overlay) {
      overlay = document.createElement("canvas");
      overlay.id = "mp-fx-canvas";
      overlay.setAttribute("aria-hidden", "true");
      container.appendChild(overlay);
    }
    octx = overlay.getContext("2d");
    baseTransform = gameCanvas.style.transform || "";
    syncSize();

    if (typeof ResizeObserver !== "undefined") {
      try {
        const ro = new ResizeObserver(syncSize);
        ro.observe(gameCanvas);
        ro.observe(container);
      } catch (e) {}
    }
    window.addEventListener("resize", syncSize);
    window.addEventListener("orientationchange", () => setTimeout(syncSize, 250));
    return true;
  }

  function boot() {
    const meta = document.querySelector('meta[name="motuplay:game-id"]');
    if (meta && meta.content) document.documentElement.setAttribute("data-game", meta.content);

    if (attach()) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
      // Tiny Wheels canvas can be replaced on resize; re-sync periodically.
      setInterval(syncSize, 1200);
      return;
    }
    // Canvas not ready yet (dynamic renderer) — retry briefly.
    let tries = 0;
    const retry = setInterval(() => {
      tries++;
      if (attach()) {
        clearInterval(retry);
        last = performance.now();
        raf = requestAnimationFrame(frame);
        setInterval(syncSize, 1200);
      } else if (tries > 120) {
        clearInterval(retry);
      }
    }, 100);
  }

  M.init = boot;
  M.resize = syncSize;
  M.state = state;

  window.MPFX = M;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
