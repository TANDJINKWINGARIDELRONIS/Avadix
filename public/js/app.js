/**
 * GAMEZONE — app.js
 * Navigation SPA légère, particules canvas, gestion du pseudo, scores locaux
 */

// ===================== NAVIGATION SPA =====================
const router = {
  current: 'home',

  /** Navigue vers une page */
  goto(pageId) {
    // Désactiver page courante
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

    const page = document.getElementById(`page-${pageId}`);
    if (!page) return;

    page.classList.add('active');
    this.current = pageId;

    // Mettre à jour les liens nav actifs
    document.querySelectorAll(`[data-page="${pageId}"]`).forEach(el => {
      if (el.classList.contains('nav-link')) el.classList.add('active');
    });

    // Scroll en haut
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Fermer sidebar
    closeSidebar();

    // Callbacks de page
    if (pageId === 'home')    onHomeLoad();
    if (pageId === 'morpion') window.morpionInit?.();
    if (pageId === 'profil')  onProfilLoad();
  }
};

// Déléguer tous les clics data-page
document.addEventListener('click', (e) => {
  const target = e.target.closest('[data-page]');
  if (!target) return;
  const page = target.dataset.page;
  if (page) {
    e.preventDefault();
    router.goto(page);
  }
});

// ===================== SIDEBAR MOBILE =====================
const burgerBtn = document.getElementById('burger-btn');
const sidebar   = document.getElementById('sidebar');
const overlay   = document.getElementById('sidebar-overlay');
const closeSidebarBtn = document.getElementById('sidebar-close');

function openSidebar()  { sidebar.classList.add('open'); overlay.classList.add('visible'); }
function closeSidebar() { sidebar.classList.remove('open'); overlay.classList.remove('visible'); }

burgerBtn.addEventListener('click', openSidebar);
closeSidebarBtn.addEventListener('click', closeSidebar);
overlay.addEventListener('click', closeSidebar);

// ===================== PSEUDO =====================
const PSEUDO_KEY = 'gz_pseudo';

function getPseudo() {
  return localStorage.getItem(PSEUDO_KEY) || '';
}

function setPseudo(pseudo) {
  pseudo = pseudo.trim().slice(0, 20);
  if (!pseudo) return false;
  localStorage.setItem(PSEUDO_KEY, pseudo);
  updateHeaderPseudo(pseudo);
  return true;
}

function updateHeaderPseudo(pseudo) {
  const el = document.getElementById('header-pseudo');
  if (el) el.textContent = pseudo || 'Invité';
}

// Modal pseudo au premier lancement
function checkPseudo() {
  const modal = document.getElementById('pseudo-modal');
  const pseudo = getPseudo();

  if (!pseudo) {
    modal.classList.remove('hidden');
    document.getElementById('modal-pseudo-input').focus();
  } else {
    updateHeaderPseudo(pseudo);
  }
}

document.getElementById('modal-pseudo-confirm').addEventListener('click', () => {
  const input = document.getElementById('modal-pseudo-input');
  if (setPseudo(input.value)) {
    document.getElementById('pseudo-modal').classList.add('hidden');
    showToast(`Bienvenue, ${getPseudo()} ! 🎮`, 'success');
    savePlayerToServer();
  } else {
    input.style.borderColor = 'var(--danger)';
    setTimeout(() => { input.style.borderColor = ''; }, 1500);
  }
});

document.getElementById('modal-pseudo-input').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') document.getElementById('modal-pseudo-confirm').click();
});

document.getElementById('btn-pseudo-setup').addEventListener('click', () => {
  document.getElementById('pseudo-modal').classList.remove('hidden');
  document.getElementById('modal-pseudo-input').value = getPseudo();
  document.getElementById('modal-pseudo-input').focus();
});

// ===================== SCORES LOCAUX =====================
const SCORES_KEY = 'gz_scores';

function getAllScores() {
  try {
    return JSON.parse(localStorage.getItem(SCORES_KEY)) || [];
  } catch { return []; }
}

function saveScore(game, score, details = '') {
  const scores = getAllScores();
  scores.unshift({
    game,
    score,
    details,
    pseudo: getPseudo() || 'Invité',
    date: new Date().toLocaleDateString('fr-FR'),
    ts: Date.now()
  });
  // Garder max 100 entrées
  localStorage.setItem(SCORES_KEY, JSON.stringify(scores.slice(0, 100)));
  updateStatScores();

  // Envoi API si disponible
  sendScoreToServer(game, score, details);
}

function getLeaderboard(game) {
  const all = getAllScores().filter(s => s.game === game);
  // Regrouper par pseudo, garder meilleur score
  const byPseudo = {};
  all.forEach(s => {
    if (!byPseudo[s.pseudo] || byPseudo[s.pseudo].score < s.score) {
      byPseudo[s.pseudo] = s;
    }
  });
  return Object.values(byPseudo)
    .sort((a, b) => b.score - a.score)
    .slice(0, 10);
}

