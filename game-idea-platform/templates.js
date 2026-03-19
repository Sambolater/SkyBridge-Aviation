/* ============================================
   GameForge Templates - Pre-built game types
   ============================================ */

const GameTemplates = {

  // ========== SPACE SHOOTER ==========
  shooter: {
    name: 'Space Shooter',
    controls: 'Arrow keys to move, Space to shoot',
    init(engine) {
      const colors = engine.getThemeColors();
      const diff = engine.getDifficultyMultiplier();

      const state = {
        player: { x: engine.width / 2 - 20, y: engine.height - 60, w: 40, h: 30, speed: 300 },
        bullets: [],
        enemies: [],
        powerups: [],
        shootCooldown: 0,
        spawnTimer: 0,
        spawnRate: 1.5 / diff,
        enemySpeed: 80 * diff,
        bulletSpeed: 400,
        powerupTimer: 0,
        rapidFire: false,
        rapidFireTimer: 0
      };

      function update(dt, eng) {
        const p = state.player;

        // Player movement
        if (eng.keys['ArrowLeft'] && p.x > 0) p.x -= p.speed * dt;
        if (eng.keys['ArrowRight'] && p.x + p.w < eng.width) p.x += p.speed * dt;
        if (eng.keys['ArrowUp'] && p.y > 0) p.y -= p.speed * dt;
        if (eng.keys['ArrowDown'] && p.y + p.h < eng.height) p.y += p.speed * dt;

        // Shooting
        state.shootCooldown -= dt;
        const fireRate = state.rapidFire ? 0.08 : 0.25;
        if (eng.keys[' '] && state.shootCooldown <= 0) {
          state.bullets.push({ x: p.x + p.w / 2 - 2, y: p.y, w: 4, h: 12 });
          state.shootCooldown = fireRate;
        }

        // Bullets
        for (let i = state.bullets.length - 1; i >= 0; i--) {
          state.bullets[i].y -= state.bulletSpeed * dt;
          if (state.bullets[i].y < -20) state.bullets.splice(i, 1);
        }

        // Spawn enemies
        state.spawnTimer -= dt;
        if (state.spawnTimer <= 0) {
          const ew = 25 + Math.random() * 20;
          state.enemies.push({
            x: Math.random() * (eng.width - ew), y: -30,
            w: ew, h: ew,
            speed: state.enemySpeed * (0.7 + Math.random() * 0.6),
            hp: eng.level >= 3 ? 2 : 1
          });
          state.spawnTimer = state.spawnRate;
        }

        // Enemies
        for (let i = state.enemies.length - 1; i >= 0; i--) {
          state.enemies[i].y += state.enemies[i].speed * dt;
          if (state.enemies[i].y > eng.height + 30) {
            state.enemies.splice(i, 1);
            continue;
          }

          // Bullet-enemy collision
          for (let j = state.bullets.length - 1; j >= 0; j--) {
            if (eng.rectCollision(state.bullets[j], state.enemies[i])) {
              state.enemies[i].hp--;
              state.bullets.splice(j, 1);
              if (state.enemies[i].hp <= 0) {
                eng.spawnParticles(
                  state.enemies[i].x + state.enemies[i].w / 2,
                  state.enemies[i].y + state.enemies[i].h / 2,
                  12, colors.secondary, 150
                );
                eng.score += 10;
                state.enemies.splice(i, 1);
              }
              break;
            }
          }
        }

        // Player-enemy collision
        for (const e of state.enemies) {
          if (eng.rectCollision(p, e)) {
            eng.lives--;
            eng.spawnParticles(p.x + p.w / 2, p.y + p.h / 2, 20, colors.accent, 200);
            state.enemies.length = 0;
            p.x = eng.width / 2 - 20;
            p.y = eng.height - 60;
            if (eng.lives <= 0) eng.gameOver();
            break;
          }
        }

        // Powerups
        state.powerupTimer -= dt;
        if (state.powerupTimer <= 0) {
          state.powerups.push({
            x: Math.random() * (eng.width - 20), y: -20, w: 20, h: 20, speed: 60
          });
          state.powerupTimer = 8 + Math.random() * 5;
        }
        for (let i = state.powerups.length - 1; i >= 0; i--) {
          state.powerups[i].y += state.powerups[i].speed * dt;
          if (eng.rectCollision(p, state.powerups[i])) {
            state.rapidFire = true;
            state.rapidFireTimer = 4;
            eng.spawnParticles(state.powerups[i].x + 10, state.powerups[i].y + 10, 8, colors.powerup, 100);
            state.powerups.splice(i, 1);
          } else if (state.powerups[i].y > eng.height) {
            state.powerups.splice(i, 1);
          }
        }

        if (state.rapidFire) {
          state.rapidFireTimer -= dt;
          if (state.rapidFireTimer <= 0) state.rapidFire = false;
        }

        // Level up
        if (eng.score >= eng.level * 100) {
          eng.level++;
          state.spawnRate *= 0.85;
          state.enemySpeed *= 1.1;
        }
      }

      function render(ctx, eng) {
        // Player ship
        const p = state.player;
        ctx.fillStyle = state.rapidFire ? colors.powerup : colors.primary;
        ctx.shadowColor = state.rapidFire ? colors.powerup : colors.primary;
        ctx.shadowBlur = 15;
        ctx.beginPath();
        ctx.moveTo(p.x + p.w / 2, p.y);
        ctx.lineTo(p.x, p.y + p.h);
        ctx.lineTo(p.x + p.w, p.y + p.h);
        ctx.closePath();
        ctx.fill();
        ctx.shadowBlur = 0;

        // Bullets
        ctx.fillStyle = colors.accent;
        ctx.shadowColor = colors.accent;
        ctx.shadowBlur = 8;
        for (const b of state.bullets) {
          ctx.fillRect(b.x, b.y, b.w, b.h);
        }
        ctx.shadowBlur = 0;

        // Enemies
        for (const e of state.enemies) {
          ctx.fillStyle = e.hp > 1 ? colors.obstacle : colors.secondary;
          ctx.shadowColor = colors.secondary;
          ctx.shadowBlur = 8;
          ctx.fillRect(e.x, e.y, e.w, e.h);
          ctx.shadowBlur = 0;
        }

        // Powerups
        ctx.fillStyle = colors.powerup;
        ctx.shadowColor = colors.powerup;
        ctx.shadowBlur = 12;
        for (const pw of state.powerups) {
          ctx.beginPath();
          ctx.arc(pw.x + 10, pw.y + 10, 10, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.shadowBlur = 0;
      }

      engine.start(update, render);
    }
  },

  // ========== PLATFORMER ==========
  platformer: {
    name: 'Platformer',
    controls: 'Arrow keys to move, Up/Space to jump',
    init(engine) {
      const colors = engine.getThemeColors();
      const diff = engine.getDifficultyMultiplier();

      const GRAVITY = 800;
      const JUMP_FORCE = -380;
      const state = {
        player: { x: 50, y: 300, w: 28, h: 28, vx: 0, vy: 0, grounded: false, speed: 220 },
        platforms: [],
        coins: [],
        hazards: [],
        cameraX: 0,
        levelLength: 3000 + engine.level * 500,
        coinCount: 0,
        totalCoins: 0
      };

      // Generate level
      let px = 0;
      const platGap = 100 / diff;
      while (px < state.levelLength) {
        const pw = 80 + Math.random() * 150;
        const py = 250 + Math.random() * 200;
        state.platforms.push({ x: px, y: py, w: pw, h: 14 });

        // Coins above platforms
        if (Math.random() > 0.3) {
          const coinCount = 1 + Math.floor(Math.random() * 3);
          for (let c = 0; c < coinCount; c++) {
            state.coins.push({ x: px + 20 + c * 25, y: py - 40, r: 8, collected: false });
            state.totalCoins++;
          }
        }

        // Hazards on some platforms
        if (Math.random() > 0.7 && px > 200) {
          state.hazards.push({ x: px + pw / 2 - 8, y: py - 16, w: 16, h: 16 });
        }

        px += pw + platGap + Math.random() * 80;
      }

      // Floor start
      state.platforms.unshift({ x: -50, y: 430, w: 300, h: 14 });
      // Goal
      state.goal = { x: state.levelLength - 50, y: 200, w: 30, h: 60 };

      function update(dt, eng) {
        const p = state.player;

        // Horizontal movement
        p.vx = 0;
        if (eng.keys['ArrowLeft']) p.vx = -p.speed;
        if (eng.keys['ArrowRight']) p.vx = p.speed;

        // Jump
        if ((eng.keys['ArrowUp'] || eng.keys[' ']) && p.grounded) {
          p.vy = JUMP_FORCE;
          p.grounded = false;
        }

        // Physics
        p.vy += GRAVITY * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        // Platform collision
        p.grounded = false;
        for (const plat of state.platforms) {
          if (p.x + p.w > plat.x && p.x < plat.x + plat.w &&
              p.y + p.h >= plat.y && p.y + p.h <= plat.y + 20 && p.vy >= 0) {
            p.y = plat.y - p.h;
            p.vy = 0;
            p.grounded = true;
          }
        }

        // Fall death
        if (p.y > eng.height + 50) {
          eng.lives--;
          if (eng.lives <= 0) { eng.gameOver(); return; }
          p.x = 50; p.y = 300; p.vx = 0; p.vy = 0;
          state.cameraX = 0;
        }

        // Coins
        for (const coin of state.coins) {
          if (!coin.collected) {
            const dx = (p.x + p.w / 2) - coin.x;
            const dy = (p.y + p.h / 2) - coin.y;
            if (Math.sqrt(dx * dx + dy * dy) < coin.r + 15) {
              coin.collected = true;
              state.coinCount++;
              eng.score += 25;
              eng.spawnParticles(coin.x, coin.y, 6, colors.powerup, 80);
            }
          }
        }

        // Hazards
        for (const h of state.hazards) {
          if (eng.rectCollision(p, h)) {
            eng.lives--;
            eng.spawnParticles(p.x + p.w / 2, p.y + p.h / 2, 15, colors.obstacle, 150);
            if (eng.lives <= 0) { eng.gameOver(); return; }
            p.x = 50; p.y = 300; p.vx = 0; p.vy = 0;
            state.cameraX = 0;
          }
        }

        // Goal
        if (eng.rectCollision(p, state.goal)) {
          eng.score += state.coinCount * 50;
          eng.win();
        }

        // Camera
        const targetCam = p.x - eng.width / 3;
        state.cameraX += (targetCam - state.cameraX) * 3 * dt;
        if (state.cameraX < 0) state.cameraX = 0;
      }

      function render(ctx, eng) {
        const cam = state.cameraX;

        // Platforms
        for (const plat of state.platforms) {
          if (plat.x + plat.w - cam < -50 || plat.x - cam > eng.width + 50) continue;
          eng.drawGlowRect(plat.x - cam, plat.y, plat.w, plat.h, colors.primary, 6);
        }

        // Coins
        for (const coin of state.coins) {
          if (coin.collected) continue;
          if (coin.x - cam < -20 || coin.x - cam > eng.width + 20) continue;
          eng.drawGlowCircle(coin.x - cam, coin.y, coin.r, colors.powerup, 10);
        }

        // Hazards
        ctx.fillStyle = colors.obstacle;
        for (const h of state.hazards) {
          if (h.x - cam < -20 || h.x - cam > eng.width + 20) continue;
          ctx.save();
          ctx.translate(h.x - cam + h.w / 2, h.y + h.h / 2);
          ctx.rotate(Math.PI / 4);
          ctx.shadowColor = colors.obstacle;
          ctx.shadowBlur = 8;
          ctx.fillRect(-h.w / 2, -h.h / 2, h.w, h.h);
          ctx.shadowBlur = 0;
          ctx.restore();
        }

        // Goal
        eng.drawGlowRect(state.goal.x - cam, state.goal.y, state.goal.w, state.goal.h, colors.powerup, 15);
        eng.drawText('GOAL', state.goal.x - cam + state.goal.w / 2, state.goal.y - 10, 14, colors.powerup);

        // Player
        const p = state.player;
        eng.drawGlowRect(p.x - cam, p.y, p.w, p.h, colors.entity, 12);

        // HUD
        eng.drawText(`Coins: ${state.coinCount}/${state.totalCoins}`, eng.width - 80, 30, 16, colors.text);
      }

      engine.start(update, render);
    }
  },

  // ========== DODGE GAME ==========
  dodge: {
    name: 'Dodge Arena',
    controls: 'Arrow keys to dodge falling objects',
    init(engine) {
      const colors = engine.getThemeColors();
      const diff = engine.getDifficultyMultiplier();

      const state = {
        player: { x: engine.width / 2 - 15, y: engine.height - 50, w: 30, h: 30, speed: 280 },
        obstacles: [],
        pickups: [],
        spawnTimer: 0,
        spawnRate: 0.8 / diff,
        obstacleSpeed: 150 * diff,
        survivalTime: 0,
        pickupTimer: 3,
        shield: false,
        shieldTimer: 0
      };

      function update(dt, eng) {
        const p = state.player;
        state.survivalTime += dt;

        // Movement
        if (eng.keys['ArrowLeft'] && p.x > 0) p.x -= p.speed * dt;
        if (eng.keys['ArrowRight'] && p.x + p.w < eng.width) p.x += p.speed * dt;
        if (eng.keys['ArrowUp'] && p.y > eng.height / 2) p.y -= p.speed * dt;
        if (eng.keys['ArrowDown'] && p.y + p.h < eng.height) p.y += p.speed * dt;

        // Spawn obstacles
        state.spawnTimer -= dt;
        if (state.spawnTimer <= 0) {
          const size = 15 + Math.random() * 25;
          state.obstacles.push({
            x: Math.random() * (eng.width - size), y: -size,
            w: size, h: size,
            speed: state.obstacleSpeed * (0.6 + Math.random() * 0.8),
            rotation: 0, rotSpeed: (Math.random() - 0.5) * 5
          });
          state.spawnTimer = state.spawnRate;
        }

        // Obstacles
        for (let i = state.obstacles.length - 1; i >= 0; i--) {
          const o = state.obstacles[i];
          o.y += o.speed * dt;
          o.rotation += o.rotSpeed * dt;

          if (o.y > eng.height + 30) {
            state.obstacles.splice(i, 1);
            eng.score += 1;
            continue;
          }

          if (eng.rectCollision(p, o)) {
            if (state.shield) {
              state.shield = false;
              eng.spawnParticles(o.x + o.w / 2, o.y + o.h / 2, 10, colors.powerup, 120);
              state.obstacles.splice(i, 1);
            } else {
              eng.lives--;
              eng.spawnParticles(p.x + p.w / 2, p.y + p.h / 2, 20, colors.obstacle, 200);
              if (eng.lives <= 0) { eng.gameOver(); return; }
              state.obstacles.length = 0;
            }
          }
        }

        // Shield pickups
        state.pickupTimer -= dt;
        if (state.pickupTimer <= 0 && !state.shield) {
          state.pickups.push({
            x: Math.random() * (eng.width - 20), y: -20, w: 20, h: 20, speed: 50
          });
          state.pickupTimer = 10 + Math.random() * 5;
        }
        for (let i = state.pickups.length - 1; i >= 0; i--) {
          state.pickups[i].y += state.pickups[i].speed * dt;
          if (eng.rectCollision(p, state.pickups[i])) {
            state.shield = true;
            state.shieldTimer = 5;
            eng.spawnParticles(state.pickups[i].x + 10, state.pickups[i].y + 10, 8, colors.powerup, 100);
            state.pickups.splice(i, 1);
          } else if (state.pickups[i].y > eng.height) {
            state.pickups.splice(i, 1);
          }
        }

        if (state.shield) {
          state.shieldTimer -= dt;
          if (state.shieldTimer <= 0) state.shield = false;
        }

        // Difficulty ramp
        if (Math.floor(state.survivalTime) % 10 === 0 && state.survivalTime > 1) {
          eng.level = 1 + Math.floor(state.survivalTime / 15);
        }
        state.obstacleSpeed = (150 + state.survivalTime * 3) * diff;
        state.spawnRate = Math.max(0.15, (0.8 - state.survivalTime * 0.01) / diff);
      }

      function render(ctx, eng) {
        const p = state.player;

        // Player
        eng.drawGlowRect(p.x, p.y, p.w, p.h, state.shield ? colors.powerup : colors.entity, 12);

        // Shield indicator
        if (state.shield) {
          ctx.strokeStyle = colors.powerup;
          ctx.lineWidth = 2;
          ctx.shadowColor = colors.powerup;
          ctx.shadowBlur = 15;
          ctx.beginPath();
          ctx.arc(p.x + p.w / 2, p.y + p.h / 2, 25, 0, Math.PI * 2);
          ctx.stroke();
          ctx.shadowBlur = 0;
        }

        // Obstacles
        for (const o of state.obstacles) {
          ctx.save();
          ctx.translate(o.x + o.w / 2, o.y + o.h / 2);
          ctx.rotate(o.rotation);
          ctx.fillStyle = colors.obstacle;
          ctx.shadowColor = colors.obstacle;
          ctx.shadowBlur = 6;
          ctx.fillRect(-o.w / 2, -o.h / 2, o.w, o.h);
          ctx.shadowBlur = 0;
          ctx.restore();
        }

        // Pickups
        for (const pk of state.pickups) {
          eng.drawGlowCircle(pk.x + 10, pk.y + 10, 10, colors.powerup, 12);
        }

        // Survival time
        eng.drawText(`Time: ${Math.floor(state.survivalTime)}s`, eng.width / 2, 30, 18, colors.text);
      }

      engine.start(update, render);
    }
  },

  // ========== BREAKOUT ==========
  breakout: {
    name: 'Breakout',
    controls: 'Arrow keys (or mouse) to move paddle, Space to launch',
    init(engine) {
      const colors = engine.getThemeColors();
      const diff = engine.getDifficultyMultiplier();

      const PADDLE_W = 100 / diff;
      const state = {
        paddle: { x: engine.width / 2 - PADDLE_W / 2, y: engine.height - 35, w: PADDLE_W, h: 12, speed: 350 },
        ball: { x: engine.width / 2, y: engine.height - 50, r: 7, vx: 0, vy: 0, launched: false },
        bricks: [],
        ballSpeed: 280 * diff
      };

      // Generate bricks
      const rows = 5 + Math.floor(engine.level / 2);
      const cols = 10;
      const brickW = (engine.width - 40) / cols;
      const brickH = 18;
      const brickColors = [colors.obstacle, colors.secondary, colors.accent, colors.primary, colors.powerup];

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          state.bricks.push({
            x: 20 + c * brickW, y: 40 + r * (brickH + 4),
            w: brickW - 4, h: brickH,
            color: brickColors[r % brickColors.length],
            hp: r < 2 ? 2 : 1,
            alive: true
          });
        }
      }

      // Mouse control
      engine.canvas.addEventListener('mousemove', (e) => {
        const rect = engine.canvas.getBoundingClientRect();
        state.paddle.x = (e.clientX - rect.left) * (engine.width / rect.width) - state.paddle.w / 2;
        state.paddle.x = Math.max(0, Math.min(engine.width - state.paddle.w, state.paddle.x));
      });

      function update(dt, eng) {
        const pad = state.paddle;
        const ball = state.ball;

        // Paddle keyboard control
        if (eng.keys['ArrowLeft'] && pad.x > 0) pad.x -= pad.speed * dt;
        if (eng.keys['ArrowRight'] && pad.x + pad.w < eng.width) pad.x += pad.speed * dt;

        // Launch ball
        if (!ball.launched) {
          ball.x = pad.x + pad.w / 2;
          ball.y = pad.y - ball.r - 2;
          if (eng.keys[' ']) {
            ball.launched = true;
            ball.vx = (Math.random() - 0.5) * 100;
            ball.vy = -state.ballSpeed;
          }
          return;
        }

        // Ball movement
        ball.x += ball.vx * dt;
        ball.y += ball.vy * dt;

        // Wall bounce
        if (ball.x - ball.r <= 0 || ball.x + ball.r >= eng.width) ball.vx *= -1;
        if (ball.y - ball.r <= 0) ball.vy *= -1;

        // Bottom - lose life
        if (ball.y > eng.height + 20) {
          eng.lives--;
          if (eng.lives <= 0) { eng.gameOver(); return; }
          ball.launched = false;
          ball.vx = 0;
          ball.vy = 0;
        }

        // Paddle bounce
        if (ball.vy > 0 &&
            ball.x > pad.x && ball.x < pad.x + pad.w &&
            ball.y + ball.r >= pad.y && ball.y + ball.r <= pad.y + pad.h + 10) {
          ball.vy = -Math.abs(ball.vy);
          const hitPos = (ball.x - pad.x) / pad.w - 0.5;
          ball.vx = hitPos * state.ballSpeed * 1.5;
          eng.spawnParticles(ball.x, ball.y, 4, colors.primary, 60);
        }

        // Brick collision
        for (const brick of state.bricks) {
          if (!brick.alive) continue;
          if (ball.x + ball.r > brick.x && ball.x - ball.r < brick.x + brick.w &&
              ball.y + ball.r > brick.y && ball.y - ball.r < brick.y + brick.h) {
            brick.hp--;
            if (brick.hp <= 0) {
              brick.alive = false;
              eng.score += 10;
              eng.spawnParticles(brick.x + brick.w / 2, brick.y + brick.h / 2, 8, brick.color, 100);
            }

            // Bounce direction
            const overlapLeft = (ball.x + ball.r) - brick.x;
            const overlapRight = (brick.x + brick.w) - (ball.x - ball.r);
            const overlapTop = (ball.y + ball.r) - brick.y;
            const overlapBottom = (brick.y + brick.h) - (ball.y - ball.r);
            const minOverlap = Math.min(overlapLeft, overlapRight, overlapTop, overlapBottom);

            if (minOverlap === overlapLeft || minOverlap === overlapRight) {
              ball.vx *= -1;
            } else {
              ball.vy *= -1;
            }
            break;
          }
        }

        // Win check
        if (state.bricks.every(b => !b.alive)) {
          eng.win();
        }
      }

      function render(ctx, eng) {
        // Bricks
        for (const brick of state.bricks) {
          if (!brick.alive) continue;
          const alpha = brick.hp > 1 ? 1 : 0.8;
          ctx.globalAlpha = alpha;
          eng.drawGlowRect(brick.x, brick.y, brick.w, brick.h, brick.color, 4);
          ctx.globalAlpha = 1;
        }

        // Paddle
        eng.drawGlowRect(state.paddle.x, state.paddle.y, state.paddle.w, state.paddle.h, colors.primary, 10);

        // Ball
        eng.drawGlowCircle(state.ball.x, state.ball.y, state.ball.r, colors.accent, 12);

        // Launch hint
        if (!state.ball.launched) {
          eng.drawText('Press SPACE to launch', eng.width / 2, eng.height / 2, 20, colors.text);
        }
      }

      engine.start(update, render);
    }
  }
};
