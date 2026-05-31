/**
 * GAMEZONE — capoucap.js
 * Jeu Cap ou Pas Cap — défis aléatoires, catégories, système de points
 */

const CapOuPasCap = (() => {

  // ===================== BASE DE DONNÉES DES DÉFIS =====================
  const DEFIS = [
    // --- PHYSIQUE ---
    { id: 1, cat: 'physique', emoji: '💪', points: 15, texte: "Faire 20 pompes d'affilée sans pause.", hint: "Garde le dos bien droit !" },
    { id: 2, cat: 'physique', emoji: '💪', points: 10, texte: "Tenir en équilibre sur un pied pendant 1 minute.", hint: "Fixe un point devant toi." },
    { id: 3, cat: 'physique', emoji: '💪', points: 20, texte: "Faire 50 jumping-jacks sans t'arrêter.", hint: "Rythme constant !" },
    { id: 4, cat: 'physique', emoji: '💪', points: 25, texte: "Tenir la planche (gainage) pendant 2 minutes.", hint: "Respire régulièrement." },
    { id: 5, cat: 'physique', emoji: '💪', points: 10, texte: "Toucher tes orteils sans plier les genoux.", hint: "Étire-toi doucement." },
    { id: 6, cat: 'physique', emoji: '💪', points: 15, texte: "Faire 10 squats en moins de 20 secondes.", hint: "Descends bien bas !" },
    { id: 7, cat: 'physique', emoji: '💪', points: 30, texte: "Faire 5 tractions complètes (si barre disponible).", hint: "Montez menton au-dessus de la barre." },
    { id: 8, cat: 'physique', emoji: '💪', points: 15, texte: "Courir sur place pendant 2 minutes à vitesse maximale.", hint: "Lève bien les genoux !" },
    { id: 9, cat: 'physique', emoji: '💪', points: 10, texte: "Faire 30 secondes de corde à sauter imaginaire.", hint: "Le mouvement compte !" },
    { id: 10, cat: 'physique', emoji: '💪', points: 20, texte: "Tenir en position de chaise (mur) pendant 90 secondes.", hint: "Cuissards niveau bronze !" },

    // --- CRÉATIVITÉ ---
    { id: 11, cat: 'creativite', emoji: '🎨', points: 15, texte: "Dessiner un portrait d'une personne présente en moins de 2 minutes.", hint: "La ressemblance n'est pas obligatoire 😂" },
    { id: 12, cat: 'creativite', emoji: '🎨', points: 10, texte: "Inventer une chanson de 4 lignes sur le thème du chocolat.", hint: "Rimes obligatoires !" },
    { id: 13, cat: 'creativite', emoji: '🎨', points: 20, texte: "Mimer une phrase que les autres doivent deviner — sans parler ni écrire.", hint: "Que du corps !" },
    { id: 14, cat: 'creativite', emoji: '🎨', points: 15, texte: "Improviser un discours de 1 minute sur 'Pourquoi les chats sont supérieurs aux chiens'.", hint: "Conviction totale !" },
    { id: 15, cat: 'creativite', emoji: '🎨', points: 25, texte: "Raconter l'histoire de ta journée comme si c'était un film d'action.", hint: "Effets sonores bienvenus !" },
    { id: 16, cat: 'creativite', emoji: '🎨', points: 10, texte: "Nommer 10 animaux en commençant par la même lettre en 20 secondes.", hint: "Lettre au choix !" },
    { id: 17, cat: 'creativite', emoji: '🎨', points: 20, texte: "Créer un poème de 6 vers sur le thème du jeu vidéo.", hint: "Alexandrins ou haïku, à toi de choisir !" },
    { id: 18, cat: 'creativite', emoji: '🎨', points: 15, texte: "Imiter 3 accents différents (anglais, espagnol, allemand) en disant la même phrase.", hint: "La phrase : 'Je joue à GameZone'" },
    { id: 19, cat: 'creativite', emoji: '🎨', points: 20, texte: "Inventer un mot nouveau et sa définition convaincante.", hint: "Le mot doit sonner comme s'il existait déjà !" },
    { id: 20, cat: 'creativite', emoji: '🎨', points: 25, texte: "Faire une sculpture avec 5 objets de ta poche ou de ton sac.", hint: "Le titre est obligatoire." },

    // --- HUMOUR ---
    { id: 21, cat: 'humour', emoji: '😂', points: 10, texte: "Raconter une blague originale que personne n'a jamais entendue.", hint: "Si elle est nulle, tu gardes quand même les points." },
    { id: 22, cat: 'humour', emoji: '😂', points: 15, texte: "Faire rire quelqu'un en moins de 30 secondes.", hint: "Pas de chatouilles autorisées !" },
    { id: 23, cat: 'humour', emoji: '😂', points: 20, texte: "Faire un commentaire sportif de ce qui se passe dans la pièce.", hint: "Dans le style 'Et là il se lève pour aller aux toilettes...'" },
    { id: 24, cat: 'humour', emoji: '😂', points: 10, texte: "Parler pendant 1 minute en inversant tous les mots de tes phrases.", hint: "Toi difficile c'est que — voilà l'idée." },
    { id: 25, cat: 'humour', emoji: '😂', points: 15, texte: "Faire semblant d'interviewer une plante ou un objet du quotidien.", hint: "Posez-lui des questions sérieuses !" },
    { id: 26, cat: 'humour', emoji: '😂', points: 25, texte: "Jouer une scène de rupture dramatique avec une chaise.", hint: "Les larmes sont un plus." },
    { id: 27, cat: 'humour', emoji: '😂', points: 15, texte: "Expliquer comment faire des pâtes comme si c'était de la chirurgie.", hint: "Terminologie médicale bienvenue." },
    { id: 28, cat: 'humour', emoji: '😂', points: 10, texte: "Dire 'non' à toutes les questions pendant 2 minutes... même si c'est bizarre.", hint: "'T'aimes le soleil ?' — 'Non.'" },
    { id: 29, cat: 'humour', emoji: '😂', points: 20, texte: "Faire une démonstration de produit téléachat pour un objet aléatoire.", hint: "Vendez-le comme si c'était révolutionnaire." },
    { id: 30, cat: 'humour', emoji: '😂', points: 25, texte: "Jouer une scène d'action de film avec des sons entièrement faits avec la bouche.", hint: "BANG ! WHOOSH ! KRRRLZZ !" },

    // --- COURAGE ---
    { id: 31, cat: 'courage', emoji: '🦁', points: 15, texte: "Appeler un ami et lui chanter 'Joyeux Anniversaire' même si c'est pas son anniv.", hint: "Il faut vraiment appeler." },
    { id: 32, cat: 'courage', emoji: '🦁', points: 20, texte: "Complimenter sincèrement 3 personnes différentes en face à face.", hint: "Des vrais compliments, pas juste 't'as de beaux cheveux'." },
    { id: 33, cat: 'courage', emoji: '🦁', points: 30, texte: "Frapper à la porte d'un voisin et lui demander sa recette de cuisine préférée.", hint: "Si tu vis seul, envoie un message à quelqu'un de ta liste de contacts." },
    { id: 34, cat: 'courage', emoji: '🦁', points: 10, texte: "Dire à voix haute quelque chose que tu ne dis jamais d'habitude.", hint: "Quelque chose de positif sur toi-même !" },
    { id: 35, cat: 'courage', emoji: '🦁', points: 25, texte: "Envoyer un message à quelqu'un que tu n'as pas contacté depuis plus de 6 mois.", hint: "Juste pour prendre des nouvelles." },
    { id: 36, cat: 'courage', emoji: '🦁', points: 15, texte: "Admettre une erreur ou une mauvaise habitude que tu as.", hint: "Devant tout le groupe." },
    { id: 37, cat: 'courage', emoji: '🦁', points: 20, texte: "Faire un vœu à voix haute devant tout le monde.", hint: "Quelque chose qui te tient vraiment à cœur." },
    { id: 38, cat: 'courage', emoji: '🦁', points: 25, texte: "Parler pendant 2 minutes de quelque chose qui te passionne sans te soucier du regard des autres.", hint: "Assume à 100 % !" },
    { id: 39, cat: 'courage', emoji: '🦁', points: 30, texte: "Prendre un engagement public et l'annoncer maintenant.", hint: "Quelque chose que tu veux vraiment faire cette semaine." },
    { id: 40, cat: 'courage', emoji: '🦁', points: 20, texte: "Chanter le refrain de ta chanson préférée sans honte.", hint: "Volume maximum !" },

    // --- BONUS EXTRA ---
    { id: 41, cat: 'humour', emoji: '😂', points: 30, texte: "Annoncer une fausse nouvelle invraisemblable avec le plus grand sérieux.", hint: "Le groupe doit deviner que c'est faux." },
    { id: 42, cat: 'physique', emoji: '💪', points: 15, texte: "Faire 15 burpees complets en moins de 2 minutes.", hint: "Planche, saut, répète !" },
    { id: 43, cat: 'creativite', emoji: '🎨', points: 20, texte: "Recréer le logo de GameZone uniquement avec des emojis.", hint: "Minimum 5 emojis." },
    { id: 44, cat: 'courage', emoji: '🦁', points: 35, texte: "Appeler ta maman (ou un proche) et lui dire 'Je t'aime' maintenant.", hint: "Vraiment. Maintenant." },
    { id: 45, cat: 'humour', emoji: '😂', points: 20, texte: "Jouer un personnage de film connu — les autres doivent deviner.", hint: "Pas de nom, juste des citations et attitudes !" },
    { id: 46, cat: 'physique', emoji: '💪', points: 15, texte: "Faire 30 secondes de freestyle en danse.", hint: "Le rythme est optionnel." },
    { id: 47, cat: 'creativite', emoji: '🎨', points: 25, texte: "Inventer les règles d'un jeu avec 3 objets aléatoires.", hint: "Il doit pouvoir se jouer immédiatement." },
    { id: 48, cat: 'courage', emoji: '🦁', points: 20, texte: "Raconter ton souvenir le plus embarrassant.", hint: "En détails !" },
    { id: 49, cat: 'humour', emoji: '😂', points: 15, texte: "Imiter un YouTuber/influenceur pendant 1 minute complète.", hint: "Incluant l'intro 'Salut tout le monde, c'est [prénom] !'." },
    { id: 50, cat: 'physique', emoji: '💪', points: 20, texte: "Faire 10 rotations complètes sur toi-même sans tomber.", hint: "Essaie de marcher en ligne droite juste après !" },
  ];

  // ===================== ÉTAT =====================
  let currentDefi   = null;
  let currentCat    = 'all';
  let totalScore    = 0;
  let accepted      = 0;
  let refused       = 0;
  let streak        = 0;
  let defiHistory   = [];
  let awaitingAnswer = false;

  // ===================== INIT =====================
  function init() {
    attachEvents();
    updateStats();
  }

  function attachEvents() {
    // Filtres catégorie
    document.querySelectorAll('.cat-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCat = btn.dataset.cat;
      });
    });

    // Nouveau défi
    document.getElementById('btn-new-defi')?.addEventListener('click', drawDefi);

    // Accepter
    document.getElementById('btn-accept')?.addEventListener('click', () => {
      if (!currentDefi || !awaitingAnswer) return;
      onAccept();
    });

    // Refuser
    document.getElementById('btn-refuse')?.addEventListener('click', () => {
      if (!currentDefi || !awaitingAnswer) return;
      onRefuse();
    });
  }

  // ===================== TIRER UN DÉFI =====================
  function drawDefi() {
    const pool = currentCat === 'all'
      ? DEFIS
      : DEFIS.filter(d => d.cat === currentCat);

    if (!pool.length) return;

    // Éviter le même défi deux fois de suite
    let defi;
    do {
      defi = pool[Math.floor(Math.random() * pool.length)];
    } while (pool.length > 1 && currentDefi && defi.id === currentDefi.id);

    currentDefi    = defi;
    awaitingAnswer = true;

    // Mettre à jour la carte
    const badge = document.getElementById('defi-cat-badge');
    const catLabels = { physique: '💪', creativite: '🎨', humour: '😂', courage: '🦁' };
    badge.textContent = catLabels[defi.cat] || '🎯';

    document.getElementById('defi-question').textContent = defi.texte;
    document.getElementById('defi-hint').textContent     = defi.hint;
    document.getElementById('defi-points').textContent   = defi.points;

    // Feedback caché
    const feedback = document.getElementById('cap-feedback');
    feedback.classList.add('hidden');
    feedback.classList.remove('accepted', 'refused');

    // Activer boutons
    document.getElementById('btn-accept').disabled = false;
    document.getElementById('btn-refuse').disabled = false;

    // Animation de révélation
    const inner = document.getElementById('defi-card-inner');
    inner.classList.remove('reveal');
    requestAnimationFrame(() => inner.classList.add('reveal'));
  }

  // ===================== RÉPONSES =====================
  function onAccept() {
    awaitingAnswer = false;
    accepted++;
    streak++;
    const bonus = streak >= 3 ? Math.ceil(currentDefi.points * 0.5) : 0;
    const earned = currentDefi.points + bonus;
    totalScore += earned;

    disableActionButtons();
    showFeedback('accepted', `💪 Cap relevé ! +${earned} pts${bonus ? ` (dont +${bonus} bonus série 🔥)` : ''}`);
    addToHistory(currentDefi, true, earned);
    updateStats();
    window.saveScore?.('capoucap', totalScore, `Série: ${streak}`);
    setTimeout(clearCard, 2500);
  }

  function onRefuse() {
    awaitingAnswer = false;
    refused++;
    streak = 0;

    disableActionButtons();
    showFeedback('refused', "😅 Pas cap... Pas de points cette fois !");
    addToHistory(currentDefi, false, 0);
    updateStats();
    setTimeout(clearCard, 2000);
  }

  function disableActionButtons() {
    document.getElementById('btn-accept').disabled = true;
    document.getElementById('btn-refuse').disabled = true;
  }

  function showFeedback(type, message) {
    const el = document.getElementById('cap-feedback');
    el.textContent = message;
    el.className = `cap-feedback ${type}`;
  }

  function clearCard() {
    // Reset la carte vers l'état initial
    document.getElementById('defi-question').textContent = 'Prêt pour le prochain défi ?';
    document.getElementById('defi-hint').textContent     = 'Appuyez sur "Nouveau défi" pour continuer !';
    document.getElementById('cap-feedback').classList.add('hidden');
  }

  // ===================== HISTORIQUE =====================
  function addToHistory(defi, wasAccepted, earned) {
    defiHistory.unshift({ defi, wasAccepted, earned });
    if (defiHistory.length > 15) defiHistory.pop();
    renderHistory();
  }

  function renderHistory() {
    const listEl = document.getElementById('cap-history');
    if (!listEl) return;
    if (!defiHistory.length) {
      listEl.innerHTML = '<p class="empty-state">Aucun défi encore.</p>';
      return;
    }
    listEl.innerHTML = defiHistory.map(h => `
      <div class="cap-history-item">
        <span class="cap-hist-defi">${h.defi.texte.slice(0, 45)}…</span>
        <span class="cap-hist-result ${h.wasAccepted ? 'cap-hist-accepted' : 'cap-hist-refused'}">
          ${h.wasAccepted ? `✅ +${h.earned} pts` : '❌ Refusé'}
        </span>
      </div>
    `).join('');
  }

  // ===================== STATS =====================
  function updateStats() {
    const scoreEl = document.getElementById('cap-total-score');
    if (scoreEl) scoreEl.textContent = totalScore;

    const accEl = document.getElementById('cap-accepted');
    if (accEl) accEl.textContent = accepted;

    const refEl = document.getElementById('cap-refused');
    if (refEl) refEl.textContent = refused;

    const strEl = document.getElementById('cap-streak');
    if (strEl) strEl.textContent = streak;
  }

  return { init };
})();

// Auto-init quand la page est chargée
document.addEventListener('DOMContentLoaded', () => {
  CapOuPasCap.init();
});