// ===================== HOME PAGE =====================
function onHomeLoad() {
  updateStatScores();
  loadLeaderboard('morpion');
}

function updateStatScores() {
  const el = document.getElementById('stat-scores');
  if (el) el.textContent = getAllScores().length;
}

// Leaderboard tabs
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    loadLeaderboard(btn.dataset.game);
  });
});

function loadLeaderboard(game) {
  const tbody = document.getElementById('leaderboard-body');
  if (!tbody) return;
  const scores = getLeaderboard(game);
  const medals = ['🥇', '🥈', '🥉'];

  if (!scores.length) {
    tbody.innerHTML = `<tr><td colspan="4" class="empty-state">Aucun score pour ce jeu. Soyez le premier !</td></tr>`;
    return;
  }
  tbody.innerHTML = scores.map((s, i) => `
    <tr>
      <td>${medals[i] || (i + 1)}</td>
      <td>${escapeHtml(s.pseudo)}</td>
      <td style="color:var(--blue-neon);font-weight:700;">${s.score}</td>
      <td style="color:var(--text-muted);font-size:0.85rem;">${s.date}</td>
    </tr>
  `).join('');
}

// ===================== PROFIL PAGE =====================
function onProfilLoad() {
  const pseudo = getPseudo();
  document.getElementById('profil-pseudo-display').textContent = pseudo || 'Joueur';
  document.getElementById('profil-pseudo-input').value = pseudo;

  // Stats par jeu
  const games = { morpion: 'pstat-morpion', capoucap: 'pstat-cap', quiz: 'pstat-quiz', logique: 'pstat-logique' };
  Object.entries(games).forEach(([game, elId]) => {
    const scores = getAllScores().filter(s => s.game === game);
    const best = scores.length ? Math.max(...scores.map(s => s.score)) : null;
    const el = document.getElementById(elId);
    if (el) el.textContent = best !== null ? `Meilleur: ${best} pts` : '—';
  });

  // Historique
  const history = getAllScores().slice(0, 10);
  const listEl = document.getElementById('profil-history-list');
  if (!listEl) return;
  if (!history.length) {
    listEl.innerHTML = '<p class="empty-state">Aucune partie jouée pour l\'instant.</p>';
    return;
  }
  const gameNames = { morpion: '⬡ Morpion', capoucap: '🎯 Cap ou Pas Cap', quiz: '🧠 Quiz', logique: '🔢 Logique' };
  listEl.innerHTML = history.map(s => `
    <div class="history-item">
      <span>${gameNames[s.game] || s.game}</span>
      <div style="display:flex;gap:8px;align-items:center;">
        <span style="color:var(--blue-neon);font-weight:700;">${s.score} pts</span>
        <span style="color:var(--text-muted);font-size:0.8rem;">${s.date}</span>
      </div>
    </div>
  `).join('');
}

// Sauvegarder pseudo depuis profil
document.getElementById('profil-save-btn').addEventListener('click', () => {
  const input = document.getElementById('profil-pseudo-input');
  if (setPseudo(input.value)) {
    document.getElementById('profil-pseudo-display').textContent = input.value.trim();
    showToast('Pseudo mis à jour !', 'success');
  }
});

// ===================== TOASTS =====================
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => { toast.remove(); }, 3000);
}

// Exposer globalement
window.showToast = showToast;
window.saveScore = saveScore;
window.getPseudo = getPseudo;
window.getLeaderboard = getLeaderboard;

// ===================== PARTICULES CANVAS =====================
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  const ctx    = canvas.getContext('2d');
  let particles = [];
  let animId;

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticles() {
    const count = Math.floor(window.innerWidth / 20);
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x:   Math.random() * canvas.width,
        y:   Math.random() * canvas.height,
        vx:  (Math.random() - 0.5) * 0.3,
        vy:  (Math.random() - 0.5) * 0.3,
        r:   Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.4 + 0.1
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 150, 255, ${p.alpha})`;
      ctx.fill();

      // Connexions proches
      particles.forEach(p2 => {
        const dx = p.x - p2.x, dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100 && dist > 0) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(0, 100, 255, ${0.06 * (1 - dist / 100)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      });

      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;
    });
    animId = requestAnimationFrame(draw);
  }

  window.addEventListener('resize', () => {
    resize();
    createParticles();
  });

  resize();
  createParticles();
  draw();
})();

// ===================== API BACKEND =====================
const API_BASE = '/api';

async function savePlayerToServer() {
  try {
    await fetch(`${API_BASE}/players`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pseudo: getPseudo() })
    });
  } catch { /* silencieux si backend absent */ }
}

async function sendScoreToServer(game, score, details) {
  try {
    await fetch(`${API_BASE}/scores`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pseudo: getPseudo(), game, score, details })
    });
  } catch { /* silencieux */ }
}

// ===================== UTILITAIRES =====================
function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

window.escapeHtml = escapeHtml;

// ===================== INIT =====================
checkPseudo();
router.goto('home');
