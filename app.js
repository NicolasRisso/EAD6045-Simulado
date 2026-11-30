(function () {
  "use strict";

  /* ========================================================================
     CONSTANTS & STORAGE KEYS
     ======================================================================== */
  const CANONICAL_AULAS = [
    "Aula 1: Fundamentos & SEM",
    "Aula 2: PLS-SEM Prático & CMB",
    "Aula 3: Cópula Gaussiana",
    "Aula 4: PLS-SEM Avançado & NCA",
    "Aula 5: CB-SEM & RNAs (SEM-ANN)",
    "Aula 6: Moderação & fsQCA"
  ];

  const LETTERS = ["A", "B", "C", "D", "E"];
  const SIMULADO_COUNT = 50;
  const SIMULADO_SECONDS = 120 * 60; // 2 hours

  const STORAGE_KEYS = {
    theme: "ead6045_theme",
    progress: "ead6045_progress_v1",
    activeSimulado: "ead6045_active_simulado_v1"
  };

  /* ========================================================================
     STATE
     ======================================================================== */
  let ALL_QUESTIONS = [];
  let QUESTIONS_BY_ID = new Map();
  let ALL_AULAS = [];
  let CHEATSHEET_DATA = [];

  let progress = loadProgress();
  let currentView = "home";
  let treinoQtyHome = "10";
  let treinoQtyTab = "10";
  let cheatSelectedAula = "ALL";
  let cheatSearchQuery = "";

  let quiz = null; // Active quiz session object
  let lastResult = null; // Last completed session for Results view
  let resFilter = "all";

  let modalConfirmCallback = null;
  let toastTimeout = null;

  /* ========================================================================
     DOM REFERENCES
     ======================================================================== */
  const $ = (id) => document.getElementById(id);

  const views = {
    home: $("view-home"),
    treino: $("view-treino"),
    quiz: $("view-quiz"),
    results: $("view-results"),
    cheatsheet: $("view-cheatsheet")
  };

  /* ========================================================================
     SAFE STORAGE & UTILITIES
     ======================================================================== */
  function safeGetStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function safeSetStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_) {
      // Ignore storage quota or private mode errors
    }
  }

  function safeRemoveStorage(key) {
    try {
      window.localStorage.removeItem(key);
    } catch (_) {
      // Ignore
    }
  }

  function defaultProgress() {
    return {
      byQuestion: {},
      wrongSet: {},
      examsCompleted: 0,
      bestExamPct: null
    };
  }

  function loadProgress() {
    const raw = safeGetStorage(STORAGE_KEYS.progress);
    if (!raw) return defaultProgress();
    try {
      const parsed = JSON.parse(raw);
      return {
        byQuestion: parsed && typeof parsed.byQuestion === "object" && parsed.byQuestion ? parsed.byQuestion : {},
        wrongSet: parsed && typeof parsed.wrongSet === "object" && parsed.wrongSet ? parsed.wrongSet : {},
        examsCompleted: Number(parsed && parsed.examsCompleted) || 0,
        bestExamPct: parsed && typeof parsed.bestExamPct === "number" ? parsed.bestExamPct : null
      };
    } catch (_) {
      return defaultProgress();
    }
  }

  function saveProgress() {
    safeSetStorage(STORAGE_KEYS.progress, JSON.stringify(progress));
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeText(str) {
    return String(str == null ? "" : str)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function formatDuration(totalSeconds) {
    const secs = Math.max(0, Math.floor(totalSeconds));
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    const pad = (n) => String(n).padStart(2, "0");
    if (h > 0) {
      return `${pad(h)}:${pad(m)}:${pad(s)}`;
    }
    return `${pad(m)}:${pad(s)}`;
  }

  function formatCountdown(totalSeconds) {
    const secs = Math.max(0, Math.floor(totalSeconds));
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function showToast(message) {
    const el = $("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.remove("hidden");
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      el.classList.add("hidden");
    }, 3200);
  }

  /* ========================================================================
     DATA INITIALIZATION
     ======================================================================== */
  function initData() {
    const warnings = [];

    if (Array.isArray(window.EAD6045_QUESTIONS) && window.EAD6045_QUESTIONS.length > 0) {
      ALL_QUESTIONS = window.EAD6045_QUESTIONS.filter((q) => {
        return (
          q &&
          q.id != null &&
          typeof q.enunciado === "string" &&
          Array.isArray(q.opcoes) &&
          q.opcoes.length >= 2 &&
          typeof q.correta === "number" &&
          q.correta >= 0 &&
          q.correta < q.opcoes.length
        );
      }).map((q) => ({
        id: String(q.id),
        aula: String(q.aula || "Geral"),
        tema: String(q.tema || "Revisão"),
        enunciado: q.enunciado,
        opcoes: q.opcoes.map((o) => String(o)),
        correta: q.correta,
        explicacao: String(q.explicacao || "Sem explicação cadastrada."),
        dica: String(q.dica || "")
      }));

      QUESTIONS_BY_ID = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));
    } else {
      ALL_QUESTIONS = [];
      QUESTIONS_BY_ID = new Map();
      warnings.push("Banco de questões (questions.js) não encontrado ou vazio.");
    }

    // Build ordered list of aulas (canonical order first, then any additional)
    const foundAulas = new Set(ALL_QUESTIONS.map((q) => q.aula));
    ALL_AULAS = CANONICAL_AULAS.filter((a) => foundAulas.has(a) || ALL_QUESTIONS.length === 0);
    foundAulas.forEach((a) => {
      if (!ALL_AULAS.includes(a)) ALL_AULAS.push(a);
    });

    if (Array.isArray(window.EAD6045_CHEATSHEET) && window.EAD6045_CHEATSHEET.length > 0) {
      CHEATSHEET_DATA = window.EAD6045_CHEATSHEET.filter((s) => s && typeof s === "object").map((s) => ({
        aula: String(s.aula || "Geral"),
        titulo: String(s.titulo || s.aula || "Resumo"),
        resumo: String(s.resumo || ""),
        itens: Array.isArray(s.itens)
          ? s.itens
              .filter((it) => it && typeof it === "object")
              .map((it) => ({
                termo: String(it.termo || ""),
                valor: String(it.valor || ""),
                detalhe: String(it.detalhe || "")
              }))
          : []
      }));
    } else {
      CHEATSHEET_DATA = [];
      warnings.push("Cola 80/20 (cheatsheet.js) não encontrada ou vazia.");
    }

    if (warnings.length > 0) {
      $("data-alert-msg").textContent = warnings.join(" ");
      $("data-alert").classList.remove("hidden");
    } else {
      $("data-alert").classList.add("hidden");
    }

    // Clean up any stale wrongSet IDs no longer in bank
    if (ALL_QUESTIONS.length > 0) {
      Object.keys(progress.wrongSet).forEach((id) => {
        if (!QUESTIONS_BY_ID.has(id)) {
          delete progress.wrongSet[id];
        }
      });
    }
  }

  /* ========================================================================
     THEME MANAGEMENT
     ======================================================================== */
  function initTheme() {
    const saved = safeGetStorage(STORAGE_KEYS.theme);
    const prefersDark =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = saved === "dark" || saved === "light" ? saved : prefersDark ? "dark" : "light";
    applyTheme(theme);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const isDark = theme === "dark";
    $("theme-icon").textContent = isDark ? "☀️" : "🌙";
    $("theme-label").textContent = isDark ? "Claro" : "Escuro";
    safeSetStorage(STORAGE_KEYS.theme, theme);
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    applyTheme(current === "dark" ? "light" : "dark");
  }

  /* ========================================================================
     MODAL DIALOG
     ======================================================================== */
  function openModal({ title, message, confirmText = "Confirmar", cancelText = "Cancelar", onConfirm }) {
    $("modal-title").textContent = title;
    $("modal-message").textContent = message;
    $("modal-btn-confirm").textContent = confirmText;
    $("modal-btn-cancel").textContent = cancelText;
    modalConfirmCallback = onConfirm || null;
    $("modal-backdrop").classList.remove("hidden");
    $("modal-btn-confirm").focus();
  }

  function closeModal() {
    $("modal-backdrop").classList.add("hidden");
    modalConfirmCallback = null;
  }

  function isModalOpen() {
    return !$("modal-backdrop").classList.contains("hidden");
  }

  /* ========================================================================
     NAVIGATION
     ======================================================================== */
  function navigateTo(viewName) {
    if (!views[viewName]) return;

    // If leaving an active simulado via top nav, save state & pause timer
    if (currentView === "quiz" && viewName !== "quiz" && quiz) {
      pauseQuizTimer();
      if (quiz.mode === "simulado") {
        persistActiveSimulado();
      }
    }

    Object.keys(views).forEach((k) => {
      views[k].classList.toggle("hidden", k !== viewName);
    });

    document.querySelectorAll(".nav-tab").forEach((btn) => {
      const navTarget = btn.getAttribute("data-nav");
      btn.classList.toggle("is-active", navTarget === viewName);
    });

    currentView = viewName;

    if (viewName === "home") {
      renderDashboard();
    } else if (viewName === "treino") {
      renderTreinoSelectors();
    } else if (viewName === "cheatsheet") {
      renderCheatsheet();
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ========================================================================
     DASHBOARD & TREINO SELECTORS
     ======================================================================== */
  function getWrongQuestionIds() {
    return Object.keys(progress.wrongSet).filter((id) => QUESTIONS_BY_ID.has(id));
  }

  function getOverallStats() {
    const totalBank = ALL_QUESTIONS.length;
    let uniqueAnswered = 0;
    let totalAttempts = 0;
    let totalCorrect = 0;

    Object.keys(progress.byQuestion).forEach((id) => {
      const entry = progress.byQuestion[id];
      if (!entry || !entry.attempts) return;
      if (QUESTIONS_BY_ID.has(id)) uniqueAnswered++;
      totalAttempts += entry.attempts;
      totalCorrect += entry.correct || 0;
    });

    const accuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : null;
    const wrongCount = getWrongQuestionIds().length;

    return { totalBank, uniqueAnswered, totalAttempts, totalCorrect, accuracy, wrongCount };
  }

  function renderDashboard() {
    const stats = getOverallStats();
    const examTarget = Math.min(SIMULADO_COUNT, ALL_QUESTIONS.length);

    // Hero info & buttons
    const btnStartSim = $("btn-start-simulado");
    if (ALL_QUESTIONS.length === 0) {
      btnStartSim.disabled = true;
      btnStartSim.textContent = "Banco de questões indisponível";
      $("hero-bank-info").innerHTML = "<span>Verifique o arquivo questions.js</span>";
    } else {
      btnStartSim.disabled = false;
      btnStartSim.textContent = `Iniciar Simulado da Prova (${examTarget} questões • 2h)`;
      $("hero-bank-info").innerHTML = `
        <span>${examTarget} questões sorteadas</span>
        <span>•</span>
        <span>120 minutos</span>
        <span>•</span>
        <span>Banco com ${ALL_QUESTIONS.length} questões nas ${ALL_AULAS.length} aulas</span>
      `;
    }

    // Resume active simulado button
    const savedSim = loadActiveSimulado();
    const btnResume = $("btn-resume-simulado");
    if (savedSim && savedSim.questionIds && savedSim.questionIds.length > 0) {
      const answeredCount = savedSim.answers.filter((a) => a !== null).length;
      btnResume.textContent = `Retomar Simulado (${answeredCount}/${savedSim.questionIds.length} • ${formatCountdown(savedSim.remainingSec)})`;
      btnResume.classList.remove("hidden");
    } else {
      btnResume.classList.add("hidden");
    }

    // KPI Cards
    $("stat-answered").textContent = `${stats.uniqueAnswered} / ${stats.totalBank}`;
    $("stat-attempts").textContent =
      stats.totalAttempts === 1
        ? "1 resposta registrada"
        : `${stats.totalAttempts} respostas registradas`;

    $("stat-accuracy").textContent = stats.accuracy === null ? "—" : `${stats.accuracy}%`;
    $("stat-accuracy-sub").textContent =
      stats.totalAttempts > 0
        ? `${stats.totalCorrect} acertos de ${stats.totalAttempts} tentativas`
        : "Responda questões para calcular";

    $("stat-wrong-count").textContent = String(stats.wrongCount);
    const btnQuickWrong = $("btn-review-wrong-quick");
    btnQuickWrong.disabled = stats.wrongCount === 0;
    btnQuickWrong.textContent =
      stats.wrongCount > 0 ? `Treinar ${stats.wrongCount} erro(s) agora →` : "Nenhum erro pendente";

    $("stat-exams-done").textContent = String(progress.examsCompleted);
    $("stat-best-score").textContent =
      progress.bestExamPct === null ? "Melhor nota: —" : `Melhor nota: ${progress.bestExamPct}%`;

    // Performance by Aula
    renderHomeAulaStats();

    // Update Treino selectors
    renderTreinoSelectors();
  }

  function renderHomeAulaStats() {
    const container = $("home-aula-stats");
    if (ALL_AULAS.length === 0) {
      container.innerHTML = `<div class="empty-state">Nenhuma aula carregada.</div>`;
      return;
    }

    const html = ALL_AULAS.map((aula) => {
      const aulaQuestions = ALL_QUESTIONS.filter((q) => q.aula === aula);
      let attempts = 0;
      let correct = 0;
      let uniqueDone = 0;

      aulaQuestions.forEach((q) => {
        const st = progress.byQuestion[q.id];
        if (st && st.attempts > 0) {
          uniqueDone++;
          attempts += st.attempts;
          correct += st.correct || 0;
        }
      });

      const pct = attempts > 0 ? Math.round((correct / attempts) * 100) : null;
      const barClass = pct === null ? "" : pct >= 75 ? "is-ok" : pct >= 50 ? "is-warn" : "is-err";
      const pctLabel = pct === null ? "Sem dados" : `${pct}% acerto`;

      return `
        <div class="aula-stat-row">
          <div class="aula-stat-top">
            <span class="aula-stat-name">${escapeHtml(aula)}</span>
            <span class="aula-stat-numbers">${pctLabel} · ${uniqueDone}/${aulaQuestions.length}</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill ${barClass}" style="width: ${pct === null ? 0 : pct}%"></div>
          </div>
        </div>
      `;
    }).join("");

    container.innerHTML = html;
  }

  function buildAulaSelectOptions() {
    const wrongCount = getWrongQuestionIds().length;
    const parts = [
      `<option value="ALL">Todas as Aulas (${ALL_QUESTIONS.length})</option>`,
      `<option value="WRONG">Apenas Erros Anteriores (${wrongCount})</option>`
    ];

    ALL_AULAS.forEach((aula) => {
      const count = ALL_QUESTIONS.filter((q) => q.aula === aula).length;
      parts.push(`<option value="${escapeHtml(aula)}">${escapeHtml(aula)} (${count})</option>`);
    });

    return parts.join("");
  }

  function renderTreinoSelectors() {
    const optionsHtml = buildAulaSelectOptions();

    const selHome = $("treino-aula-select");
    const prevHome = selHome.value || "ALL";
    selHome.innerHTML = optionsHtml;
    if (Array.from(selHome.options).some((o) => o.value === prevHome)) {
      selHome.value = prevHome;
    }

    const selTab = $("treino-tab-aula-select");
    const prevTab = selTab.value || "ALL";
    selTab.innerHTML = optionsHtml;
    if (Array.from(selTab.options).some((o) => o.value === prevTab)) {
      selTab.value = prevTab;
    }

    updateTreinoAvailability("home");
    updateTreinoAvailability("tab");
  }

  function getFilteredPool(aulaFilter) {
    if (aulaFilter === "WRONG") {
      const wrongIds = new Set(getWrongQuestionIds());
      return ALL_QUESTIONS.filter((q) => wrongIds.has(q.id));
    }
    if (aulaFilter === "ALL") {
      return ALL_QUESTIONS.slice();
    }
    return ALL_QUESTIONS.filter((q) => q.aula === aulaFilter);
  }

  function updateTreinoAvailability(source) {
    const sel = source === "home" ? $("treino-aula-select") : $("treino-tab-aula-select");
    const hint = source === "home" ? $("treino-availability-hint") : $("treino-tab-availability-hint");
    const btn = source === "home" ? $("btn-start-treino") : $("btn-start-treino-tab");
    const qty = source === "home" ? treinoQtyHome : treinoQtyTab;

    const pool = getFilteredPool(sel.value);
    const desired = qty === "ALL" ? pool.length : Math.min(Number(qty), pool.length);

    if (pool.length === 0) {
      hint.textContent =
        sel.value === "WRONG"
          ? "Você ainda não tem questões erradas pendentes para revisar."
          : "Nenhuma questão disponível para este filtro.";
      btn.disabled = true;
    } else {
      hint.textContent = `Disponíveis: ${pool.length} questão(ões) • Sessão será criada com ${desired}.`;
      btn.disabled = false;
    }
  }

  /* ========================================================================
     PROPORTIONAL SAMPLING FOR SIMULADO (50 QUESTIONS)
     ======================================================================== */
  function sampleProportionalQuestions(targetCount) {
    const total = ALL_QUESTIONS.length;
    const desired = Math.min(targetCount, total);
    if (desired === total) {
      return shuffleArray(ALL_QUESTIONS);
    }

    // Group questions by aula
    const groups = [];
    const byAula = new Map();
    ALL_QUESTIONS.forEach((q) => {
      if (!byAula.has(q.aula)) byAula.set(q.aula, []);
      byAula.get(q.aula).push(q);
    });

    byAula.forEach((list, aula) => {
      const exact = (desired * list.length) / total;
      const floorVal = Math.floor(exact);
      groups.push({
        aula,
        list: shuffleArray(list),
        quota: floorVal,
        remainder: exact - floorVal
      });
    });

    // Distribute remaining slots via Largest Remainder Method
    let allocated = groups.reduce((acc, g) => acc + g.quota, 0);
    let remaining = desired - allocated;

    // Ensure every non-empty aula gets at least 1 if possible
    if (desired >= groups.length) {
      groups.forEach((g) => {
        if (g.quota === 0 && g.list.length > 0 && remaining > 0) {
          g.quota = 1;
          remaining--;
        }
      });
    }

    groups.sort((a, b) => b.remainder - a.remainder);
    for (let i = 0; i < groups.length && remaining > 0; i++) {
      if (groups[i].quota < groups[i].list.length) {
        groups[i].quota++;
        remaining--;
      }
    }

    // Collect & shuffle final exam
    const selected = [];
    groups.forEach((g) => {
      selected.push(...g.list.slice(0, g.quota));
    });

    return shuffleArray(selected);
  }

  /* ========================================================================
     QUIZ SESSION LIFECYCLE
     ======================================================================== */
  function persistActiveSimulado() {
    if (!quiz || quiz.mode !== "simulado") return;
    const payload = {
      questionIds: quiz.questions.map((q) => q.id),
      index: quiz.index,
      answers: quiz.answers,
      flagged: quiz.flagged,
      remainingSec: quiz.remainingSec,
      elapsedSec: quiz.elapsedSec,
      timerHidden: quiz.timerHidden
    };
    safeSetStorage(STORAGE_KEYS.activeSimulado, JSON.stringify(payload));
  }

  function loadActiveSimulado() {
    const raw = safeGetStorage(STORAGE_KEYS.activeSimulado);
    if (!raw) return null;
    try {
      const data = JSON.parse(raw);
      if (!data || !Array.isArray(data.questionIds) || data.questionIds.length === 0) return null;
      const valid = data.questionIds.every((id) => QUESTIONS_BY_ID.has(id));
      return valid ? data : null;
    } catch (_) {
      return null;
    }
  }

  function clearActiveSimulado() {
    safeRemoveStorage(STORAGE_KEYS.activeSimulado);
  }

  function startSimulado() {
    if (ALL_QUESTIONS.length === 0) {
      showToast("Banco de questões indisponível.");
      return;
    }

    const existing = loadActiveSimulado();
    if (existing) {
      openModal({
        title: "Iniciar novo simulado?",
        message: "Existe um simulado em andamento salvo. Iniciar um novo irá substituir o simulado anterior.",
        confirmText: "Iniciar Novo",
        onConfirm: () => {
          clearActiveSimulado();
          launchNewSimulado();
        }
      });
      return;
    }

    launchNewSimulado();
  }

  function launchNewSimulado() {
    const sampled = sampleProportionalQuestions(SIMULADO_COUNT);
    quiz = {
      mode: "simulado",
      title: "Simulado da Prova",
      questions: sampled,
      index: 0,
      answers: new Array(sampled.length).fill(null),
      revealed: new Array(sampled.length).fill(false),
      flagged: new Array(sampled.length).fill(false),
      remainingSec: SIMULADO_SECONDS,
      elapsedSec: 0,
      timerPaused: false,
      timerHidden: false,
      timerInterval: null
    };

    persistActiveSimulado();
    openQuizView();
  }

  function resumeSimulado() {
    const saved = loadActiveSimulado();
    if (!saved) {
      showToast("Nenhum simulado em andamento encontrado.");
      renderDashboard();
      return;
    }

    const qs = saved.questionIds.map((id) => QUESTIONS_BY_ID.get(id)).filter(Boolean);
    if (qs.length === 0) {
      clearActiveSimulado();
      renderDashboard();
      return;
    }

    quiz = {
      mode: "simulado",
      title: "Simulado da Prova",
      questions: qs,
      index: Math.min(saved.index || 0, qs.length - 1),
      answers: Array.isArray(saved.answers) && saved.answers.length === qs.length
        ? saved.answers
        : new Array(qs.length).fill(null),
      revealed: new Array(qs.length).fill(false),
      flagged: Array.isArray(saved.flagged) && saved.flagged.length === qs.length
        ? saved.flagged
        : new Array(qs.length).fill(false),
      remainingSec: typeof saved.remainingSec === "number" ? saved.remainingSec : SIMULADO_SECONDS,
      elapsedSec: typeof saved.elapsedSec === "number" ? saved.elapsedSec : 0,
      timerPaused: false,
      timerHidden: Boolean(saved.timerHidden),
      timerInterval: null
    };

    openQuizView();
  }

  function startTreino(aulaFilter, qty) {
    const pool = getFilteredPool(aulaFilter);
    if (pool.length === 0) {
      showToast("Nenhuma questão disponível para o filtro selecionado.");
      return;
    }

    const shuffled = shuffleArray(pool);
    const count = qty === "ALL" ? shuffled.length : Math.min(Number(qty), shuffled.length);
    const selected = shuffled.slice(0, count);

    startTreinoWithQuestions(selected, aulaFilter === "WRONG" ? "Treino • Erros Anteriores" : "Treino Rápido");
  }

  function startTreinoWithQuestions(questionList, label) {
    if (!questionList || questionList.length === 0) return;

    quiz = {
      mode: "treino",
      title: label || "Treino Rápido",
      questions: shuffleArray(questionList),
      index: 0,
      answers: new Array(questionList.length).fill(null),
      revealed: new Array(questionList.length).fill(false),
      flagged: new Array(questionList.length).fill(false),
      remainingSec: 0,
      elapsedSec: 0,
      timerPaused: false,
      timerHidden: false,
      timerInterval: null
    };

    openQuizView();
  }

  function openQuizView() {
    navigateTo("quiz");
    setupQuizChrome();
    renderCurrentQuestion();
    renderQuestionMap();
    startQuizTimer();
  }

  function setupQuizChrome() {
    const isSim = quiz.mode === "simulado";
    $("quiz-mode-badge").textContent = quiz.title;
    $("quiz-mode-badge").className = isSim ? "pill pill-accent" : "pill";
    $("quiz-timer-wrap").classList.toggle("hidden", !isSim);
    $("btn-quiz-finish").textContent = isSim ? "Finalizar Simulado" : "Encerrar Treino";
    updateTimerDisplay();
  }

  function startQuizTimer() {
    stopQuizTimer();
    quiz.timerInterval = setInterval(() => {
      if (!quiz || quiz.timerPaused) return;
      quiz.elapsedSec++;
      if (quiz.mode === "simulado") {
        quiz.remainingSec--;
        updateTimerDisplay();
        if (quiz.elapsedSec % 10 === 0) {
          persistActiveSimulado();
        }
        if (quiz.remainingSec <= 0) {
          quiz.remainingSec = 0;
          updateTimerDisplay();
          stopQuizTimer();
          showToast("Tempo esgotado! Finalizando o simulado automaticamente.");
          finalizeQuiz();
        }
      }
    }, 1000);
  }

  function pauseQuizTimer() {
    if (!quiz) return;
    quiz.timerPaused = true;
    updateTimerDisplay();
  }

  function stopQuizTimer() {
    if (quiz && quiz.timerInterval) {
      clearInterval(quiz.timerInterval);
      quiz.timerInterval = null;
    }
  }

  function updateTimerDisplay() {
    if (!quiz || quiz.mode !== "simulado") return;
    const pill = $("quiz-timer-pill");
    const display = $("quiz-timer-display");
    const btnPause = $("btn-timer-pause");
    const btnHide = $("btn-timer-hide");

    display.textContent = quiz.timerHidden ? "••:••" : formatCountdown(quiz.remainingSec);
    pill.classList.toggle("is-low", quiz.remainingSec <= 600 && !quiz.timerPaused);
    pill.classList.toggle("is-paused", quiz.timerPaused);
    btnPause.textContent = quiz.timerPaused ? "Retomar" : "Pausar";
    btnHide.textContent = quiz.timerHidden ? "Mostrar" : "Ocultar";
  }

  /* ========================================================================
     QUIZ RENDERING & INTERACTION
     ======================================================================== */
  function renderCurrentQuestion() {
    if (!quiz) return;
    const q = quiz.questions[quiz.index];
    const total = quiz.questions.length;
    const selected = quiz.answers[quiz.index];
    const isRevealed = quiz.revealed[quiz.index];
    const isFlagged = quiz.flagged[quiz.index];
    const isTreino = quiz.mode === "treino";

    // Header progress
    $("quiz-progress-text").textContent = `Questão ${quiz.index + 1} de ${total}`;
    const answeredCount = quiz.answers.filter((a, i) => a !== null || quiz.revealed[i]).length;
    $("quiz-progress-bar").style.width = `${Math.round((answeredCount / total) * 100)}%`;
    $("nav-answered-counter").textContent = `${answeredCount}/${total}`;

    // Tags & Flag
    $("q-aula-tag").textContent = q.aula;
    $("q-tema-tag").textContent = q.tema;

    const btnFlag = $("btn-flag-question");
    btnFlag.classList.toggle("is-flagged", isFlagged);
    btnFlag.setAttribute("aria-pressed", String(isFlagged));
    btnFlag.textContent = isFlagged ? "⚑ Marcada para revisão" : "⚑ Marcar para revisão";

    // Enunciado
    $("q-enunciado").textContent = `${quiz.index + 1}. ${q.enunciado}`;

    // Options
    const optionsEl = $("q-options");
    optionsEl.innerHTML = q.opcoes
      .map((text, idx) => {
        const classes = ["option-btn"];
        if (isTreino && isRevealed) {
          if (idx === q.correta) {
            classes.push("is-correct");
          } else if (idx === selected) {
            classes.push("is-wrong");
          }
        } else if (idx === selected) {
          classes.push("is-selected");
        }

        const disabledAttr = isTreino && isRevealed ? "disabled" : "";
        return `
          <button
            type="button"
            class="${classes.join(" ")}"
            data-opt-idx="${idx}"
            role="radio"
            aria-checked="${idx === selected ? "true" : "false"}"
            ${disabledAttr}
          >
            <span class="option-letter">${LETTERS[idx] || idx + 1}</span>
            <span class="option-text">${escapeHtml(text)}</span>
          </button>
        `;
      })
      .join("");

    // Treino inline actions & feedback
    const treinoBar = $("treino-actions-bar");
    const feedbackBox = $("q-feedback-box");

    if (isTreino) {
      treinoBar.classList.toggle("hidden", isRevealed);
      $("btn-confirm-answer").disabled = selected === null;

      if (isRevealed) {
        const isCorrect = selected === q.correta;
        feedbackBox.classList.remove("hidden", "is-ok", "is-err");
        if (selected === null) {
          feedbackBox.classList.add("is-err");
          $("q-feedback-status").textContent = `Gabarito exibido — Alternativa correta: ${LETTERS[q.correta]}`;
        } else if (isCorrect) {
          feedbackBox.classList.add("is-ok");
          $("q-feedback-status").textContent = `✓ Resposta correta! (${LETTERS[q.correta]})`;
        } else {
          feedbackBox.classList.add("is-err");
          $("q-feedback-status").textContent = `✕ Incorreta — Você marcou ${LETTERS[selected]}, a correta é ${LETTERS[q.correta]}`;
        }
        $("q-feedback-explicacao").textContent = q.explicacao;
        if (q.dica) {
          $("q-feedback-dica").textContent = q.dica;
          $("q-feedback-dica-wrap").classList.remove("hidden");
        } else {
          $("q-feedback-dica-wrap").classList.add("hidden");
        }
      } else {
        feedbackBox.classList.add("hidden");
      }
    } else {
      treinoBar.classList.add("hidden");
      feedbackBox.classList.add("hidden");
    }

    // Prev / Next buttons
    $("btn-prev-q").disabled = quiz.index === 0;
    const btnNext = $("btn-next-q");
    if (quiz.index === total - 1) {
      btnNext.textContent = isTreino ? "Ver Resumo →" : "Finalizar Simulado →";
    } else {
      btnNext.textContent = "Próxima →";
    }
  }

  function renderQuestionMap() {
    if (!quiz) return;
    const grid = $("question-map-grid");
    const isTreino = quiz.mode === "treino";

    grid.innerHTML = quiz.questions
      .map((q, i) => {
        const classes = ["map-cell"];
        const ans = quiz.answers[i];
        const rev = quiz.revealed[i];

        if (i === quiz.index) {
          classes.push("is-current");
        } else if (isTreino && rev) {
          classes.push(ans === q.correta ? "is-ok" : "is-err");
        } else if (ans !== null) {
          classes.push("is-answered");
        }

        if (quiz.flagged[i]) {
          classes.push("is-flagged");
        }

        return `
          <button
            type="button"
            class="${classes.join(" ")}"
            data-map-idx="${i}"
            aria-label="Ir para questão ${i + 1}"
          >${i + 1}</button>
        `;
      })
      .join("");
  }

  function selectOption(optIdx) {
    if (!quiz) return;
    if (quiz.mode === "treino" && quiz.revealed[quiz.index]) return;
    const q = quiz.questions[quiz.index];
    if (optIdx < 0 || optIdx >= q.opcoes.length) return;

    quiz.answers[quiz.index] = optIdx;
    if (quiz.mode === "simulado") {
      persistActiveSimulado();
    }
    renderCurrentQuestion();
    renderQuestionMap();
  }

  function revealTreinoAnswer(fromRevealButton) {
    if (!quiz || quiz.mode !== "treino") return;
    if (quiz.revealed[quiz.index]) return;

    const q = quiz.questions[quiz.index];
    const chosen = quiz.answers[quiz.index];
    if (!fromRevealButton && chosen === null) return;

    quiz.revealed[quiz.index] = true;

    // Persist progress immediately in Treino mode
    const isCorrect = chosen === q.correta;
    recordQuestionResult(q, isCorrect);
    saveProgress();

    renderCurrentQuestion();
    renderQuestionMap();
  }

  function toggleFlagCurrent() {
    if (!quiz) return;
    quiz.flagged[quiz.index] = !quiz.flagged[quiz.index];
    if (quiz.mode === "simulado") {
      persistActiveSimulado();
    }
    renderCurrentQuestion();
    renderQuestionMap();
  }

  function goToQuestion(newIdx) {
    if (!quiz) return;
    if (newIdx < 0 || newIdx >= quiz.questions.length) return;
    quiz.index = newIdx;
    if (quiz.mode === "simulado") {
      persistActiveSimulado();
    }
    renderCurrentQuestion();
    renderQuestionMap();
  }

  function recordQuestionResult(q, isCorrect) {
    const existing = progress.byQuestion[q.id] || {
      attempts: 0,
      correct: 0,
      lastCorrect: false,
      lastAula: q.aula
    };
    existing.attempts += 1;
    if (isCorrect) {
      existing.correct += 1;
      delete progress.wrongSet[q.id];
    } else {
      progress.wrongSet[q.id] = true;
    }
    existing.lastCorrect = isCorrect;
    existing.lastAula = q.aula;
    progress.byQuestion[q.id] = existing;
  }

  function promptFinishQuiz() {
    if (!quiz) return;
    const total = quiz.questions.length;
    const unanswered = quiz.answers.filter((a) => a === null).length;

    if (quiz.mode === "simulado") {
      const msg =
        unanswered > 0
          ? `Você ainda tem ${unanswered} de ${total} questão(ões) em branco. Deseja finalizar o simulado e ver seu gabarito agora?`
          : `Todas as ${total} questões foram respondidas. Deseja entregar o simulado e ver seu resultado?`;

      openModal({
        title: "Finalizar Simulado?",
        message: msg,
        confirmText: "Finalizar e Ver Gabarito",
        onConfirm: finalizeQuiz
      });
    } else {
      finalizeQuiz();
    }
  }

  function promptExitQuiz() {
    if (!quiz) {
      navigateTo("home");
      return;
    }

    if (quiz.mode === "simulado") {
      openModal({
        title: "Pausar e sair do simulado?",
        message: "Seu progresso e cronômetro ficarão salvos para você retomar depois pelo botão no Início.",
        confirmText: "Salvar e Sair",
        onConfirm: () => {
          pauseQuizTimer();
          persistActiveSimulado();
          navigateTo("home");
        }
      });
    } else {
      stopQuizTimer();
      quiz = null;
      navigateTo("home");
    }
  }

  function finalizeQuiz() {
    if (!quiz) return;
    stopQuizTimer();

    const session = quiz;
    let correctCount = 0;
    let wrongCount = 0;
    let blankCount = 0;

    const items = session.questions.map((q, idx) => {
      const chosen = session.answers[idx];
      let status = "blank";
      if (chosen === null) {
        blankCount++;
        status = "blank";
      } else if (chosen === q.correta) {
        correctCount++;
        status = "correct";
      } else {
        wrongCount++;
        status = "wrong";
      }

      // Record progress for simulado (or unrevealed answered questions in treino)
      if (session.mode === "simulado") {
        if (chosen !== null) {
          recordQuestionResult(q, status === "correct");
        } else {
          // Blank in simulado counts as wrong for review pool
          progress.wrongSet[q.id] = true;
        }
      } else if (session.mode === "treino" && !session.revealed[idx] && chosen !== null) {
        recordQuestionResult(q, status === "correct");
      }

      return { question: q, chosen, status, index: idx };
    });

    const total = session.questions.length;
    const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;

    if (session.mode === "simulado") {
      progress.examsCompleted += 1;
      if (progress.bestExamPct === null || pct > progress.bestExamPct) {
        progress.bestExamPct = pct;
      }
      clearActiveSimulado();
    }

    saveProgress();

    lastResult = {
      mode: session.mode,
      title: session.title,
      total,
      correctCount,
      wrongCount,
      blankCount,
      pct,
      elapsedSec: session.elapsedSec,
      items
    };

    quiz = null;
    resFilter = "all";
    renderResults();
    navigateTo("results");
  }

  /* ========================================================================
     RESULTS VIEW
     ======================================================================== */
  function renderResults() {
    if (!lastResult) return;
    const r = lastResult;

    $("res-mode-label").textContent =
      r.mode === "simulado" ? "Resultado do Simulado Oficial" : `Resumo — ${r.title}`;
    $("res-score-big").textContent = `${r.correctCount} / ${r.total} — ${r.pct}%`;

    let verdict = "";
    if (r.pct >= 85) {
      verdict = "Excelente desempenho! Domínio sólido dos conceitos e cutoffs de EAD6045.";
    } else if (r.pct >= 70) {
      verdict = "Bom aproveitamento! Revise os erros pontuais abaixo para consolidar o 80/20.";
    } else if (r.pct >= 50) {
      verdict = "No caminho certo, mas há lacunas importantes. Foque nas aulas destacadas abaixo.";
    } else {
      verdict = "Momento ideal para revisar a Cola 80/20 e refazer as questões erradas por aula.";
    }
    $("res-summary-line").textContent = verdict;

    $("res-time-spent").textContent = `Tempo: ${formatDuration(r.elapsedSec)}`;
    $("res-correct-chip").textContent = `Acertos: ${r.correctCount}`;
    $("res-wrong-chip").textContent = `Erros: ${r.wrongCount}`;
    $("res-blank-chip").textContent = `Em branco: ${r.blankCount}`;

    const missedCount = r.wrongCount + r.blankCount;
    const btnRetryWrong = $("btn-res-retry-wrong");
    btnRetryWrong.disabled = missedCount === 0;
    btnRetryWrong.textContent =
      missedCount > 0 ? `Treinar Apenas Erradas (${missedCount})` : "Nenhuma questão errada!";

    // Breakdown by Aula
    renderResultsAulaBreakdown(r);

    // Filter Pills counts
    const pills = $("res-filter-pills").querySelectorAll(".filter-pill");
    const counts = {
      all: r.total,
      wrong: r.wrongCount + r.blankCount,
      correct: r.correctCount,
      blank: r.blankCount
    };
    const labels = {
      all: "Todas",
      wrong: "Erradas / Branco",
      correct: "Acertadas",
      blank: "Em Branco"
    };
    pills.forEach((pill) => {
      const key = pill.getAttribute("data-res-filter");
      pill.textContent = `${labels[key]} (${counts[key]})`;
      pill.classList.toggle("is-active", key === resFilter);
    });

    renderResultsQuestionList();
  }

  function renderResultsAulaBreakdown(r) {
    const map = new Map();
    r.items.forEach((item) => {
      const a = item.question.aula;
      if (!map.has(a)) map.set(a, { aula: a, total: 0, correct: 0 });
      const entry = map.get(a);
      entry.total++;
      if (item.status === "correct") entry.correct++;
    });

    // Preserve canonical order
    const ordered = [];
    ALL_AULAS.forEach((a) => {
      if (map.has(a)) ordered.push(map.get(a));
    });
    map.forEach((v, k) => {
      if (!ALL_AULAS.includes(k)) ordered.push(v);
    });

    const container = $("res-aula-breakdown");
    container.innerHTML = ordered
      .map((entry) => {
        const pct = Math.round((entry.correct / entry.total) * 100);
        const needsFocus = pct < 70;
        const barClass = pct >= 75 ? "is-ok" : pct >= 50 ? "is-warn" : "is-err";

        return `
          <div class="aula-stat-row ${needsFocus ? "is-focus" : ""}">
            <div class="aula-stat-top">
              <span class="aula-stat-name">
                ${escapeHtml(entry.aula)}
                ${needsFocus ? `<span class="aula-focus-badge">Focar revisão</span>` : ""}
              </span>
              <span class="aula-stat-numbers">${entry.correct}/${entry.total} (${pct}%)</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill ${barClass}" style="width: ${pct}%"></div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderResultsQuestionList() {
    if (!lastResult) return;
    const container = $("res-questions-list");

    const filtered = lastResult.items.filter((item) => {
      if (resFilter === "wrong") return item.status === "wrong" || item.status === "blank";
      if (resFilter === "correct") return item.status === "correct";
      if (resFilter === "blank") return item.status === "blank";
      return true;
    });

    if (filtered.length === 0) {
      container.innerHTML = `<div class="empty-state">Nenhuma questão corresponde a este filtro.</div>`;
      return;
    }

    container.innerHTML = filtered
      .map((item) => {
        const q = item.question;
        const statusClass =
          item.status === "correct" ? "is-ok" : item.status === "wrong" ? "is-err" : "is-blank";
        const statusText =
          item.status === "correct"
            ? "✓ Acertou"
            : item.status === "wrong"
              ? `✕ Errou (marcou ${LETTERS[item.chosen]})`
              : "○ Em branco";

        const optsHtml = q.opcoes
          .map((opt, idx) => {
            const cls = ["review-option"];
            let marker = `${LETTERS[idx]})`;
            if (idx === q.correta) {
              cls.push("is-correct");
              marker = `✓ ${LETTERS[idx]})`;
            } else if (idx === item.chosen && item.status === "wrong") {
              cls.push("is-wrong-choice");
              marker = `✕ ${LETTERS[idx]})`;
            }
            return `<li class="${cls.join(" ")}"><strong>${marker}</strong> <span>${escapeHtml(opt)}</span></li>`;
          })
          .join("");

        const dicaHtml = q.dica
          ? `<div class="tip-callout"><strong>Dica 80/20:</strong> ${escapeHtml(q.dica)}</div>`
          : "";

        return `
          <article class="review-card ${statusClass}">
            <div class="review-card-top">
              <div class="question-tags">
                <span class="tag tag-aula">${escapeHtml(q.aula)}</span>
                <span class="tag tag-tema">${escapeHtml(q.tema)}</span>
              </div>
              <span class="review-status-badge ${statusClass}">${statusText}</span>
            </div>
            <div class="review-enunciado">${item.index + 1}. ${escapeHtml(q.enunciado)}</div>
            <ul class="review-options">${optsHtml}</ul>
            <p class="review-explanation"><strong>Explicação:</strong> ${escapeHtml(q.explicacao)}</p>
            ${dicaHtml}
          </article>
        `;
      })
      .join("");
  }

  /* ========================================================================
     CHEATSHEET VIEW (COLA 80/20)
     ======================================================================== */
  function renderCheatsheetFilters() {
    const container = $("cheat-aula-filters");
    const aulas = [];
    CHEATSHEET_DATA.forEach((sec) => {
      if (!aulas.includes(sec.aula)) aulas.push(sec.aula);
    });

    const buttons = [
      `<button type="button" class="filter-pill ${cheatSelectedAula === "ALL" ? "is-active" : ""}" data-cheat-aula="ALL">Todas (${CHEATSHEET_DATA.length})</button>`
    ];

    aulas.forEach((aula) => {
      const shortLabel = aula.includes(":") ? aula.split(":")[0] : aula;
      buttons.push(
        `<button type="button" class="filter-pill ${cheatSelectedAula === aula ? "is-active" : ""}" data-cheat-aula="${escapeHtml(aula)}" title="${escapeHtml(aula)}">${escapeHtml(shortLabel)}</button>`
      );
    });

    container.innerHTML = buttons.join("");
  }

  function renderCheatsheet() {
    renderCheatsheetFilters();

    const container = $("cheatsheet-content");
    const counter = $("cheat-match-count");

    if (CHEATSHEET_DATA.length === 0) {
      counter.textContent = "0 itens";
      container.innerHTML = `<div class="panel empty-state">A Cola 80/20 ainda não foi carregada (verifique cheatsheet.js).</div>`;
      return;
    }

    const qNorm = normalizeText(cheatSearchQuery);
    let totalMatchedItems = 0;
    const sectionsHtml = [];

    CHEATSHEET_DATA.forEach((sec) => {
      if (cheatSelectedAula !== "ALL" && sec.aula !== cheatSelectedAula) return;

      const secHeaderMatches =
        !qNorm ||
        normalizeText(sec.aula).includes(qNorm) ||
        normalizeText(sec.titulo).includes(qNorm) ||
        normalizeText(sec.resumo).includes(qNorm);

      const matchedItems = sec.itens.filter((it) => {
        if (!qNorm || secHeaderMatches) return true;
        return (
          normalizeText(it.termo).includes(qNorm) ||
          normalizeText(it.valor).includes(qNorm) ||
          normalizeText(it.detalhe).includes(qNorm)
        );
      });

      if (!secHeaderMatches && matchedItems.length === 0) return;

      totalMatchedItems += matchedItems.length;

      const itemsHtml = matchedItems
        .map((it) => {
          return `
            <div class="cheat-item">
              <div class="cheat-item-top">
                <span class="cheat-termo">${escapeHtml(it.termo)}</span>
                ${it.valor ? `<span class="cheat-valor">${escapeHtml(it.valor)}</span>` : ""}
              </div>
              <p class="cheat-detalhe">${escapeHtml(it.detalhe)}</p>
            </div>
          `;
        })
        .join("");

      sectionsHtml.push(`
        <section class="panel">
          <div class="cheat-card-header">
            <span class="tag tag-aula">${escapeHtml(sec.aula)}</span>
            <h2>${escapeHtml(sec.titulo)}</h2>
            ${sec.resumo ? `<p class="cheat-resumo">${escapeHtml(sec.resumo)}</p>` : ""}
          </div>
          <div class="cheat-items-grid">
            ${itemsHtml || `<div class="empty-state">Sem itens nesta seção.</div>`}
          </div>
        </section>
      `);
    });

    counter.textContent = `${totalMatchedItems} ${totalMatchedItems === 1 ? "item" : "itens"}`;

    if (sectionsHtml.length === 0) {
      container.innerHTML = `
        <div class="panel empty-state">
          Nenhum item encontrado para "<strong>${escapeHtml(cheatSearchQuery)}</strong>". Tente outro termo ou limpe o filtro de aula.
        </div>
      `;
    } else {
      container.innerHTML = sectionsHtml.join("");
    }
  }

  /* ========================================================================
     EVENT BINDINGS
     ======================================================================== */
  function bindEvents() {
    // Top navigation & brand
    $("btn-brand-home").addEventListener("click", () => navigateTo("home"));
    $("btn-theme-toggle").addEventListener("click", toggleTheme);

    document.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-nav");
        navigateTo(target);
      });
    });

    // Home actions
    $("btn-start-simulado").addEventListener("click", startSimulado);
    $("btn-resume-simulado").addEventListener("click", resumeSimulado);

    $("btn-review-wrong-quick").addEventListener("click", () => {
      startTreino("WRONG", "ALL");
    });

    $("btn-open-cheatsheet-home").addEventListener("click", () => navigateTo("cheatsheet"));

    $("btn-reset-progress").addEventListener("click", () => {
      openModal({
        title: "Resetar todo o progresso?",
        message:
          "Isso apagará suas estatísticas, histórico de acertos por aula, lista de erros para revisar e eventual simulado em andamento. Seu tema (claro/escuro) será mantido.",
        confirmText: "Sim, resetar tudo",
        onConfirm: () => {
          progress = defaultProgress();
          saveProgress();
          clearActiveSimulado();
          renderDashboard();
          showToast("Progresso resetado com sucesso.");
        }
      });
    });

    // Treino Home Form
    $("treino-aula-select").addEventListener("change", () => updateTreinoAvailability("home"));
    document.querySelectorAll("[data-qty]").forEach((btn) => {
      btn.addEventListener("click", () => {
        treinoQtyHome = btn.getAttribute("data-qty");
        document.querySelectorAll("[data-qty]").forEach((b) => b.classList.toggle("is-active", b === btn));
        updateTreinoAvailability("home");
      });
    });
    $("form-treino-home").addEventListener("submit", (e) => {
      e.preventDefault();
      startTreino($("treino-aula-select").value, treinoQtyHome);
    });

    // Treino Tab Form
    $("treino-tab-aula-select").addEventListener("change", () => updateTreinoAvailability("tab"));
    document.querySelectorAll("[data-qty-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        treinoQtyTab = btn.getAttribute("data-qty-tab");
        document.querySelectorAll("[data-qty-tab]").forEach((b) => b.classList.toggle("is-active", b === btn));
        updateTreinoAvailability("tab");
      });
    });
    $("form-treino-tab").addEventListener("submit", (e) => {
      e.preventDefault();
      startTreino($("treino-tab-aula-select").value, treinoQtyTab);
    });

    // Quiz Controls
    $("q-options").addEventListener("click", (e) => {
      const btn = e.target.closest(".option-btn");
      if (!btn || btn.disabled) return;
      selectOption(Number(btn.getAttribute("data-opt-idx")));
    });

    $("btn-confirm-answer").addEventListener("click", () => revealTreinoAnswer(false));
    $("btn-reveal-answer").addEventListener("click", () => revealTreinoAnswer(true));
    $("btn-flag-question").addEventListener("click", toggleFlagCurrent);

    $("btn-prev-q").addEventListener("click", () => {
      if (quiz && quiz.index > 0) goToQuestion(quiz.index - 1);
    });

    $("btn-next-q").addEventListener("click", () => {
      if (!quiz) return;
      if (quiz.index < quiz.questions.length - 1) {
        goToQuestion(quiz.index + 1);
      } else {
        promptFinishQuiz();
      }
    });

    $("question-map-grid").addEventListener("click", (e) => {
      const cell = e.target.closest(".map-cell");
      if (!cell) return;
      goToQuestion(Number(cell.getAttribute("data-map-idx")));
    });

    $("btn-timer-pause").addEventListener("click", () => {
      if (!quiz) return;
      quiz.timerPaused = !quiz.timerPaused;
      updateTimerDisplay();
    });

    $("btn-timer-hide").addEventListener("click", () => {
      if (!quiz) return;
      quiz.timerHidden = !quiz.timerHidden;
      persistActiveSimulado();
      updateTimerDisplay();
    });

    $("btn-quiz-finish").addEventListener("click", promptFinishQuiz);
    $("btn-quiz-exit").addEventListener("click", promptExitQuiz);

    // Results Controls
    $("res-filter-pills").addEventListener("click", (e) => {
      const pill = e.target.closest(".filter-pill");
      if (!pill) return;
      resFilter = pill.getAttribute("data-res-filter");
      $("res-filter-pills").querySelectorAll(".filter-pill").forEach((p) => {
        p.classList.toggle("is-active", p === pill);
      });
      renderResultsQuestionList();
    });

    $("btn-res-retry-wrong").addEventListener("click", () => {
      if (!lastResult) return;
      const missed = lastResult.items
        .filter((it) => it.status === "wrong" || it.status === "blank")
        .map((it) => it.question);
      if (missed.length > 0) {
        startTreinoWithQuestions(missed, "Revisão de Erros");
      }
    });

    $("btn-res-new-simulado").addEventListener("click", launchNewSimulado);
    $("btn-res-go-home").addEventListener("click", () => navigateTo("home"));

    // Cheatsheet Controls
    const searchInput = $("cheat-search-input");
    const clearBtn = $("btn-cheat-clear");

    searchInput.addEventListener("input", () => {
      cheatSearchQuery = searchInput.value;
      clearBtn.classList.toggle("hidden", cheatSearchQuery.length === 0);
      renderCheatsheet();
    });

    clearBtn.addEventListener("click", () => {
      searchInput.value = "";
      cheatSearchQuery = "";
      clearBtn.classList.add("hidden");
      renderCheatsheet();
      searchInput.focus();
    });

    $("cheat-aula-filters").addEventListener("click", (e) => {
      const pill = e.target.closest(".filter-pill");
      if (!pill) return;
      cheatSelectedAula = pill.getAttribute("data-cheat-aula");
      renderCheatsheet();
    });

    // Modal Controls
    $("modal-btn-cancel").addEventListener("click", closeModal);
    $("modal-btn-confirm").addEventListener("click", () => {
      const cb = modalConfirmCallback;
      closeModal();
      if (typeof cb === "function") cb();
    });
    $("modal-backdrop").addEventListener("click", (e) => {
      if (e.target === $("modal-backdrop")) closeModal();
    });

    // Keyboard Shortcuts
    document.addEventListener("keydown", handleKeydown);
  }

  function handleKeydown(e) {
    if (isModalOpen()) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeModal();
      }
      return;
    }

    if (currentView !== "quiz" || !quiz) return;

    const tag = document.activeElement && document.activeElement.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    const key = e.key;

    // 1-5 or A-E to select option
    if (/^[1-5]$/.test(key)) {
      e.preventDefault();
      selectOption(Number(key) - 1);
      return;
    }

    const upper = key.toUpperCase();
    const letterIdx = LETTERS.indexOf(upper);
    if (letterIdx !== -1 && key.length === 1) {
      e.preventDefault();
      selectOption(letterIdx);
      return;
    }

    if (key === "ArrowLeft") {
      e.preventDefault();
      if (quiz.index > 0) goToQuestion(quiz.index - 1);
      return;
    }

    if (key === "ArrowRight") {
      e.preventDefault();
      if (quiz.index < quiz.questions.length - 1) goToQuestion(quiz.index + 1);
      return;
    }

    if (upper === "M") {
      e.preventDefault();
      toggleFlagCurrent();
      return;
    }

    if (key === "Enter") {
      // Allow Enter on option buttons to confirm/advance, but respect focus on other action buttons
      const active = document.activeElement;
      if (active && active.tagName === "BUTTON" && !active.classList.contains("option-btn")) {
        return;
      }
      e.preventDefault();
      if (quiz.mode === "treino") {
        if (!quiz.revealed[quiz.index]) {
          if (quiz.answers[quiz.index] !== null) {
            revealTreinoAnswer(false);
          }
        } else if (quiz.index < quiz.questions.length - 1) {
          goToQuestion(quiz.index + 1);
        } else {
          promptFinishQuiz();
        }
      } else {
        if (quiz.index < quiz.questions.length - 1) {
          goToQuestion(quiz.index + 1);
        } else {
          promptFinishQuiz();
        }
      }
    }
  }

  /* ========================================================================
     BOOTSTRAP
     ======================================================================== */
  function init() {
    initTheme();
    initData();
    bindEvents();
    renderDashboard();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
