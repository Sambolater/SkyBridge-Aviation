/* ============================================
   GameForge App - Idea parsing & generation flow
   ============================================ */

let currentEngine = null;
let currentTemplate = null;
let gameHistory = JSON.parse(localStorage.getItem('gameforge_history') || '[]');

// ===== Idea Classifier =====
function classifyIdea(text) {
  const lower = text.toLowerCase();

  const keywords = {
    shooter: ['shoot', 'shooter', 'space', 'laser', 'bullet', 'alien', 'ship', 'fire', 'blast', 'destroy', 'invader', 'missile', 'gun', 'zap', 'attack', 'defend', 'asteroid', 'galaxy', 'star fighter', 'turret'],
    platformer: ['platform', 'jump', 'climb', 'run', 'mario', 'cat', 'island', 'ledge', 'bounce', 'hop', 'collect', 'coin', 'adventure', 'explore', 'side scroll', 'wall jump', 'floating', 'land on'],
    dodge: ['dodge', 'avoid', 'evade', 'survive', 'falling', 'rain', 'sword', 'meteor', 'duck', 'weave', 'obstacle', 'knight', 'arena', 'stay alive', 'incoming', 'escape'],
    breakout: ['breakout', 'brick', 'paddle', 'pong', 'bounce', 'ball', 'block', 'arkanoid', 'neon brick', 'smash', 'wall break', 'bat']
  };

  let bestMatch = 'shooter';
  let bestScore = 0;

  for (const [type, words] of Object.entries(keywords)) {
    let score = 0;
    for (const word of words) {
      if (lower.includes(word)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = type;
    }
  }

  // If no strong match, pick a random fun one
  if (bestScore === 0) {
    const types = Object.keys(keywords);
    bestMatch = types[Math.floor(Math.random() * types.length)];
  }

  return bestMatch;
}

function generateGameName(idea, type) {
  const words = idea.split(/\s+/).filter(w => w.length > 3);
  const prefixes = {
    shooter: ['Star', 'Cosmic', 'Galactic', 'Laser', 'Plasma'],
    platformer: ['Super', 'Mega', 'Sky', 'Cloud', 'Adventure'],
    dodge: ['Dodge', 'Survive', 'Arena', 'Chaos', 'Storm'],
    breakout: ['Neon', 'Smash', 'Brick', 'Break', 'Power']
  };
  const suffixes = {
    shooter: ['Blaster', 'Strike', 'Wars', 'Command', 'Force'],
    platformer: ['Quest', 'Run', 'Journey', 'Dash', 'World'],
    dodge: ['Mayhem', 'Rush', 'Frenzy', 'Fury', 'Zone'],
    breakout: ['Breaker', 'Crusher', 'Buster', 'Smasher', 'Blast']
  };

  const prefix = prefixes[type][Math.floor(Math.random() * prefixes[type].length)];
  const suffix = suffixes[type][Math.floor(Math.random() * suffixes[type].length)];

  // Try to use a word from the idea
  if (words.length > 0) {
    const ideaWord = words[Math.floor(Math.random() * words.length)];
    const cap = ideaWord.charAt(0).toUpperCase() + ideaWord.slice(1).toLowerCase();
    return `${prefix} ${cap} ${suffix}`;
  }

  return `${prefix} ${suffix}`;
}

// ===== Screen Management =====
function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');
}

// ===== Generation Flow =====
async function startGeneration() {
  const idea = document.getElementById('idea-input').value.trim();
  if (!idea) {
    document.getElementById('idea-input').style.borderColor = '#ef4444';
    setTimeout(() => {
      document.getElementById('idea-input').style.borderColor = '';
    }, 1500);
    return;
  }

  const difficulty = document.getElementById('difficulty-select').value;
  const theme = document.getElementById('theme-select').value;
  const gameType = classifyIdea(idea);
  const gameName = generateGameName(idea, gameType);

  // Show loading
  showScreen('screen-loading');
  await animateLoading();

  // Launch game
  launchGame(gameType, gameName, difficulty, theme, idea);
}

