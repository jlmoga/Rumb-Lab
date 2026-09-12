/* ===================== RUMB LAB — game.js ===================== */
(function () {
  'use strict';

  // ---------- CONFIG CONSTANTS ----------
  var DIFFICULTIES = { easy: 90, standard: 60, hard: 45 };  // segons per nivell
  var DEFAULT_DIFFICULTY = 'standard';
  var TOTAL_CARDS = 15;    // targetes per partida
  var POINTS_OK = 10;
  var POINTS_KO = -5;
  var SWIPE_THRESHOLD = 0.28;   // fracció de l'amplada del mazo per validar el gest

  // ---------- CATEGORIES ----------
  var CATEGORIES = [
    { key: 'transversal',   icon: 'public' },
    { key: 'comptabilitat', icon: 'bar_chart' },
    { key: 'tecnologia',    icon: 'laptop' },
    { key: 'vendes',        icon: 'trending_up' },
    { key: 'riscos',        icon: 'warning' },
    { key: 'productivitat', icon: 'timer' },
    { key: 'cerca',         icon: 'track_changes' }
  ];

  // ---------- I18N ----------
  var I18N = {
    cat: {
      startTitle: 'Rumb Lab',
      startTagline: 'Entrena els teus reflexos professionals. Detecta el fum corporatiu i valida les fites d\'alt impacte del teu currículum.',
      ruleLeftTitle: 'Llisca a l\'ESQUERRA — Evitar',
      ruleLeftDesc: 'Clixé buit, mala pràctica o frase genèrica.',
      ruleRightTitle: 'Llisca a la DRETA — Incloure',
      ruleRightDesc: 'Habilitat dura, resultat mesurable o bona pràctica.',
      startMeta: '{time} · 15 targetes · +10 encert / −5 error',
      btnStart: 'Jugar',
      noCats: 'Tria almenys una categoria a la configuració (⚙).',
      hudTime: 'Temps', hudCards: 'Targetes', hudScore: 'Punts',
      avoid: 'Evitar', include: 'Incloure',
      fbWrong: 'No exactament…',
      correctInclude: 'Era per INCLOURE ✓', correctAvoid: 'Era per EVITAR ✗',
      btnContinue: 'Continuar',
      points: 'punts', hits: 'Encerts', errors: 'Errors', played: 'Jugades',
      endTip: 'Ara tanca el giny, obre el teu currículum i aplica-hi el que acabes d\'entrenar.',
      btnReplay: 'Tornar a jugar',
      configTitle: 'Configuració', configLang: 'Idioma', configCats: 'Categories a jugar',
      configLevel: 'Nivell d\'expertesa', levelEasy: 'Fàcil', levelStandard: 'Estàndard', levelHard: 'Difícil',
      loaderText: 'Seleccionant aleatòriament <b>{n}</b> targetes de les <b>{avail}</b> disponibles…',
      btnApply: 'Aplicar',
      footerText: 'Un laboratori de',
      dbCardsLbl: 'Targetes al banc',
      dbCatsLbl: 'Categories',
      dbSelLbl: 'Actives',
      catCountCards: '{n} targetes',
      cats: {
        transversal:'Transversal',
        comptabilitat:'Comptabilitat, finances i administració',
        tecnologia:'Tecnologia, oficina digital i sistemes',
        vendes:'Vendes, màrqueting, logística i serveis',
        riscos:'Gestió i prevenció de riscos laborals',
        productivitat:'Productivitat, eficiència i gestió del temps',
        cerca:'Bones pràctiques en la cerca de feina'
      },
      ranks: ['Fum corporatiu','Aprenent/a de laboratori','Analista de perfils','Estrateg/a de currículum','Mestre/a del Rumb Lab']
    },
    es: {
      startTitle: 'Rumb Lab',
      startTagline: 'Entrena tus reflejos profesionales. Detecta el humo corporativo y valida los hitos de alto impacto de tu currículum.',
      ruleLeftTitle: 'Desliza a la IZQUIERDA — Evitar',
      ruleLeftDesc: 'Cliché vacío, mala práctica o frase genérica.',
      ruleRightTitle: 'Desliza a la DERECHA — Incluir',
      ruleRightDesc: 'Habilidad dura, resultado medible o buena práctica.',
      startMeta: '{time} · 15 tarjetas · +10 acierto / −5 error',
      btnStart: 'Jugar',
      noCats: 'Elige al menos una categoría en la configuración (⚙).',
      hudTime: 'Tiempo', hudCards: 'Tarjetas', hudScore: 'Puntos',
      avoid: 'Evitar', include: 'Incluir',
      fbWrong: 'No exactamente…',
      correctInclude: 'Era para INCLUIR ✓', correctAvoid: 'Era para EVITAR ✗',
      btnContinue: 'Continuar',
      points: 'puntos', hits: 'Aciertos', errors: 'Errores', played: 'Jugadas',
      endTip: 'Ahora cierra el widget, abre tu currículum y aplica lo que acabas de entrenar.',
      btnReplay: 'Volver a jugar',
      configTitle: 'Configuración', configLang: 'Idioma', configCats: 'Categorías a jugar',
      configLevel: 'Nivel de experiencia', levelEasy: 'Fácil', levelStandard: 'Estándar', levelHard: 'Difícil',
      loaderText: 'Seleccionando aleatoriamente <b>{n}</b> tarjetas de las <b>{avail}</b> disponibles…',
      btnApply: 'Aplicar',
      footerText: 'Un laboratorio de',
      dbCardsLbl: 'Tarjetas en banco',
      dbCatsLbl: 'Categorías',
      dbSelLbl: 'Activas',
      catCountCards: '{n} tarjetas',
      cats: {
        transversal:'Transversal',
        comptabilitat:'Contabilidad, finanzas y administración',
        tecnologia:'Tecnología, oficina digital y sistemas',
        vendes:'Ventas, marketing, logística y servicios',
        riscos:'Gestión y prevención de riesgos laborales',
        productivitat:'Productividad, eficiencia y gestión del tiempo',
        cerca:'Buenas prácticas en la búsqueda de empleo'
      },
      ranks: ['Humo corporativo','Aprendiz de laboratorio','Analista de perfiles','Estratega de currículum','Maestro/a del Rumb Lab']
    },
    en: {
      startTitle: 'Rumb Lab',
      startTagline: 'Train your professional reflexes. Spot corporate fluff and validate the high-impact milestones on your résumé.',
      ruleLeftTitle: 'Swipe LEFT — Avoid',
      ruleLeftDesc: 'Empty cliché, bad practice or generic phrase.',
      ruleRightTitle: 'Swipe RIGHT — Include',
      ruleRightDesc: 'Hard skill, measurable result or good practice.',
      startMeta: '{time} · 15 cards · +10 hit / −5 miss',
      btnStart: 'Play',
      noCats: 'Pick at least one category in settings (⚙).',
      hudTime: 'Time', hudCards: 'Cards', hudScore: 'Score',
      avoid: 'Avoid', include: 'Include',
      fbWrong: 'Not quite…',
      correctInclude: 'It was INCLUDE ✓', correctAvoid: 'It was AVOID ✗',
      btnContinue: 'Continue',
      points: 'points', hits: 'Hits', errors: 'Misses', played: 'Played',
      endTip: 'Now close the widget, open your résumé and apply what you just trained.',
      btnReplay: 'Play again',
      configTitle: 'Settings', configLang: 'Language', configCats: 'Categories to play',
      configLevel: 'Expertise level', levelEasy: 'Easy', levelStandard: 'Standard', levelHard: 'Hard',
      loaderText: 'Randomly selecting <b>{n}</b> cards from the <b>{avail}</b> available…',
      btnApply: 'Apply',
      footerText: 'A lab by',
      dbCardsLbl: 'Cards in bank',
      dbCatsLbl: 'Categories',
      dbSelLbl: 'Active',
      catCountCards: '{n} cards',
      cats: {
        transversal:'Transversal',
        comptabilitat:'Accounting, finance and administration',
        tecnologia:'Technology, digital office and systems',
        vendes:'Sales, marketing, logistics and services',
        riscos:'Occupational risk management and prevention',
        productivitat:'Productivity, efficiency and time management',
        cerca:'Best practices in job searching'
      },
      ranks: ['Corporate fluff','Lab apprentice','Profile analyst','Résumé strategist','Rumb Lab master']
    }
  };

  // ---------- STATE ----------
  var state = {
    lang: 'cat',
    cats: {},            // key -> bool
    difficulty: DEFAULT_DIFFICULTY,
    gameTime: DIFFICULTIES[DEFAULT_DIFFICULTY],
    deck: [],            // targetes de la partida
    index: 0,
    score: 0,
    hits: 0,
    errors: 0,
    timeLeft: DIFFICULTIES[DEFAULT_DIFFICULTY],
    timerId: null,
    running: false,
    locked: false        // bloqueja input durant animacions/feedback
  };

  var DATA = window.RUMB_DATA || {};

  // indica si loadPrefs() ha trobat un idioma desat a localStorage
  var hadSavedLang = false;

  function isFirstTimeInSession() {
    try {
      if (!sessionStorage.getItem('rumblab_config_shown')) {
        sessionStorage.setItem('rumblab_config_shown', 'true');
        return true;
      }
    } catch (e) {}
    return false;
  }

  // ---------- DOM ----------
  var $ = function (id) { return document.getElementById(id); };
  var el = {};

  // ---------- PERSISTENCE ----------
  function loadPrefs() {
    try {
      var raw = localStorage.getItem('rumblab_prefs');
      if (raw) {
        var p = JSON.parse(raw);
        if (p.lang && I18N[p.lang]) { state.lang = p.lang; hadSavedLang = true; }
        if (p.cats && typeof p.cats === 'object') state.cats = p.cats;
        if (p.difficulty && DIFFICULTIES[p.difficulty]) state.difficulty = p.difficulty;
      }
    } catch (e) {}
    // per defecte: totes marcades
    var any = false;
    CATEGORIES.forEach(function (c) { if (state.cats[c.key]) any = true; });
    if (!any) CATEGORIES.forEach(function (c) { state.cats[c.key] = true; });
  }
  function savePrefs() {
    try {
      localStorage.setItem('rumblab_prefs', JSON.stringify({ lang: state.lang, cats: state.cats, difficulty: state.difficulty }));
    } catch (e) {}
  }

  // ---------- I18N HELPERS ----------
  function t(key) { return (I18N[state.lang] && I18N[state.lang][key]) || key; }

  // ---------- LANGUAGE RESOLUTION ----------
  // Mapeja qualsevol codi d'idioma (BCP-47 com "ca", "es-ES", "en-US"
  // o la clau interna "cat") a una clau suportada, o null si no es reconeix.
  function normalizeLang(raw) {
    if (raw == null) return null;
    var s = String(raw).toLowerCase().trim();
    if (!s) return null;
    var primary = s.split(/[-_]/)[0];
    if (primary === 'ca' || primary === 'cat' || primary === 'val') return 'cat';
    if (primary === 'es' || primary === 'cas' || primary === 'spa') return 'es';
    if (primary === 'en' || primary === 'eng') return 'en';
    return null;
  }

  // Llegeix el codi d'idioma cru del paràmetre d'URL (?lang= / ?lng= / ?locale=).
  // Retorna la cadena tal com ve, o null si no hi és.
  function langParamFromURL() {
    try {
      var params = new URLSearchParams(window.location.search);
      var raw = params.get('lang');
      if (raw == null) raw = params.get('lng');
      if (raw == null) raw = params.get('locale');
      return raw;
    } catch (e) { return null; }
  }

  // Primer idioma suportat entre les preferències del navegador, o null.
  function browserLang() {
    var list = [];
    if (navigator.languages && navigator.languages.length) list = navigator.languages;
    else if (navigator.language) list = [navigator.language];
    for (var i = 0; i < list.length; i++) {
      var n = normalizeLang(list[i]);
      if (n) return n;
    }
    return null;
  }

  // Resol l'idioma inicial segons la prioritat acordada:
  // 1) Paràmetre d'URL: si es passa, mana. Reconegut → s'usa; no reconegut → anglès.
  // 2) Sense paràmetre: preferència desada > idioma del navegador > anglès.
  function resolveInitialLang() {
    var urlRaw = langParamFromURL();
    if (urlRaw != null && String(urlRaw).trim() !== '') {
      return normalizeLang(urlRaw) || 'en';
    }
    if (hadSavedLang) return state.lang;   // elecció manual d'una sessió anterior
    return browserLang() || 'en';
  }

  function applyI18n() {
    var dict = I18N[state.lang];
    document.documentElement.setAttribute('lang', state.lang === 'cat' ? 'ca' : state.lang);
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var k = nodes[i].getAttribute('data-i18n');
      if (dict[k] != null) nodes[i].textContent = dict[k];
    }
    updateStartMeta();
    updateStartStats();
  }

  function totalDatabaseCards() {
    var total = 0;
    var langData = DATA[state.lang] || {};
    CATEGORIES.forEach(function (c) {
      total += (langData[c.key] || []).length;
    });
    return total;
  }

  function catCardCount(catKey) {
    var langData = DATA[state.lang] || {};
    return (langData[catKey] || []).length;
  }

  function updateStartStats() {
    if (!el.dbCardsVal) return;
    el.dbCardsVal.textContent = totalDatabaseCards();
    el.dbCatsVal.textContent = CATEGORIES.length;
    el.dbSelVal.textContent = selectedCount() + '/' + CATEGORIES.length;
  }

  // refresca la línia d'inici amb el temps del nivell triat
  function updateStartMeta() {
    var node = document.querySelector('[data-i18n="startMeta"]');
    if (!node) return;
    var tpl = I18N[state.lang].startMeta;
    var secs = DIFFICULTIES[state.difficulty] || DIFFICULTIES.standard;
    node.textContent = tpl.replace('{time}', fmtTime(secs));
  }

  function syncLevelButtons() {
    var btns = el.levelRow.querySelectorAll('.level-btn');
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle('is-active', btns[i].getAttribute('data-level') === state.difficulty);
    }
  }

  // ---------- CATEGORY LIST (config) ----------
  function renderCatList() {
    var wrap = el.catList;
    wrap.innerHTML = '';
    CATEGORIES.forEach(function (c) {
      var checked = !!state.cats[c.key];
      var count = catCardCount(c.key);
      var countStr = t('catCountCards').replace('{n}', count);
      var item = document.createElement('div');
      item.className = 'cat-item' + (checked ? ' is-checked' : '');
      item.setAttribute('role', 'button');
      item.innerHTML =
        '<span class="cat-check">' + (checked ? '✓' : '') + '</span>' +
        '<span class="cat-icon material-symbols-outlined">' + c.icon + '</span>' +
        '<span class="cat-name">' + t('cats')[c.key] + '</span>' +
        '<span class="cat-count">' + countStr + '</span>';
      item.addEventListener('click', function () {
        state.cats[c.key] = !state.cats[c.key];
        item.classList.toggle('is-checked', state.cats[c.key]);
        item.querySelector('.cat-check').textContent = state.cats[c.key] ? '✓' : '';
        updateStartStats();
      });
      wrap.appendChild(item);
    });
  }

  function syncLangButtons() {
    var btns = el.langRow.querySelectorAll('.lang-btn');
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle('is-active', btns[i].getAttribute('data-lang') === state.lang);
    }
  }

  // ---------- SCREENS ----------
  function showScreen(name) {
    ['start', 'game', 'end'].forEach(function (n) {
      el['screen_' + n].classList.toggle('is-active', n === name);
    });
  }

  // ---------- DECK BUILD ----------
  function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    }
    return arr;
  }

  function buildDeck() {
    var pool = [];
    var langData = DATA[state.lang] || {};
    CATEGORIES.forEach(function (c) {
      if (!state.cats[c.key]) return;
      var cards = langData[c.key] || [];
      cards.forEach(function (card) {
        pool.push({ c: card.c, i: card.i, f: card.f, cat: c.key, icon: c.icon });
      });
    });
    shuffle(pool);
    return pool.slice(0, TOTAL_CARDS);
  }

  function selectedCount() {
    var n = 0;
    CATEGORIES.forEach(function (c) { if (state.cats[c.key]) n++; });
    return n;
  }

  // total de targetes disponibles a les categories seleccionades (idioma actual)
  function availableCount() {
    var n = 0;
    var langData = DATA[state.lang] || {};
    CATEGORIES.forEach(function (c) {
      if (state.cats[c.key]) n += (langData[c.key] || []).length;
    });
    return n;
  }

  // ---------- CARD RENDERING ----------
  function cardHTML(card) {
    return '' +
      '<span class="card-chip"><span class="chip-icon material-symbols-outlined">' + card.icon + '</span>' + t('cats')[card.cat] + '</span>' +
      '<div class="card-concept">' + escapeHTML(card.c) + '</div>' +
      '<div class="card-foot"><span class="foot-left">← ' + t('avoid') + '</span><span class="foot-right">' + t('include') + ' →</span></div>' +
      '<div class="card-stamp stamp-avoid">' + t('avoid') + '</div>' +
      '<div class="card-stamp stamp-include">' + t('include') + '</div>';
  }

  function escapeHTML(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // renderitza fins a 3 targetes (top + 2 de fons)
  function renderDeck() {
    // elimina targetes existents (però manté els swipe-hint)
    var old = el.deck.querySelectorAll('.card');
    for (var i = 0; i < old.length; i++) old[i].remove();

    var remaining = state.deck.length - state.index;
    var visible = Math.min(3, remaining);
    // renderitzem de fons a davant perquè el top quedi a sobre en el DOM
    for (var k = visible - 1; k >= 0; k--) {
      var card = state.deck[state.index + k];
      var node = document.createElement('div');
      node.className = 'card' + (k === 1 ? ' stack-1' : k === 2 ? ' stack-2' : '');
      node.innerHTML = cardHTML(card);
      el.deck.appendChild(node);
      if (k === 0) attachDrag(node);
    }
  }

  // ---------- DRAG / SWIPE ----------
  function attachDrag(node) {
    var startX = 0, startY = 0, dx = 0, dy = 0, dragging = false;
    var stampInclude = node.querySelector('.stamp-include');
    var stampAvoid = node.querySelector('.stamp-avoid');

    function deckWidth() { return el.deck.clientWidth || 320; }

    function onDown(e) {
      if (state.locked || !state.running) return;
      dragging = true;
      var p = point(e);
      startX = p.x; startY = p.y; dx = 0; dy = 0;
      node.style.transition = 'none';
      node.setPointerCapture && e.pointerId != null && node.setPointerCapture(e.pointerId);
    }
    function onMove(e) {
      if (!dragging) return;
      var p = point(e);
      dx = p.x - startX; dy = p.y - startY;
      var rot = dx / 18;
      node.style.transform = 'translate(' + dx + 'px,' + dy + 'px) rotate(' + rot + 'deg)';
      var ratio = dx / deckWidth();
      var mag = Math.min(1, Math.abs(ratio) / SWIPE_THRESHOLD);
      stampInclude.style.opacity = dx > 0 ? mag : 0;
      stampAvoid.style.opacity = dx < 0 ? mag : 0;
      el.hintRight.style.opacity = dx > 0 ? mag * 0.9 : 0;
      el.hintLeft.style.opacity = dx < 0 ? mag * 0.9 : 0;
    }
    function onUp() {
      if (!dragging) return;
      dragging = false;
      el.hintRight.style.opacity = 0;
      el.hintLeft.style.opacity = 0;
      var ratio = dx / deckWidth();
      if (Math.abs(ratio) >= SWIPE_THRESHOLD) {
        commitSwipe(node, dx > 0 ? 'right' : 'left');
      } else {
        node.style.transition = 'transform .28s cubic-bezier(.2,.8,.3,1)';
        node.style.transform = '';
        stampInclude.style.opacity = 0;
        stampAvoid.style.opacity = 0;
      }
    }

    node.addEventListener('pointerdown', onDown);
    node.addEventListener('pointermove', onMove);
    node.addEventListener('pointerup', onUp);
    node.addEventListener('pointercancel', onUp);
  }

  function point(e) {
    if (e.touches && e.touches[0]) return { x: e.touches[0].clientX, y: e.touches[0].clientY };
    return { x: e.clientX, y: e.clientY };
  }

  // llança la targeta programàticament (botons/teclat)
  function flingTop(direction) {
    if (state.locked || !state.running) return;
    var node = el.deck.querySelector('.card:not(.stack-1):not(.stack-2)');
    if (!node) return;
    commitSwipe(node, direction);
  }

  function commitSwipe(node, direction) {
    if (state.locked) return;
    state.locked = true;

    var card = state.deck[state.index];
    var chosenInclude = (direction === 'right');
    var correct = (chosenInclude ? 1 : 0) === card.i;

    // anima la sortida
    var off = (direction === 'right' ? 1 : -1) * (el.deck.clientWidth + 200);
    node.style.transition = 'transform .38s ease, opacity .38s ease';
    node.style.transform = 'translate(' + off + 'px,' + (Math.random() * 40 - 20) + 'px) rotate(' + (direction === 'right' ? 22 : -22) + 'deg)';
    node.style.opacity = '0';
    node.classList.add(correct ? 'flash-ok' : 'flash-bad');

    if (correct) {
      state.score += POINTS_OK;
      state.hits++;
    } else {
      state.score += POINTS_KO;
      state.errors++;
    }
    updateHUD();

    if (correct) {
      window.setTimeout(function () { advance(); }, 300);
    } else {
      // congela i mostra el micro-aprenentatge
      window.setTimeout(function () { showFeedback(card); }, 260);
    }
  }

  function advance() {
    state.index++;
    if (state.index >= state.deck.length || state.index >= TOTAL_CARDS) {
      endGame();
      return;
    }
    renderDeck();
    updateHUD();
    state.locked = false;
  }

  // ---------- FEEDBACK ----------
  function showFeedback(card) {
    pauseTimer();
    el.fbConcept.textContent = card.c;
    var correctIsInclude = card.i === 1;
    el.fbCorrect.textContent = correctIsInclude ? t('correctInclude') : t('correctAvoid');
    el.fbCorrect.className = 'feedback-correct ' + (correctIsInclude ? 'is-include' : 'is-avoid');
    el.fbText.textContent = card.f || '';
    el.feedback.classList.add('is-open');
  }

  function closeFeedback() {
    el.feedback.classList.remove('is-open');
    if (state.running) resumeTimer();
    advance();
  }

  // ---------- HUD / TIMER ----------
  function fmtTime(s) {
    var m = Math.floor(s / 60);
    var ss = s % 60;
    return m + ':' + (ss < 10 ? '0' : '') + ss;
  }

  function updateHUD() {
    el.hudTime.textContent = fmtTime(Math.max(0, Math.ceil(state.timeLeft)));
    el.hudProgress.textContent = Math.min(state.index, TOTAL_CARDS) + '/' + TOTAL_CARDS;
    el.hudScore.textContent = state.score;
    var pct = Math.max(0, state.timeLeft) / state.gameTime * 100;
    el.timebar.style.width = pct + '%';
    var low = state.timeLeft <= 10;
    el.timebar.classList.toggle('is-low', low);
    el.hudTimer.classList.toggle('is-low', low);
  }

  function startTimer() {
    stopTimer();
    var last = null;
    state.timerId = window.setInterval(function () {
      var now = performance.now();
      if (last == null) { last = now; return; }
      var d = (now - last) / 1000; last = now;
      state.timeLeft -= d;
      if (state.timeLeft <= 0) {
        state.timeLeft = 0;
        updateHUD();
        endGame();
        return;
      }
      updateHUD();
    }, 100);
  }
  function pauseTimer() { stopTimer(); }
  function resumeTimer() { if (state.running) startTimer(); }
  function stopTimer() { if (state.timerId) { clearInterval(state.timerId); state.timerId = null; } }

  // ---------- GAME FLOW ----------
  function startGame() {
    if (selectedCount() === 0) { el.startWarning.hidden = false; return; }
    el.startWarning.hidden = true;

    // animació de "selecció aleatòria" abans d'arrencar
    var tpl = I18N[state.lang].loaderText;
    el.loaderText.innerHTML = tpl
      .replace('{n}', TOTAL_CARDS)
      .replace('{avail}', availableCount());
    el.loader.classList.add('is-open');
    window.setTimeout(beginRound, 1600);
  }

  function beginRound() {
    el.loader.classList.remove('is-open');

    state.deck = buildDeck();
    state.index = 0;
    state.score = 0;
    state.hits = 0;
    state.errors = 0;
    state.gameTime = DIFFICULTIES[state.difficulty] || DIFFICULTIES.standard;
    state.timeLeft = state.gameTime;
    state.running = true;
    state.locked = false;

    showScreen('game');
    renderDeck();
    updateHUD();
    startTimer();
  }

  function endGame() {
    state.running = false;
    state.locked = true;
    stopTimer();
    el.feedback.classList.remove('is-open');

    var played = state.hits + state.errors;
    var rankIdx = rankFor(state.score);
    var ranks = I18N[state.lang].ranks;
    var badges = ['💨', '🧪', '🔍', '🧭', '🏆'];

    el.endRank.textContent = ranks[rankIdx];
    el.endRankBadge.textContent = badges[rankIdx];
    el.endScore.textContent = state.score;
    el.endHits.textContent = state.hits;
    el.endErrors.textContent = state.errors;
    el.endPlayed.textContent = played;

    showScreen('end');
  }

  function rankFor(score) {
    // màxim teòric 150
    if (score >= 120) return 4;
    if (score >= 85) return 3;
    if (score >= 45) return 2;
    if (score >= 10) return 1;
    return 0;
  }

  // ---------- CONFIG PANEL ----------
  function openConfig() {
    renderCatList();
    syncLangButtons();
    syncLevelButtons();
    el.configBackdrop.classList.add('is-open');
    el.configPanel.classList.add('is-open');
    el.configPanel.setAttribute('aria-hidden', 'false');
  }
  function closeConfig() {
    el.configBackdrop.classList.remove('is-open');
    el.configPanel.classList.remove('is-open');
    el.configPanel.setAttribute('aria-hidden', 'true');
  }
  function applyConfig() {
    savePrefs();
    applyI18n();
    renderCatList();
    updateStartStats();
    // actualitza avís d'inici si cal
    if (selectedCount() > 0) el.startWarning.hidden = true;
    closeConfig();
  }

  // ---------- INIT ----------
  function cacheDom() {
    el.screen_start = $('screen-start');
    el.screen_game = $('screen-game');
    el.screen_end = $('screen-end');
    el.deck = $('deck');
    el.hintLeft = el.deck.querySelector('.swipe-hint-left');
    el.hintRight = el.deck.querySelector('.swipe-hint-right');
    el.hudTime = $('hud-time');
    el.hudProgress = $('hud-progress');
    el.hudScore = $('hud-score');
    el.hudTimer = document.querySelector('.hud-timer');
    el.timebar = $('timebar');
    el.startWarning = $('start-warning');
    el.loader = $('loader');
    el.loaderText = $('loader-text');
    el.feedback = $('feedback');
    el.fbConcept = $('feedback-concept');
    el.fbCorrect = $('feedback-correct');
    el.fbText = $('feedback-text');
    el.configPanel = $('config-panel');
    el.configBackdrop = $('config-backdrop');
    el.catList = $('cat-list');
    el.langRow = $('lang-row');
    el.levelRow = $('level-row');
    el.endRank = $('end-rank');
    el.endRankBadge = $('end-rank-badge');
    el.endScore = $('end-score');
    el.endHits = $('end-hits');
    el.endErrors = $('end-errors');
    el.endPlayed = $('end-played');
    el.dbCardsVal = $('start-db-cards');
    el.dbCatsVal = $('start-db-cats');
    el.dbSelVal = $('start-db-sel');
  }

  function bindEvents() {
    $('btn-start').addEventListener('click', startGame);
    $('btn-replay').addEventListener('click', function () { showScreen('start'); });
    $('btn-left').addEventListener('click', function () { flingTop('left'); });
    $('btn-right').addEventListener('click', function () { flingTop('right'); });
    $('btn-continue').addEventListener('click', closeFeedback);

    $('btn-config').addEventListener('click', openConfig);
    $('btn-config-close').addEventListener('click', closeConfig);
    $('btn-config-apply').addEventListener('click', applyConfig);
    el.configBackdrop.addEventListener('click', closeConfig);

    var langBtns = el.langRow.querySelectorAll('.lang-btn');
    for (var i = 0; i < langBtns.length; i++) {
      langBtns[i].addEventListener('click', function () {
        state.lang = this.getAttribute('data-lang');
        syncLangButtons();
        applyI18n();
        renderCatList();
      });
    }

    var levelBtns = el.levelRow.querySelectorAll('.level-btn');
    for (var j = 0; j < levelBtns.length; j++) {
      levelBtns[j].addEventListener('click', function () {
        state.difficulty = this.getAttribute('data-level');
        syncLevelButtons();
        updateStartMeta();
      });
    }

    // teclat
    document.addEventListener('keydown', function (e) {
      if (el.feedback.classList.contains('is-open')) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); closeFeedback(); }
        return;
      }
      if (!state.running) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); flingTop('left'); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); flingTop('right'); }
    });
  }

  function init() {
    cacheDom();
    loadPrefs();
    state.lang = resolveInitialLang();
    console.log('[Rumb Lab] Lang resolution details:', {
      resolved: state.lang,
      hadSavedLang: hadSavedLang,
      browserLang: browserLang(),
      navigatorLanguages: navigator.languages,
      navigatorLanguage: navigator.language
    });
    savePrefs();   // recorda l'idioma resolt per a càrregues posteriors sense paràmetre
    bindEvents();
    applyI18n();
    renderCatList();
    syncLangButtons();
    syncLevelButtons();
    showScreen('start');

    if (isFirstTimeInSession()) {
      openConfig();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
