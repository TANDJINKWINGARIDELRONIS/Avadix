/**
 * GAMEZONE — quiz.js
 * Quiz Culture Générale — 5 catégories, timer 20s, grade S/A/B/C/D
 */

const Quiz = (() => {

  // ===================== BASE DE QUESTIONS =====================
  const QUESTIONS = [
    // --- CULTURE GÉNÉRALE ---
    { id: 1,  cat: 'culture',      q: "Quelle est la capitale de l'Australie ?",                                             opts: ["Sydney","Melbourne","Canberra","Brisbane"],       ans: 2, expl: "Canberra est la capitale, pas Sydney !" },
    { id: 2,  cat: 'culture',      q: "Combien de côtés a un hexagone ?",                                                    opts: ["5","6","7","8"],                                  ans: 1, expl: "Hexa = 6 en grec." },
    { id: 3,  cat: 'culture',      q: "Quel pays a la plus grande superficie au monde ?",                                    opts: ["Canada","Chine","États-Unis","Russie"],            ans: 3, expl: "La Russie couvre ~17 millions km²." },
    { id: 4,  cat: 'culture',      q: "Qui a peint la Joconde ?",                                                            opts: ["Michel-Ange","Léonard de Vinci","Raphaël","Botticelli"], ans: 1, expl: "Léonard de Vinci, vers 1503-1519." },
    { id: 5,  cat: 'culture',      q: "Quelle langue est la plus parlée au monde (locuteurs natifs) ?",                      opts: ["Anglais","Espagnol","Mandarin","Hindi"],           ans: 2, expl: "Le mandarin a ~920M de locuteurs natifs." },
    { id: 6,  cat: 'culture',      q: "Combien de continents y a-t-il sur Terre ?",                                          opts: ["5","6","7","8"],                                  ans: 2, expl: "7 continents selon la classification française." },
    { id: 7,  cat: 'culture',      q: "Quelle est la monnaie officielle du Japon ?",                                         opts: ["Won","Yuan","Yen","Baht"],                        ans: 2, expl: "Le Yen (¥) est la monnaie japonaise." },
    { id: 8,  cat: 'culture',      q: "En quelle année a eu lieu la Révolution française ?",                                 opts: ["1776","1789","1804","1815"],                      ans: 1, expl: "1789 : prise de la Bastille le 14 juillet." },
    { id: 9,  cat: 'culture',      q: "Quel est le plus haut sommet du monde ?",                                             opts: ["K2","Kangchenjunga","L'Everest","Lhotse"],        ans: 2, expl: "L'Everest culmine à 8 849 m." },
    { id: 10, cat: 'culture',      q: "Combien d'œuvres a composé Mozart environ ?",                                         opts: ["200","400","600","800"],                          ans: 2, expl: "Mozart a composé environ 626 œuvres." },
    { id: 11, cat: 'culture',      q: "Quel auteur a écrit 'Les Misérables' ?",                                              opts: ["Balzac","Zola","Victor Hugo","Flaubert"],         ans: 2, expl: "Victor Hugo publie Les Misérables en 1862." },
    { id: 12, cat: 'culture',      q: "Quelle est la devise de la France ?",                                                 opts: ["Liberté, Égalité, Fraternité","Force et Honneur","Unité et Progrès","Dieu et mon Droit"], ans: 0, expl: "Adoptée pendant la Révolution française." },
    { id: 13, cat: 'culture',      q: "Combien de planètes compte notre système solaire ?",                                  opts: ["7","8","9","10"],                                 ans: 1, expl: "8 planètes depuis la reclassification de Pluton en 2006." },
    { id: 14, cat: 'culture',      q: "Quel est le symbole chimique de l'or ?",                                              opts: ["Or","Go","Au","Ag"],                              ans: 2, expl: "Au vient du latin 'Aurum'." },
    { id: 15, cat: 'culture',      q: "Quel pays a remporté le plus de Coupes du Monde de football ?",                       opts: ["Allemagne","Brésil","France","Argentine"],        ans: 1, expl: "Le Brésil a 5 titres mondiaux." },
    { id: 16, cat: 'culture',      q: "Combien de lettres compte l'alphabet grec ?",                                         opts: ["20","24","26","28"],                              ans: 1, expl: "L'alphabet grec comporte 24 lettres." },
    { id: 17, cat: 'culture',      q: "Quelle est la plus longue rivière du monde ?",                                        opts: ["Amazone","Nil","Mississippi","Yangtsé"],          ans: 1, expl: "Le Nil mesure environ 6 650 km." },
    { id: 18, cat: 'culture',      q: "Qui a inventé le téléphone ?",                                                        opts: ["Edison","Tesla","Bell","Morse"],                  ans: 2, expl: "Alexander Graham Bell, breveté en 1876." },
    { id: 19, cat: 'culture',      q: "Quel est le pays le plus peuplé du monde ?",                                          opts: ["Inde","Chine","États-Unis","Indonésie"],          ans: 0, expl: "L'Inde a dépassé la Chine en 2023." },
    { id: 20, cat: 'culture',      q: "Combien de secondes y a-t-il dans une heure ?",                                       opts: ["360","600","3600","36000"],                       ans: 2, expl: "60 × 60 = 3 600 secondes." },

    // --- SCIENCES ---
    { id: 21, cat: 'sciences',     q: "Quelle est la formule chimique de l'eau ?",                                           opts: ["HO","H2O","H3O","OH2"],                          ans: 1, expl: "Deux atomes d'hydrogène + un atome d'oxygène." },
    { id: 22, cat: 'sciences',     q: "À quelle vitesse voyage la lumière dans le vide ?",                                   opts: ["150 000 km/s","300 000 km/s","600 000 km/s","1 000 000 km/s"], ans: 1, expl: "299 792 km/s environ." },
    { id: 23, cat: 'sciences',     q: "Quel est le plus petit organe du corps humain ?",                                     opts: ["Pinéale","Étrier","Appendice","Glande lacrymale"], ans: 1, expl: "L'étrier (oreille) mesure ~3 mm." },
    { id: 24, cat: 'sciences',     q: "Quelle planète est la plus proche du Soleil ?",                                       opts: ["Vénus","Mars","Mercure","Terre"],                 ans: 2, expl: "Mercure est la planète la plus proche du Soleil." },
    { id: 25, cat: 'sciences',     q: "Combien d'os y a-t-il dans le corps humain adulte ?",                                 opts: ["186","206","226","246"],                          ans: 1, expl: "Le squelette adulte comprend 206 os." },
    { id: 26, cat: 'sciences',     q: "Quel gaz est le plus abondant dans l'atmosphère terrestre ?",                         opts: ["Oxygène","Dioxyde de carbone","Azote","Argon"],   ans: 2, expl: "L'azote représente environ 78 % de l'air." },
    { id: 27, cat: 'sciences',     q: "Quelle est la table de vérité de la porte logique AND avec A=1, B=0 ?",               opts: ["0","1","2","Indéfini"],                           ans: 0, expl: "AND : 1 seulement si les deux entrées sont à 1." },
    { id: 28, cat: 'sciences',     q: "Qui a formulé la théorie de la relativité générale ?",                                opts: ["Newton","Bohr","Einstein","Hawking"],             ans: 2, expl: "Albert Einstein publie sa théorie en 1915." },
    { id: 29, cat: 'sciences',     q: "Quel est le numéro atomique du carbone ?",                                            opts: ["4","6","8","12"],                                 ans: 1, expl: "Le carbone a 6 protons dans son noyau." },
    { id: 30, cat: 'sciences',     q: "Quel organe produit l'insuline ?",                                                    opts: ["Foie","Reins","Pancréas","Rate"],                 ans: 2, expl: "Le pancréas produit l'insuline via les îlots de Langerhans." },
    { id: 31, cat: 'sciences',     q: "Quelle force maintient les planètes en orbite autour du Soleil ?",                    opts: ["Électromagnétique","Nucléaire","Gravitation","Friction"], ans: 2, expl: "La gravitation universelle (Newton/Einstein)." },
    { id: 32, cat: 'sciences',     q: "Quel est l'ADN composé de ?",                                                         opts: ["Acides aminés","Nucléotides","Lipides","Glucides"], ans: 1, expl: "L'ADN est une chaîne de nucléotides." },
    { id: 33, cat: 'sciences',     q: "Combien de chromosomes a normalement une cellule humaine ?",                          opts: ["23","44","46","48"],                              ans: 2, expl: "46 chromosomes, soit 23 paires." },
    { id: 34, cat: 'sciences',     q: "Quelle est la température d'ébullition de l'eau à pression normale ?",                opts: ["90°C","95°C","100°C","105°C"],                   ans: 2, expl: "100°C à 1 atmosphère de pression." },
    { id: 35, cat: 'sciences',     q: "Quel scientifique a découvert la pénicilline ?",                                      opts: ["Pasteur","Fleming","Curie","Koch"],               ans: 1, expl: "Alexander Fleming en 1928." },
    { id: 36, cat: 'sciences',     q: "Quelle est la distance moyenne Terre-Lune ?",                                         opts: ["38 000 km","384 000 km","3 840 000 km","38 000 000 km"], ans: 1, expl: "Environ 384 400 km en moyenne." },

    // --- HISTOIRE ---
    { id: 37, cat: 'histoire',     q: "Quel empire était le plus vaste de l'histoire ?",                                     opts: ["Romain","Mongol","Britannique","Alexandre le Grand"], ans: 2, expl: "L'Empire britannique couvrait ~24% des terres émergées." },
    { id: 38, cat: 'histoire',     q: "En quelle année Christophe Colomb a-t-il atteint l'Amérique ?",                      opts: ["1488","1492","1498","1504"],                      ans: 1, expl: "Le 12 octobre 1492, il arrive aux Bahamas." },
    { id: 39, cat: 'histoire',     q: "Qui était le premier président des États-Unis ?",                                     opts: ["Lincoln","Jefferson","Washington","Adams"],       ans: 2, expl: "George Washington, président de 1789 à 1797." },
    { id: 40, cat: 'histoire',     q: "Quelle civilisation a construit les pyramides de Gizeh ?",                            opts: ["Sumériens","Phéniciens","Romains","Égyptiens"],   ans: 3, expl: "Les Égyptiens anciens, vers -2560 avant J.-C." },
    { id: 41, cat: 'histoire',     q: "Quand a eu lieu la Seconde Guerre mondiale ?",                                        opts: ["1914-1918","1933-1940","1939-1945","1941-1946"],  ans: 2, expl: "Du 1er septembre 1939 au 2 septembre 1945." },
    { id: 42, cat: 'histoire',     q: "Qui était Napoléon Bonaparte ?",                                                      opts: ["Roi de France","Général devenu Empereur","Premier ministre","Amiral"], ans: 1, expl: "Napoléon Ier, Empereur des Français (1804-1815)." },
    { id: 43, cat: 'histoire',     q: "Quel mur symbolisait la division de Berlin ?",                                        opts: ["Le mur de Chine","Le mur de l'Atlantique","Le mur de Berlin","Le rideau de fer"], ans: 2, expl: "Construit en 1961, il tombe le 9 novembre 1989." },
    { id: 44, cat: 'histoire',     q: "Dans quelle ville a été signé le traité de paix de la Première Guerre mondiale ?",   opts: ["Berlin","Paris","Versailles","Genève"],           ans: 2, expl: "Le Traité de Versailles signé le 28 juin 1919." },
    { id: 45, cat: 'histoire',     q: "Qui a dirigé l'Allemagne nazie pendant la WWII ?",                                    opts: ["Stalin","Mussolini","Hitler","Franco"],           ans: 2, expl: "Adolf Hitler, chancelier depuis 1933, Führer depuis 1934." },
    { id: 46, cat: 'histoire',     q: "Quelle révolution a eu lieu en Russie en 1917 ?",                                     opts: ["Révolution industrielle","Révolution bolchévique","Révolution de Velours","Révolution orange"], ans: 1, expl: "La révolution d'Octobre bolchévique, menée par Lénine." },
    { id: 47, cat: 'histoire',     q: "En quelle année l'homme a-t-il marché sur la Lune pour la première fois ?",           opts: ["1965","1967","1969","1971"],                      ans: 2, expl: "Neil Armstrong le 21 juillet 1969, mission Apollo 11." },
    { id: 48, cat: 'histoire',     q: "Quel explorateur a réalisé le premier tour du monde ?",                               opts: ["Magellan","Vasco de Gama","Colomb","Drake"],      ans: 0, expl: "Magellan parti en 1519, son équipage achève le tour en 1522." },

    // --- SPORT ---
    { id: 49, cat: 'sport',        q: "Combien de joueurs compose une équipe de football sur le terrain ?",                  opts: ["9","10","11","12"],                               ans: 2, expl: "11 joueurs par équipe sur le terrain." },
    { id: 50, cat: 'sport',        q: "Combien de sets faut-il gagner pour remporter un match de tennis en Grand Chelem (hommes) ?", opts: ["2","3","4","5"],          ans: 1, expl: "3 sets gagnants sur 5 pour les hommes." },
    { id: 51, cat: 'sport',        q: "Quelle est la distance d'un marathon ?",                                              opts: ["40 km","42,195 km","43 km","45 km"],              ans: 1, expl: "42,195 km, une distance standardisée depuis 1921." },
    { id: 52, cat: 'sport',        q: "Dans quel sport utilise-t-on le terme 'birdie' ?",                                    opts: ["Tennis","Badminton","Golf","Ping-pong"],          ans: 2, expl: "Un birdie = 1 coup sous le par en golf." },
    { id: 53, cat: 'sport',        q: "Combien de joueurs y a-t-il dans une équipe de basketball ?",                         opts: ["4","5","6","7"],                                  ans: 1, expl: "5 joueurs par équipe sur le terrain." },
    { id: 54, cat: 'sport',        q: "Quel pays a organisé les Jeux Olympiques d'été 2024 ?",                               opts: ["Los Angeles","Tokyo","Paris","Londres"],          ans: 2, expl: "Paris a accueilli les JO du 26 juillet au 11 août 2024." },
    { id: 55, cat: 'sport',        q: "Quel joueur détient le record de buts en sélection nationale (football) ?",           opts: ["Ronaldo","Messi","Müller","Lewandowski"],         ans: 0, expl: "Cristiano Ronaldo dépasse 130 buts en sélection portugaise." },
    { id: 56, cat: 'sport',        q: "Combien de points vaut un essai au rugby à XV ?",                                     opts: ["3","4","5","6"],                                  ans: 2, expl: "Un essai vaut 5 points depuis 1992." },
    { id: 57, cat: 'sport',        q: "Quelle équipe a remporté le plus de titres en NBA (à fin 2024) ?",                    opts: ["Lakers","Celtics","Bulls","Warriors"],            ans: 1, expl: "Les Boston Celtics avec 18 titres NBA." },
    { id: 58, cat: 'sport',        q: "En quelle année a eu lieu la première Coupe du Monde de football ?",                  opts: ["1926","1930","1934","1938"],                      ans: 1, expl: "La première Coupe du Monde en 1930 en Uruguay." },
    { id: 59, cat: 'sport',        q: "Quelle est la hauteur d'un filet de volleyball ?",                                    opts: ["2,24 m","2,43 m","2,60 m","2,80 m"],             ans: 1, expl: "2,43 m pour les hommes, 2,24 m pour les femmes." },
    { id: 60, cat: 'sport',        q: "Qui est le boxeur surnommé 'The Greatest' ?",                                         opts: ["Tyson","Ali","Foreman","Frazier"],                ans: 1, expl: "Muhammad Ali s'est lui-même surnommé 'The Greatest'." },

    // --- TECHNOLOGIE ---
    { id: 61, cat: 'technologie',  q: "Qui a fondé Apple ?",                                                                 opts: ["Bill Gates","Steve Jobs et Steve Wozniak","Elon Musk","Mark Zuckerberg"], ans: 1, expl: "Jobs, Wozniak et Wayne fondent Apple en 1976." },
    { id: 62, cat: 'technologie',  q: "Que signifie l'acronyme 'HTML' ?",                                                    opts: ["HyperText Markup Language","High Tech Media Language","HyperText Modular Language","HyperTransfer Markup Language"], ans: 0, expl: "HyperText Markup Language, langage de base du Web." },
    { id: 63, cat: 'technologie',  q: "En quelle année le World Wide Web a-t-il été inventé ?",                              opts: ["1985","1989","1993","1999"],                      ans: 1, expl: "Tim Berners-Lee propose le WWW en 1989 au CERN." },
    { id: 64, cat: 'technologie',  q: "Quel langage de programmation est connu pour son logo 'Python' ?",                   opts: ["Java","Python","Ruby","Perl"],                    ans: 1, expl: "Python, créé par Guido van Rossum en 1991." },
    { id: 65, cat: 'technologie',  q: "Que signifie 'CPU' en informatique ?",                                                opts: ["Central Processing Unit","Computer Processing Utility","Core Processing Unit","Central Program Unit"], ans: 0, expl: "Central Processing Unit = processeur principal." },
    { id: 66, cat: 'technologie',  q: "Quelle entreprise a développé le système Android ?",                                  opts: ["Apple","Microsoft","Google","Samsung"],           ans: 2, expl: "Google rachète Android Inc. en 2005 et développe l'OS." },
    { id: 67, cat: 'technologie',  q: "Combien de bits y a-t-il dans un octet ?",                                            opts: ["4","6","8","16"],                                 ans: 2, expl: "1 octet = 8 bits — base de l'informatique." },
    { id: 68, cat: 'technologie',  q: "Quel protocole est utilisé pour sécuriser les connexions web ?",                      opts: ["FTP","HTTP","HTTPS","SMTP"],                      ans: 2, expl: "HTTPS = HTTP + TLS/SSL pour le chiffrement." },
    { id: 69, cat: 'technologie',  q: "Qu'est-ce que l'IA ?",                                                                opts: ["Intelligence Artificielle","Internet Avancé","Interface Analytique","Intégration Automatisée"], ans: 0, expl: "Intelligence Artificielle : simulation de l'intelligence humaine par des machines." },
    { id: 70, cat: 'technologie',  q: "Qui a créé Linux ?",                                                                  opts: ["Bill Gates","Linus Torvalds","Richard Stallman","Dennis Ritchie"], ans: 1, expl: "Linus Torvalds crée le noyau Linux en 1991." },
    { id: 71, cat: 'technologie',  q: "Que fait la balise <br> en HTML ?",                                                   opts: ["Gras","Saut de ligne","Lien","Bouton"],           ans: 1, expl: "<br> insère un saut de ligne dans la page." },
    { id: 72, cat: 'technologie',  q: "Quel est le réseau social créé par Mark Zuckerberg ?",                                opts: ["Twitter","Instagram","Facebook","LinkedIn"],      ans: 2, expl: "Facebook lancé en 2004, rebaptisé Meta en 2021." },
    { id: 73, cat: 'technologie',  q: "Quel est le format d'image sans perte de qualité ?",                                  opts: ["JPEG","MP4","PNG","GIF"],                         ans: 2, expl: "PNG utilise une compression sans perte (lossless)." },
    { id: 74, cat: 'technologie',  q: "Qu'est-ce qu'un algorithme ?",                                                        opts: ["Un virus informatique","Une suite d'instructions","Un type de processeur","Un langage machine"], ans: 1, expl: "Un algorithme est une suite d'instructions pour résoudre un problème." },
    { id: 75, cat: 'technologie',  q: "Quelle entreprise a lancé ChatGPT ?",                                                 opts: ["Google","Meta","OpenAI","Anthropic"],             ans: 2, expl: "ChatGPT lancé par OpenAI en novembre 2022." },
    { id: 76, cat: 'technologie',  q: "Que signifie 'RAM' ?",                                                                opts: ["Random Access Memory","Read All Memory","Rapid Access Module","Remote Active Memory"], ans: 0, expl: "Random Access Memory : mémoire vive de l'ordinateur." },
    { id: 77, cat: 'technologie',  q: "Quelle version d'iPhone a introduit Face ID ?",                                       opts: ["iPhone 7","iPhone 8","iPhone X","iPhone 11"],    ans: 2, expl: "L'iPhone X (2017) a introduit Face ID." },
    { id: 78, cat: 'technologie',  q: "Que signifie 'URL' ?",                                                                opts: ["Universal Resource Link","Uniform Resource Locator","User Request Line","Unified Registry Location"], ans: 1, expl: "Uniform Resource Locator — l'adresse web." },
    { id: 79, cat: 'technologie',  q: "Quel composant stocke les données à long terme ?",                                    opts: ["RAM","CPU","GPU","SSD/HDD"],                      ans: 3, expl: "Les disques SSD ou HDD assurent le stockage permanent." },
    { id: 80, cat: 'technologie',  q: "Quel est le langage officiel du développement Android (Google) ?",                   opts: ["Swift","Kotlin","Java","C++"],                    ans: 1, expl: "Kotlin est devenu le langage officiel Android en 2017." },
  ];

  // ===================== ÉTAT =====================
  let currentQuestions = [];
  let currentIndex     = 0;
  let liveScore        = 0;
  let timer            = null;
  let timerValue       = 20;
  let answered         = false;
  let resultLog        = []; // { correct, timeout }
  let selectedCategory = null;
  let quizMode         = 'solo';

  const QUESTIONS_PER_GAME = 10;

  // ===================== INIT =====================
  function init() {
    attachCategoryCards();
    attachModeButtons();
    document.getElementById('quiz-replay')?.addEventListener('click', resetToSetup);
  }

  function attachCategoryCards() {
    document.querySelectorAll('.quiz-cat-card').forEach(card => {
      card.addEventListener('click', () => {
        document.querySelectorAll('.quiz-cat-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        selectedCategory = card.dataset.category;
        setTimeout(() => startQuiz(), 300);
      });
    });
  }

  function attachModeButtons() {
    document.getElementById('quiz-mode-solo')?.addEventListener('click', () => {
      quizMode = 'solo';
      document.getElementById('quiz-mode-solo').classList.add('active');
      document.getElementById('quiz-mode-battle').classList.remove('active');
    });
    document.getElementById('quiz-mode-battle')?.addEventListener('click', () => {
      quizMode = 'battle';
      document.getElementById('quiz-mode-battle').classList.add('active');
      document.getElementById('quiz-mode-solo').classList.remove('active');
    });
  }

  // ===================== DÉMARRER =====================
  function startQuiz() {
    // Filtrer les questions
    const pool = selectedCategory === 'all'
      ? QUESTIONS
      : QUESTIONS.filter(q => q.cat === selectedCategory);

    // Mélanger et prendre N questions
    currentQuestions = shuffle([...pool]).slice(0, QUESTIONS_PER_GAME);
    currentIndex = 0;
    liveScore    = 0;
    resultLog    = [];

    document.getElementById('quiz-live-score').textContent = 0;
    document.getElementById('quiz-setup').classList.add('hidden');
    document.getElementById('quiz-results').classList.add('hidden');
    document.getElementById('quiz-game').classList.remove('hidden');

    showQuestion();
  }

  // ===================== AFFICHER QUESTION =====================
  function showQuestion() {
    if (currentIndex >= currentQuestions.length) {
      endQuiz();
      return;
    }

    const q = currentQuestions[currentIndex];
    answered = false;

    // Progress bar
    const pct = (currentIndex / QUESTIONS_PER_GAME) * 100;
    document.getElementById('quiz-progress-fill').style.width = `${pct}%`;

    // Méta
    document.getElementById('quiz-question-num').textContent = `Question ${currentIndex + 1}/${QUESTIONS_PER_GAME}`;
    const catLabels = { culture: 'Culture Générale', sciences: 'Sciences', histoire: 'Histoire', sport: 'Sport', technologie: 'Technologie' };
    document.getElementById('quiz-category-label').textContent = catLabels[q.cat] || q.cat;

    // Question
    document.getElementById('quiz-question-text').textContent = q.q;

    // Options
    const letters = ['A', 'B', 'C', 'D'];
    const optsEl  = document.getElementById('quiz-options');
    optsEl.innerHTML = q.opts.map((opt, i) => `
      <button class="quiz-option" data-index="${i}" aria-label="Option ${letters[i]}: ${opt}">
        <span class="quiz-option-letter">${letters[i]}</span>
        <span>${opt}</span>
      </button>
    `).join('');

    optsEl.querySelectorAll('.quiz-option').forEach(btn => {
      btn.addEventListener('click', () => onAnswer(parseInt(btn.dataset.index)));
    });

    // Masquer feedback
    const fb = document.getElementById('quiz-feedback');
    fb.classList.add('hidden');
    fb.classList.remove('feedback-correct', 'feedback-wrong');

    // Timer
    startTimer();
  }

  // ===================== TIMER =====================
  function startTimer() {
    clearInterval(timer);
    timerValue = 20;
    updateTimerUI(20);

    timer = setInterval(() => {
      timerValue--;
      updateTimerUI(timerValue);
      if (timerValue <= 0) {
        clearInterval(timer);
        onTimeout();
      }
    }, 1000);
  }

  function updateTimerUI(val) {
    const el    = document.getElementById('quiz-timer');
    const circ  = document.getElementById('timer-circle-stroke');
    const total = 113; // 2π × 18

    if (el) el.textContent = val;
    if (circ) {
      const offset = total - (total * val / 20);
      circ.style.strokeDashoffset = offset;
      circ.style.stroke = val <= 5 ? 'var(--danger)' : val <= 10 ? 'var(--warning)' : 'var(--blue-electric)';
    }
  }

  function onTimeout() {
    if (answered) return;
    answered = true;

    // Afficher la bonne réponse
    const q = currentQuestions[currentIndex];
    document.querySelectorAll('.quiz-option').forEach(btn => {
      btn.disabled = true;
      if (parseInt(btn.dataset.index) === q.ans) btn.classList.add('correct');
    });

    showFeedback(false, '⏱️ Temps écoulé !', `La bonne réponse était : ${q.opts[q.ans]}`);
    resultLog.push({ correct: false, timeout: true });

    setTimeout(nextQuestion, 2000);
  }

  // ===================== RÉPONDRE =====================
  function onAnswer(chosenIndex) {
    if (answered) return;
    answered = true;
    clearInterval(timer);

    const q       = currentQuestions[currentIndex];
    const correct = (chosenIndex === q.ans);
    const timeBonus = Math.round(timerValue * 2.5); // Bonus vitesse
    const points  = correct ? (50 + timeBonus) : 0;

    // Styliser les options
    document.querySelectorAll('.quiz-option').forEach(btn => {
      btn.disabled = true;
      const idx = parseInt(btn.dataset.index);
      if (idx === q.ans) btn.classList.add('correct');
      else if (idx === chosenIndex && !correct) btn.classList.add('wrong');
    });

    if (correct) {
      liveScore += points;
      document.getElementById('quiz-live-score').textContent = liveScore;
      showFeedback(true, `✅ Bonne réponse ! +${points} pts`, q.expl);
    } else {
      showFeedback(false, `❌ Mauvaise réponse !`, `Bonne réponse : ${q.opts[q.ans]}. ${q.expl}`);
    }

    resultLog.push({ correct, timeout: false });
    setTimeout(nextQuestion, 2200);
  }

  function showFeedback(correct, text, expl) {
    const fb   = document.getElementById('quiz-feedback');
    const ftxt = document.getElementById('quiz-feedback-text');
    const fexp = document.getElementById('quiz-explanation');
    fb.classList.remove('hidden', 'feedback-correct', 'feedback-wrong');
    fb.classList.add(correct ? 'feedback-correct' : 'feedback-wrong');
    ftxt.textContent = text;
    fexp.textContent = expl || '';
  }

  function nextQuestion() {
    currentIndex++;
    showQuestion();
  }

  // ===================== FIN DE QUIZ =====================
  function endQuiz() {
    clearInterval(timer);
    const correct  = resultLog.filter(r => r.correct).length;
    const pct      = Math.round((correct / QUESTIONS_PER_GAME) * 100);

    // Déterminer le grade
    let grade, title;
    if (pct >= 90)     { grade = 'S'; title = '🌟 Légendaire !'; }
    else if (pct >= 75){ grade = 'A'; title = '🏆 Excellent !'; }
    else if (pct >= 60){ grade = 'B'; title = '👍 Bien joué !'; }
    else if (pct >= 40){ grade = 'C'; title = '🤔 Peut mieux faire'; }
    else               { grade = 'D'; title = '😅 À retravailler !'; }

    // Enregistrer
    window.saveScore?.('quiz', liveScore, `${correct}/${QUESTIONS_PER_GAME} — Grade ${grade}`);

    // Afficher résultats
    document.getElementById('quiz-game').classList.add('hidden');
    document.getElementById('quiz-results').classList.remove('hidden');

    const gradeEl = document.getElementById('results-grade');
    gradeEl.textContent = grade;
    gradeEl.className   = `results-grade grade-${grade.toLowerCase()}`;

    document.getElementById('results-title').textContent       = title;
    document.getElementById('results-score-big').textContent   = `${liveScore} pts`;
    document.getElementById('results-detail').textContent      = `${correct}/${QUESTIONS_PER_GAME} bonnes réponses (${pct}%)`;

    // Breakdown dots
    const breakdown = document.getElementById('results-breakdown');
    breakdown.innerHTML = resultLog.map(r =>
      `<div class="breakdown-dot ${r.correct ? 'correct' : r.timeout ? 'timeout' : 'wrong'}" title="${r.correct ? 'Correct' : r.timeout ? 'Temps écoulé' : 'Incorrect'}"></div>`
    ).join('');

    // Mise à jour du score affiché en header
    document.getElementById('quiz-live-score').textContent = liveScore;
  }

  function resetToSetup() {
    document.getElementById('quiz-results').classList.add('hidden');
    document.getElementById('quiz-game').classList.add('hidden');
    document.getElementById('quiz-setup').classList.remove('hidden');
    document.querySelectorAll('.quiz-cat-card').forEach(c => c.classList.remove('selected'));
    selectedCategory = null;
    liveScore = 0;
    document.getElementById('quiz-live-score').textContent = 0;
  }

  // ===================== UTILITAIRES =====================
  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  return { init };
})();

document.addEventListener('DOMContentLoaded', () => {
  Quiz.init();
});