async function animateLoading() {
  const steps = ['step-1', 'step-2', 'step-3', 'step-4', 'step-5'];
  const texts = [
    'Analyzing your idea...',
    'Choosing game engine...',
    'Generating assets...',
    'Assembling game...',
    'Adding final polish...'
  ];
  const fill = document.getElementById('progress-fill');

  for (let i = 0; i < steps.length; i++) {
    document.getElementById('loading-text').textContent = texts[i];
    document.getElementById(steps[i]).classList.add('active');
    if (i > 0) document.getElementById(steps[i - 1]).classList.remove('active');
    if (i > 0) document.getElementById(steps[i - 1]).classList.add('done');
    fill.style.width = `${(i + 1) * 20}%`;
    await sleep(400 + Math.random() * 300);
  }

  document.getElementById(steps[steps.length - 1]).classList.remove('active');
  document.getElementById(steps[steps.length - 1]).classList.add('done');
  fill.style.width = '100%';
  await sleep(300);

  // Reset loading steps for next time
  steps.forEach(s => {
    document.getElementById(s).classList.remove('active', 'done');
  });
  fill.style.width = '0%';
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// ===== Game Launch =====
function launchGame(type, name, difficulty, theme, idea) {
  showScreen('screen-game');

  // Stop previous game
  if (currentEngine) currentEngine.stop();

  // Setup engine
  currentEngine = new GameEngine('game-canvas');
  currentEngine.theme = theme;
  currentEngine.difficulty = difficulty;
  currentEngine.score = 0;
  currentEngine.lives = 3;
  currentEngine.level = 1;

  const template = GameTemplates[type];
  currentTemplate = { type, name, difficulty, theme, idea };

  document.getElementById('game-title').textContent = name;
  document.getElementById('controls-hint').textContent = template.controls;
  document.getElementById('game-overlay').classList.add('hidden');

  // Save to history
  saveToHistory(idea, type, name);

  // Init game
  template.init(currentEngine);

  currentEngine.gameOverCallback = (score) => {
    updateHistoryScore(idea, score);
  };
  currentEngine.winCallback = (score) => {
    updateHistoryScore(idea, score);
  };
}

function restartGame() {
  if (currentTemplate) {
    launchGame(
      currentTemplate.type,
      currentTemplate.name,
      currentTemplate.difficulty,
      currentTemplate.theme,
      currentTemplate.idea
    );
  }
}

function goBack() {
  if (currentEngine) currentEngine.stop();
  showScreen('screen-submit');
}

// ===== History =====
function saveToHistory(idea, type, name) {
  const existing = gameHistory.find(h => h.idea === idea);
  if (!existing) {
    gameHistory.unshift({ idea, type, name, score: 0, date: new Date().toISOString() });
    if (gameHistory.length > 20) gameHistory.pop();
    localStorage.setItem('gameforge_history', JSON.stringify(gameHistory));
    renderHistory();
  }
}

function updateHistoryScore(idea, score) {
  const item = gameHistory.find(h => h.idea === idea);
  if (item && score > item.score) {
    item.score = score;
    localStorage.setItem('gameforge_history', JSON.stringify(gameHistory));
    renderHistory();
  }
}

function renderHistory() {
  const list = document.getElementById('history-list');
  if (gameHistory.length === 0) {
    list.innerHTML = '<p class="empty-state">No games created yet. Be the first!</p>';
    return;
  }
  list.innerHTML = gameHistory.map(h => `
    <div class="history-item" onclick="replayFromHistory('${encodeURIComponent(h.idea)}')">
      <span class="idea-text">${escapeHtml(h.name)} - ${escapeHtml(h.idea)}</span>
      <span class="idea-type">${h.type}${h.score > 0 ? ' | ' + h.score + 'pts' : ''}</span>
    </div>
  `).join('');
}

function replayFromHistory(encodedIdea) {
  const idea = decodeURIComponent(encodedIdea);
  const item = gameHistory.find(h => h.idea === idea);
  if (item) {
    const difficulty = document.getElementById('difficulty-select').value;
    const theme = document.getElementById('theme-select').value;
    launchGame(item.type, item.name, difficulty, theme, item.idea);
  }
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Init history on load
renderHistory();
