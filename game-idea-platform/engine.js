/* ============================================
   GameForge Engine - Core game loop & rendering
   ============================================ */

class GameEngine {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext('2d');
    this.width = this.canvas.width;
    this.height = this.canvas.height;
    this.keys = {};
    this.running = false;
    this.paused = false;
    this.score = 0;
    this.lives = 3;
    this.level = 1;
    this.entities = [];
    this.particles = [];
    this.lastTime = 0;
    this.gameOverCallback = null;
    this.winCallback = null;
    this.theme = 'neon';
    this.difficulty = 'medium';

    this._bindInput();
  }

  _bindInput() {
    window.addEventListener('keydown', (e) => {
      this.keys[e.key] = true;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }
    });
    window.addEventListener('keyup', (e) => {
      this.keys[e.key] = false;
    });
  }

  start(updateFn, renderFn) {
    this.running = true;
    this.paused = false;
    this.updateFn = updateFn;
    this.renderFn = renderFn;
    this.lastTime = performance.now();
    this._loop();
  }

  stop() {
    this.running = false;
  }

  _loop() {
    if (!this.running) return;
    const now = performance.now();
    const dt = Math.min((now - this.lastTime) / 1000, 0.05);
    this.lastTime = now;

    if (!this.paused) {
      this.updateFn(dt, this);
      this._updateParticles(dt);
    }

    this.ctx.clearRect(0, 0, this.width, this.height);
    this._drawBackground();
    this.renderFn(this.ctx, this);
    this._renderParticles();

    this._updateHUD();

    requestAnimationFrame(() => this._loop());
  }

  _drawBackground() {
    const ctx = this.ctx;
    const colors = this.getThemeColors();

    const grad = ctx.createLinearGradient(0, 0, 0, this.height);
    grad.addColorStop(0, colors.bgTop);
    grad.addColorStop(1, colors.bgBottom);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, this.width, this.height);
  }

  getThemeColors() {
    const themes = {
      neon: {
        bgTop: '#0a001a', bgBottom: '#1a0033',
        primary: '#a78bfa', secondary: '#f472b6',
        accent: '#7c3aed', particle: '#c084fc',
        entity: '#e879f9', text: '#e2e8f0',
        obstacle: '#ef4444', powerup: '#10b981'
      },
      retro: {
        bgTop: '#1a1c2c', bgBottom: '#333c57',
        primary: '#41a6f6', secondary: '#f7a41d',
        accent: '#73eff7', particle: '#f7a41d',
        entity: '#41a6f6', text: '#f4f4f4',
        obstacle: '#ef7d57', powerup: '#38b764'
      },
      minimal: {
        bgTop: '#f8fafc', bgBottom: '#e2e8f0',
        primary: '#1e293b', secondary: '#64748b',
        accent: '#3b82f6', particle: '#94a3b8',
        entity: '#1e293b', text: '#1e293b',
        obstacle: '#dc2626', powerup: '#16a34a'
      },
      nature: {
        bgTop: '#064e3b', bgBottom: '#022c22',
        primary: '#6ee7b7', secondary: '#fbbf24',
        accent: '#34d399', particle: '#a7f3d0',
        entity: '#6ee7b7', text: '#ecfdf5',
        obstacle: '#f87171', powerup: '#fbbf24'
      }
    };
    return themes[this.theme] || themes.neon;
  }

  getDifficultyMultiplier() {
    return { easy: 0.7, medium: 1.0, hard: 1.4 }[this.difficulty] || 1.0;
  }

  spawnParticles(x, y, count, color, speed) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const spd = (Math.random() * 0.5 + 0.5) * (speed || 100);
      this.particles.push({
        x, y,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd,
        life: 1.0,
        decay: 1.5 + Math.random() * 1.5,
        size: 2 + Math.random() * 4,
        color: color || this.getThemeColors().particle
      });
    }
  }

  _updateParticles(dt) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= p.decay * dt;
      if (p.life <= 0) this.particles.splice(i, 1);
    }
  }

  _renderParticles() {
    const ctx = this.ctx;
    for (const p of this.particles) {
      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  _updateHUD() {
    document.getElementById('stat-score').textContent = this.score;
    document.getElementById('stat-lives').textContent = this.lives;
    document.getElementById('stat-level').textContent = this.level;
  }

  gameOver() {
    this.running = false;
    const overlay = document.getElementById('game-overlay');
    overlay.classList.remove('hidden');
    document.getElementById('overlay-title').textContent = 'Game Over';
    document.getElementById('overlay-score').textContent = `Score: ${this.score}`;
    if (this.gameOverCallback) this.gameOverCallback(this.score);
  }

  win() {
    this.running = false;
    const overlay = document.getElementById('game-overlay');
    overlay.classList.remove('hidden');
    document.getElementById('overlay-title').textContent = 'You Win!';
    document.getElementById('overlay-score').textContent = `Final Score: ${this.score}`;
    if (this.winCallback) this.winCallback(this.score);
  }

  rectCollision(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x &&
           a.y < b.y + b.h && a.y + a.h > b.y;
  }

  circleCollision(a, b) {
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    return dist < a.r + b.r;
  }

  drawText(text, x, y, size, color, align) {
    this.ctx.fillStyle = color || this.getThemeColors().text;
    this.ctx.font = `bold ${size || 16}px 'Segoe UI', system-ui, sans-serif`;
    this.ctx.textAlign = align || 'center';
    this.ctx.fillText(text, x, y);
  }

  drawGlowRect(x, y, w, h, color, glowSize) {
    const ctx = this.ctx;
    ctx.shadowColor = color;
    ctx.shadowBlur = glowSize || 10;
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
    ctx.shadowBlur = 0;
  }

  drawGlowCircle(x, y, r, color, glowSize) {
    const ctx = this.ctx;
    ctx.shadowColor = color;
    ctx.shadowBlur = glowSize || 10;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
  }
}
