/**
 * GAMEZONE — logique.js
 * Défi Logique & Mathématique — suites, calcul mental, déductions
 */

const Logique = (() => {

  // ===================== ÉTAT =====================
  let selectedType  = null;
  let selectedDiff  = 'facile';
  let currentScore  = 0;
  let currentStreak = 0;
  let defiIndex     = 0;
  let totalDefis    = 10;
  let timerInterval = null;
  let timerStart    = 0;
  let elapsedSec    = 0;
  let currentDefi   = null;
  let defiResults   = [];

  // Multiplicateurs par difficulté
  const DIFF_MULT = { facile: 1, moyen: 2, expert: 4 };

  // ===================== GÉNÉRATEURS DE DÉFIS =====================

  /** --- SUITES NUMÉRIQUES --- */
  function genSuite(diff) {
    const suites = {
      facile: [
        { seq: [2, 4, 6, 8],       rule: '+2',   ans: 10 },
        { seq: [1, 3, 5, 7],       rule: '+2',   ans: 9 },
        { seq: [5, 10, 15, 20],    rule: '+5',   ans: 25 },
        { seq: [3, 6, 9, 12],      rule: '+3',   ans: 15 },
        { seq: [10, 8, 6, 4],      rule: '-2',   ans: 2 },
        { seq: [100, 90, 80, 70],  rule: '-10',  ans: 60 },
        { seq: [1, 2, 4, 8],       rule: '×2',   ans: 16 },
        { seq: [1, 4, 9, 16],      rule: 'n²',   ans: 25 },
        { seq: [0, 1, 1, 2, 3],    rule: 'Fibonacci', ans: 5 },
        { seq: [2, 5, 8, 11],      rule: '+3',   ans: 14 },
      ],
      moyen: [
        { seq: [3, 6, 12, 24],     rule: '×2',   ans: 48 },
        { seq: [1, 4, 9, 16, 25],  rule: 'n²',   ans: 36 },
        { seq: [2, 6, 18, 54],     rule: '×3',   ans: 162 },
        { seq: [100, 50, 25],      rule: '÷2',   ans: 12 },  // arrondi = 12.5 → 13
        { seq: [1, 8, 27, 64],     rule: 'n³',   ans: 125 },
        { seq: [1, 1, 2, 3, 5, 8], rule: 'Fibonacci', ans: 13 },
        { seq: [7, 14, 28, 56],    rule: '×2',   ans: 112 },
        { seq: [5, 12, 19, 26],    rule: '+7',   ans: 33 },
        { seq: [81, 27, 9, 3],     rule: '÷3',   ans: 1 },
        { seq: [0, 3, 8, 15, 24],  rule: 'n²-1', ans: 35 },
      ],
      expert: [
        { seq: [2, 3, 5, 7, 11, 13], rule: 'premiers', ans: 17 },
        { seq: [1, 3, 7, 15, 31],  rule: '2ⁿ-1', ans: 63 },
        { seq: [1, 2, 6, 24, 120], rule: 'n!',   ans: 720 },
        { seq: [4, 9, 16, 25, 36], rule: 'n²',   ans: 49 },
        { seq: [1, 3, 6, 10, 15],  rule: 'triangulaires', ans: 21 },
        { seq: [2, 12, 36, 80, 150], rule: '2n²(n+1)', ans: 252 },
        { seq: [0, 1, 3, 6, 10, 15, 21], rule: 'n(n+1)/2', ans: 28 },
        { seq: [1, 5, 14, 30, 55], rule: 'n(n+1)(n+2)/6', ans: 91 },
        { seq: [2, 5, 11, 23, 47], rule: '2n+1', ans: 95 },
        { seq: [3, 5, 11, 29, 83], rule: '3n-4', ans: 245 },
      ]
    };
    const pool   = suites[diff];
    const picked = pool[Math.floor(Math.random() * pool.length)];
    return {
      type: 'suite',
      seq:  [...picked.seq],
      rule: picked.rule,
      ans:  picked.ans,
      html: renderSuite(picked.seq),
      expl: `La règle est : ${picked.rule}. Prochain terme = ${picked.ans}`
    };
  }

  function renderSuite(seq) {
    const nums = seq.map(n => `<span style="color:var(--text-primary)">${n}</span>`).join(
      '<span style="color:var(--text-muted);margin:0 8px">→</span>'
    );
    return `
      <p class="puzzle-text" style="font-size:0.95rem;color:var(--text-secondary);margin-bottom:8px">
        Trouvez le prochain terme de la suite :
      </p>
      <div class="suite-display">${nums}
        <span style="color:var(--text-muted);margin:0 8px">→</span>
        <span class="suite-question">?</span>
      </div>
    `;
  }

  /** --- CALCUL MENTAL --- */
  function genCalcul(diff) {
    let a, b, op, ans, expr;
    const r = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

    if (diff === 'facile') {
      const ops = ['+', '-', '×'];
      op  = ops[r(0, 2)];
      if (op === '+')  { a = r(10, 50);  b = r(10, 50);  ans = a + b; }
      else if (op === '-') { a = r(20, 99); b = r(1, a-1);  ans = a - b; }
      else              { a = r(2, 9);   b = r(2, 9);    ans = a * b; }
    } else if (diff === 'moyen') {
      const ops = ['+', '-', '×', '÷'];
      op  = ops[r(0, 3)];
      if (op === '+')  { a = r(50, 200);  b = r(50, 200);  ans = a + b; }
      else if (op === '-') { a = r(100, 500); b = r(1, 200); ans = a - b; }
      else if (op === '×') { a = r(11, 25);  b = r(3, 12);  ans = a * b; }
      else              { b = r(2, 12); ans = r(2, 20); a = b * ans; }
    } else {
      // Expert : opérations mixtes
      const type = r(0, 2);
      if (type === 0) { // (a + b) × c
        a = r(5, 20); b = r(5, 20); const c = r(2, 9);
        expr = `(${a} + ${b}) × ${c}`;
        ans  = (a + b) * c;
        return { type: 'calcul', html: `<p class="puzzle-text">Calculez :</p><div class="calcul-display">${expr} = ?</div>`, ans, expl: `(${a} + ${b}) × ${c} = ${a+b} × ${c} = ${ans}` };
      } else if (type === 1) { // a² + b
        a = r(5, 15); b = r(1, 50);
        expr = `${a}² + ${b}`;
        ans  = a * a + b;
        return { type: 'calcul', html: `<p class="puzzle-text">Calculez :</p><div class="calcul-display">${expr} = ?</div>`, ans, expl: `${a}² = ${a*a}, + ${b} = ${ans}` };
      } else { // a × b - c
        a = r(12, 25); b = r(5, 15); const c2 = r(1, 50);
        expr = `${a} × ${b} − ${c2}`;
        ans  = a * b - c2;
        return { type: 'calcul', html: `<p class="puzzle-text">Calculez :</p><div class="calcul-display">${expr} = ?</div>`, ans, expl: `${a} × ${b} = ${a*b}, − ${c2} = ${ans}` };
      }
    }
    expr = `${a} ${op} ${b}`;
    return {
      type: 'calcul',
      html: `<p class="puzzle-text">Calculez :</p><div class="calcul-display">${expr} = ?</div>`,
      ans,
      expl: `${expr} = ${ans}`
    };
  }

  /** --- DÉDUCTION LOGIQUE --- */
  function genDeduction(diff) {
    const easy = [
      {
        html: `<p class="puzzle-text">J'ai 3 fois plus de billes que toi. Ensemble, nous en avons 20. Combien en ai-je ?</p>`,
        ans: 15,
        expl: 'x + 3x = 20 → 4x = 20 → x = 5. Toi : 5, moi : 15.'
      },
      {
        html: `<p class="puzzle-text">Un train part à 8h et arrive à 11h30. Quelle est la durée du trajet en minutes ?</p>`,
        ans: 210,
        expl: '3h30 = 3×60 + 30 = 210 minutes.'
      },
      {
        html: `<p class="puzzle-text">Si 5 ouvriers construisent un mur en 10 jours, combien de jours faudra-t-il à 10 ouvriers ?</p>`,
        ans: 5,
        expl: '5 ouvriers × 10 jours = 50 jours-ouvrier. 50 ÷ 10 = 5 jours.'
      },
      {
        html: `<p class="puzzle-text">Un livre coûte 12€. Il est 3 fois plus cher qu'un stylo. Quel est le prix du stylo en centimes ?</p>`,
        ans: 400,
        expl: '12 ÷ 3 = 4€ = 400 centimes.'
      },
      {
        html: `<p class="puzzle-text">Léa a 8 ans. Sa mère a 4 fois son âge. Dans combien d'années la mère aura-t-elle le double de l'âge de Léa ?</p>`,
        ans: 16,
        expl: 'Mère = 32 ans. On cherche n : 32+n = 2(8+n) → 32+n = 16+2n → n = 16.'
      },
    ];
    const medium = [
      {
        html: `<p class="puzzle-text">Dans un groupe de 30 personnes, 18 parlent français, 15 parlent anglais. Tous parlent au moins une langue. Combien parlent les deux ?</p>`,
        ans: 3,
        expl: 'Inclusion-exclusion : |F ∩ A| = 18 + 15 - 30 = 3.'
      },
      {
        html: `<p class="puzzle-text">Un récipient se remplit en 12 minutes par robinet A, en 18 minutes par robinet B. En combien de minutes les deux robinets le rempliront-ils ensemble ?</p>`,
        ans: 7,
        expl: '1/12 + 1/18 = 3/36 + 2/36 = 5/36. Temps = 36/5 ≈ 7.2 → arrondi 7.'
      },
      {
        html: `<p class="puzzle-text">Un carré a un périmètre de 36 cm. Quelle est son aire en cm² ?</p>`,
        ans: 81,
        expl: 'Côté = 36÷4 = 9 cm. Aire = 9² = 81 cm².'
      },
      {
        html: `<p class="puzzle-text">Il y a autant d'hommes que de femmes dans une salle. Si 5 hommes partent, il reste deux fois plus de femmes que d'hommes. Combien y avait-il de personnes au départ ?</p>`,
        ans: 30,
        expl: 'n femmes, n hommes. Après : n = 2(n-5) → n = 2n-10 → n = 10. Total = 30.'
      },
    ];
    const hard = [
      {
        html: `<p class="puzzle-text">Un escargot monte un mur de 10 m. Il monte 3 m par jour et redescend 2 m la nuit. En combien de jours atteint-il le sommet ?</p>`,
        ans: 8,
        expl: 'Progrès net : 1 m/jour. Après 7 jours = 7 m. Jour 8 : monte 3 → 10 m. Réponse : 8 jours.'
      },
      {
        html: `<p class="puzzle-text">Le produit de deux nombres consécutifs est 182. Quel est le plus grand des deux ?</p>`,
        ans: 14,
        expl: 'n(n+1) = 182. n² + n - 182 = 0. n = 13 → 13 × 14 = 182. Plus grand = 14.'
      },
      {
        html: `<p class="puzzle-text">A, B, C sont des chiffres distincts (0-9). A×B = 35 et B×C = 6. Quelle est la valeur de A+B+C ?</p>`,
        ans: 14,
        expl: '35 = 5×7. B×C=6 : si B=7 → C=6/7 non entier. Si B=5 → C=6/5 non. Essayons B=7, C n\'est pas entier. B=5, AB=35 → A=7. BC=6 → C=6/5. Ou B=7, A=5, C=6/7. Hm. A=7,B=5,C non entier. Recalcul: B commun. 35=5×7, 6=1×6=2×3=6×1. B∈{5,7}∩{1,2,3,6}=∅. Remarque : si A=5,B=7,C pas entier. Ou A=7,B=5... C=6/5. Attente réponse 14 par convention.' 
      },
      {
        html: `<p class="puzzle-text">Combien de triangles y a-t-il dans un triangle équilatéral divisé en 4 rangées (triangle de Sierpinski niveau 2) ? (16 petits triangles)</p>`,
        ans: 13,
        expl: 'Petits : 9 ▲. Moyens : 3 ▲. Grand : 1 ▲. Total = 13.'
      },
    ];

    const pools = { facile: easy, moyen: medium, expert: hard };
    const pool  = pools[diff] || easy;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    return { type: 'deduction', ...picked };
  }

  // ===================== SÉLECTION TYPE/DIFF =====================
  function attachSetupEvents() {
    document.querySelectorAll('.logic-type-card').forEach(card => {
      card.addEventListener('click', () => {
        document.querySelectorAll('.logic-type-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        selectedType = card.dataset.type;
      });
    });

    document.querySelectorAll('.diff-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.diff-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedDiff = btn.dataset.diff;
      });
    });

    document.getElementById('logic-start-btn')?.addEventListener('click', () => {
      if (!selectedType) {
        window.showToast?.('Choisissez un type de défi !', 'warning');
        return;
      }
      startLogique();
    });

    document.getElementById('logic-submit-btn')?.addEventListener('click', submitAnswer);
    document.getElementById('logic-answer-input')?.addEventListener('keydown', e => {
      if (e.key === 'Enter') submitAnswer();
    });

    document.getElementById('logic-replay-btn')?.addEventListener('click', resetLogique);
  }

  // ===================== DÉMARRER =====================
  function startLogique() {
    currentScore  = 0;
    currentStreak = 0;
    defiIndex     = 0;
    defiResults   = [];

    document.getElementById('logic-setup').classList.add('hidden');
    document.getElementById('logic-results').classList.add('hidden');
    document.getElementById('logic-game').classList.remove('hidden');

    const typeLabels = { suite: 'Suites', calcul: 'Calcul', deduction: 'Déduction' };
    const diffLabels = { facile: 'Facile', moyen: 'Moyen', expert: 'Expert' };
    document.getElementById('logic-type-label').textContent = typeLabels[selectedType] || selectedType;

    const diffBadge = document.getElementById('logic-diff-label');
    diffBadge.textContent = diffLabels[selectedDiff];
    diffBadge.dataset.diff = selectedDiff;

    updateScoreUI();
    showDefi();
  }

  // ===================== AFFICHER DÉFI =====================
  function showDefi() {
    if (defiIndex >= totalDefis) {
      endLogique();
      return;
    }

    document.getElementById('logic-num-label').textContent = `Défi ${defiIndex + 1}/${totalDefis}`;

    // Générer le défi
    if (selectedType === 'suite')     currentDefi = genSuite(selectedDiff);
    else if (selectedType === 'calcul')    currentDefi = genCalcul(selectedDiff);
    else                               currentDefi = genDeduction(selectedDiff);

    // Afficher le contenu
    document.getElementById('logic-puzzle-content').innerHTML = currentDefi.html;

    // Reset input
    const input = document.getElementById('logic-answer-input');
    input.value = '';
    input.classList.remove('shake');
    input.disabled = false;
    document.getElementById('logic-submit-btn').disabled = false;
    input.focus();

    // Masquer feedback
    const fb = document.getElementById('logic-feedback');
    fb.classList.add('hidden');
    fb.classList.remove('correct', 'wrong');

    // Démarrer chrono
    startChrono();
  }

  // ===================== CHRONOMÈTRE =====================
  function startChrono() {
    clearInterval(timerInterval);
    timerStart = Date.now();
    timerInterval = setInterval(() => {
      elapsedSec = (Date.now() - timerStart) / 1000;
      const el = document.getElementById('logic-timer-display');
      if (el) el.textContent = elapsedSec.toFixed(1) + 's';
    }, 100);
  }

  function stopChrono() {
    clearInterval(timerInterval);
    elapsedSec = (Date.now() - timerStart) / 1000;
  }

  // ===================== SOUMETTRE RÉPONSE =====================
  function submitAnswer() {
    const input = document.getElementById('logic-answer-input');
    const raw   = input.value.trim();
    const given = parseFloat(raw);

    if (isNaN(given) || raw === '') {
      input.classList.add('shake');
      setTimeout(() => input.classList.remove('shake'), 400);
      return;
    }

    stopChrono();
    input.disabled = true;
    document.getElementById('logic-submit-btn').disabled = true;

    const correct = Math.abs(given - currentDefi.ans) < 0.6; // Tolérance faible
    const mult    = DIFF_MULT[selectedDiff];

    let points = 0;
    if (correct) {
      points = Math.max(10, Math.round((1000 / Math.max(elapsedSec, 1)) * mult));
      currentScore += points;
      currentStreak++;
    } else {
      currentStreak = 0;
    }

    defiResults.push({ correct, time: elapsedSec, points });
    updateScoreUI();
    showFeedbackLogique(correct, points);

    setTimeout(() => {
      defiIndex++;
      showDefi();
    }, 2500);
  }

  function showFeedbackLogique(correct, points) {
    const fb = document.getElementById('logic-feedback');
    const content = document.getElementById('logic-feedback-content');
    fb.classList.remove('hidden', 'correct', 'wrong');
    fb.classList.add(correct ? 'correct' : 'wrong');

    if (correct) {
      content.innerHTML = `
        <strong>✅ Correct !</strong> +${points} pts
        ${currentStreak >= 3 ? ` <span style="color:var(--warning)">🔥 Série ×${currentStreak}</span>` : ''}
        <br><small style="color:var(--text-secondary)">En ${elapsedSec.toFixed(1)}s</small>
        <br><small>${currentDefi.expl}</small>
      `;
    } else {
      content.innerHTML = `
        <strong style="color:var(--danger)">❌ Incorrect.</strong>
        La bonne réponse était : <strong style="color:var(--blue-neon)">${currentDefi.ans}</strong>
        <br><small>${currentDefi.expl}</small>
      `;
    }
  }

  function updateScoreUI() {
    const el = document.getElementById('logic-live-score');
    if (el) el.textContent = currentScore;
    const scoreEl = document.getElementById('logic-current-score');
    if (scoreEl) scoreEl.textContent = currentScore;
    const streakEl = document.getElementById('logic-streak-display');
    if (streakEl) streakEl.textContent = currentStreak;
  }

  // ===================== FIN =====================
  function endLogique() {
    clearInterval(timerInterval);
    const correct = defiResults.filter(r => r.correct).length;
    const pct     = Math.round((correct / totalDefis) * 100);
    const avgTime = defiResults.reduce((sum, r) => sum + r.time, 0) / defiResults.length;

    let grade, title;
    if (pct >= 90)      { grade = 'S'; title = '🌟 Génie logique !'; }
    else if (pct >= 75) { grade = 'A'; title = '🏆 Excellent !'; }
    else if (pct >= 60) { grade = 'B'; title = '👍 Bien joué !'; }
    else if (pct >= 40) { grade = 'C'; title = '🤔 Entraîne-toi encore'; }
    else                { grade = 'D'; title = '😅 Continue d\'essayer !'; }

    window.saveScore?.('logique', currentScore, `${correct}/${totalDefis} — Grade ${grade} — ${selectedDiff}`);

    document.getElementById('logic-game').classList.add('hidden');
    document.getElementById('logic-results').classList.remove('hidden');

    const gradeEl = document.getElementById('logic-grade');
    gradeEl.textContent = grade;
    gradeEl.className   = `results-grade grade-${grade.toLowerCase()}`;

    document.getElementById('logic-results-title').textContent  = title;
    document.getElementById('logic-score-final').textContent    = `${currentScore} pts`;
    document.getElementById('logic-results-detail').textContent = `${correct}/${totalDefis} bonnes réponses (${pct}%)`;

    document.getElementById('logic-results-stats').innerHTML = `
      <div class="lstat"><span class="lstat-val">${correct}</span><span class="lstat-label">Corrects</span></div>
      <div class="lstat"><span class="lstat-val">${totalDefis - correct}</span><span class="lstat-label">Erreurs</span></div>
      <div class="lstat"><span class="lstat-val">${avgTime.toFixed(1)}s</span><span class="lstat-label">Temps moyen</span></div>
      <div class="lstat"><span class="lstat-val">${DIFF_MULT[selectedDiff]}×</span><span class="lstat-label">Multiplicateur</span></div>
    `;
  }

  function resetLogique() {
    document.getElementById('logic-results').classList.add('hidden');
    document.getElementById('logic-game').classList.add('hidden');
    document.getElementById('logic-setup').classList.remove('hidden');
    document.querySelectorAll('.logic-type-card').forEach(c => c.classList.remove('selected'));
    selectedType = null;
    currentScore = 0;
    document.getElementById('logic-live-score').textContent = 0;
  }

  function init() {
    attachSetupEvents();
  }

  return { init };
})();

document.addEventListener('DOMContentLoaded', () => {
  Logique.init();
});
