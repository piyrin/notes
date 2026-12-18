(function () {
  "use strict";

  const STORAGE_KEY = "whu_co_mock_exams_v3";

  const state = {
    currentExamId: null,
    filterMode: "all", // all | wrong | pending
    theme: "light",
    exams: {}, // examId -> { submitted, answers: {}, rubricChecks: {}, remainingSec, timerRunning, bestScore }
    timerInterval: null
  };

  function loadStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          state.theme = parsed.theme === "dark" ? "dark" : "light";
          state.exams = parsed.exams || {};
          if (parsed.currentExamId) state.currentExamId = parsed.currentExamId;
        }
      }
    } catch (e) {
      // Ignore storage error
    }
  }

  function saveStorage() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          theme: state.theme,
          currentExamId: state.currentExamId,
          exams: state.exams
        })
      );
    } catch (e) {
      // Ignore storage error
    }
  }

  function getExamState(examId) {
    const exam = getExamById(examId);
    const defaultSec = (exam && exam.durationMin ? exam.durationMin : 120) * 60;
    if (!state.exams[examId]) {
      state.exams[examId] = {
        submitted: false,
        answers: {},
        rubricChecks: {},
        remainingSec: defaultSec,
        timerRunning: true,
        bestScore: null
      };
    }
    return state.exams[examId];
  }

  function getExamById(examId) {
    return (window.EXAM_BANK || []).find((ex) => ex.id === examId) || (window.EXAM_BANK || [])[0];
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatInline(text) {
    // Allow simple **bold**, `code`, and ^sup safely after escaping
    let out = escapeHtml(text);
    out = out.replace(/`([^`]+)`/g, "<code>$1</code>");
    out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    out = out.replace(/\^(-?\d+|[a-zA-Z]+)/g, "<sup>$1</sup>");
    return out;
  }

  function renderRichContent(content) {
    if (!content) return "";
    if (typeof content === "string") {
      return content
        .split(/\n{2,}/)
        .map((p) => `<p>${formatInline(p).replace(/\n/g, "<br>")}</p>`)
        .join("");
    }
    if (Array.isArray(content)) {
      return content
        .map((block) => {
          if (block.type === "p") return `<p>${formatInline(block.text)}</p>`;
          if (block.type === "code") return `<pre><code>${escapeHtml(block.text)}</code></pre>`;
          if (block.type === "table") {
            const thead = `<tr>${block.headers.map((h) => `<th>${formatInline(h)}</th>`).join("")}</tr>`;
            const tbody = block.rows
              .map((r) => `<tr>${r.map((c) => `<td>${formatInline(c)}</td>`).join("")}</tr>`)
              .join("");
            return `<div class="table-wrap"><table class="ref-table"><thead>${thead}</thead><tbody>${tbody}</tbody></table></div>`;
          }
          return "";
        })
        .join("");
    }
    return "";
  }

  // Normalization helpers for auto-grading blanks and tables
  function normalizeRegAliases(s) {
    return s
      .toLowerCase()
      .replace(/\bzero\b/g, "x0")
      .replace(/\bra\b/g, "x1")
      .replace(/\bsp\b/g, "x2")
      .replace(/\ba0\b/g, "x10")
      .replace(/\ba1\b/g, "x11")
      .replace(/\ba2\b/g, "x12")
      .replace(/\ba3\b/g, "x13")
      .replace(/\ba4\b/g, "x14")
      .replace(/\ba5\b/g, "x15")
      .replace(/\bt0\b/g, "x5")
      .replace(/\bt1\b/g, "x6")
      .replace(/\bt2\b/g, "x7")
      .replace(/\bs0\b/g, "x8")
      .replace(/\bs1\b/g, "x9");
  }

  function matchAnswer(userRaw, spec) {
    const u = String(userRaw == null ? "" : userRaw).trim();
    if (!u) return false;

    const accepted = Array.isArray(spec.accept) ? spec.accept : [spec.accept];
    const kind = spec.match || "exact";

    if (kind === "number") {
      const cleaned = u.replace(/,/g, "").replace(/[a-zA-Z%]+$/g, "").trim();
      const numU = Number(cleaned);
      if (Number.isNaN(numU)) return false;
      const tol = spec.tol != null ? spec.tol : 0.015;
      return accepted.some((a) => {
        const numA = Number(String(a).replace(/,/g, ""));
        return !Number.isNaN(numA) && Math.abs(numU - numA) <= tol;
      });
    }

    if (kind === "percent") {
      const cleaned = u.replace(/%/g, "").trim();
      const numU = Number(cleaned);
      if (Number.isNaN(numU)) return false;
      const tol = spec.tol != null ? spec.tol : 0.05;
      return accepted.some((a) => {
        const numA = Number(String(a).replace(/%/g, "").trim());
        return !Number.isNaN(numA) && Math.abs(numU - numA) <= tol;
      });
    }

    if (kind === "hex") {
      const normU = u.toLowerCase().replace(/\s+/g, "").replace(/^0x/, "").replace(/^0+/, "") || "0";
      return accepted.some((a) => {
        const normA = String(a).toLowerCase().replace(/\s+/g, "").replace(/^0x/, "").replace(/^0+/, "") || "0";
        return normU === normA;
      });
    }

    if (kind === "binary") {
      const normU = u.replace(/[\s_]+/g, "");
      return accepted.some((a) => normU === String(a).replace(/[\s_]+/g, ""));
    }

    if (kind === "set") {
      const normU = u.toUpperCase().replace(/[^A-Z0-9]/g, "").split("").sort().join("");
      return accepted.some((a) => normU === String(a).toUpperCase().replace(/[^A-Z0-9]/g, "").split("").sort().join(""));
    }

    if (kind === "code") {
      const norm = (str) =>
        normalizeRegAliases(str)
          .replace(/,\s*/g, ",")
          .replace(/\s+/g, " ")
          .replace(/\(\s+/g, "(")
          .replace(/\s+\)/g, ")")
          .trim();
      const nu = norm(u);
      return accepted.some((a) => nu === norm(String(a)));
    }

    if (kind === "fraction") {
      const norm = (str) => str.toLowerCase().replace(/\s+/g, "").replace(/^\+/, "");
      const nu = norm(u);
      if (accepted.some((a) => nu === norm(String(a)))) return true;
      // Also evaluate simple a/b if numeric
      const evalFrac = (s) => {
        const m = s.match(/^(-?\d+)\/(\d+)$/);
        if (m) return Number(m[1]) / Number(m[2]);
        const n = Number(s);
        return Number.isNaN(n) ? null : n;
      };
      const vu = evalFrac(nu);
      if (vu !== null) {
        return accepted.some((a) => {
          const va = evalFrac(norm(String(a)));
          return va !== null && Math.abs(vu - va) <= 1e-6;
        });
      }
      return false;
    }

    // default exact / alias (case-insensitive, trim extra spaces)
    const normExact = (str) => str.toLowerCase().replace(/\s+/g, " ").replace(/,/g, "").trim();
    const nu = normExact(u);
    return accepted.some((a) => nu === normExact(String(a)));
  }

  function roundScore(x) {
    return Math.round(x * 100) / 100;
  }

  function evaluateQuestion(examState, q) {
    const ans = examState.answers;
    if (q.type === "mcq") {
      const userIdx = ans[q.id];
      const answered = userIdx !== undefined && userIdx !== null && userIdx !== "";
      const correct = answered && Number(userIdx) === q.answer;
      return {
        max: q.points,
        autoMax: q.points,
        autoEarned: correct ? q.points : 0,
        rubricMax: 0,
        rubricEarned: 0,
        answered,
        status: !examState.submitted ? (answered ? "filled" : "idle") : correct ? "correct" : "wrong"
      };
    }

    if (q.type === "blanks") {
      let filledCount = 0;
      let earned = 0;
      const itemResults = q.items.map((item) => {
        const val = ans[item.id] || "";
        if (String(val).trim() !== "") filledCount++;
        const ok = examState.submitted ? matchAnswer(val, item) : false;
        if (ok) earned += item.points;
        return { id: item.id, ok, val };
      });
      earned = roundScore(earned);
      const answered = filledCount > 0;
      const allCorrect = examState.submitted && earned >= q.points - 1e-6;
      return {
        max: q.points,
        autoMax: q.points,
        autoEarned: examState.submitted ? earned : 0,
        rubricMax: 0,
        rubricEarned: 0,
        answered,
        itemResults,
        status: !examState.submitted ? (answered ? "filled" : "idle") : allCorrect ? "correct" : "wrong"
      };
    }

    if (q.type === "table") {
      let filledCount = 0;
      let earned = 0;
      const cellResults = {};
      q.rows.forEach((row, rIdx) => {
        row.cells.forEach((cell, cIdx) => {
          if (cell && typeof cell === "object" && cell.input) {
            const key = cell.id || `${q.id}_r${rIdx}_c${cIdx}`;
            const val = ans[key] || "";
            if (String(val).trim() !== "") filledCount++;
            const ok = examState.submitted ? matchAnswer(val, cell) : false;
            if (ok) earned += cell.points;
            cellResults[key] = { ok, val, accept: cell.accept };
          }
        });
      });
      earned = roundScore(earned);
      const answered = filledCount > 0;
      const allCorrect = examState.submitted && earned >= q.points - 1e-6;
      return {
        max: q.points,
        autoMax: q.points,
        autoEarned: examState.submitted ? earned : 0,
        rubricMax: 0,
        rubricEarned: 0,
        answered,
        cellResults,
        status: !examState.submitted ? (answered ? "filled" : "idle") : allCorrect ? "correct" : "wrong"
      };
    }

    if (q.type === "open") {
      const val = ans[q.id] || "";
      const answered = String(val).trim() !== "";
      let rubricEarned = 0;
      let anyChecked = false;
      (q.rubric || []).forEach((item, idx) => {
        const rKey = `${q.id}_rubric_${idx}`;
        if (examState.rubricChecks[rKey]) {
          rubricEarned += item.points;
          anyChecked = true;
        }
      });
      rubricEarned = roundScore(rubricEarned);
      let status = answered ? "filled" : "idle";
      if (examState.submitted) {
        if (!anyChecked && !examState.rubricChecks[`${q.id}_reviewed`]) {
          status = "pending";
        } else if (rubricEarned >= q.points - 1e-6) {
          status = "correct";
        } else {
          status = "wrong";
        }
      }
      return {
        max: q.points,
        autoMax: 0,
        autoEarned: 0,
        rubricMax: q.points,
        rubricEarned: examState.submitted ? rubricEarned : 0,
        answered,
        anyReviewed: anyChecked || !!examState.rubricChecks[`${q.id}_reviewed`],
        status
      };
    }

    // composite question with subparts
    if (q.type === "composite") {
      let max = 0;
      let autoMax = 0;
      let autoEarned = 0;
      let rubricMax = 0;
      let rubricEarned = 0;
      let anyAnswered = false;
      let anyPending = false;
      const partResults = {};

      q.parts.forEach((part) => {
        const res = evaluateQuestion(examState, part);
        partResults[part.id] = res;
        max += res.max;
        autoMax += res.autoMax;
        autoEarned += res.autoEarned;
        rubricMax += res.rubricMax;
        rubricEarned += res.rubricEarned;
        if (res.answered) anyAnswered = true;
        if (res.status === "pending") anyPending = true;
      });
      max = roundScore(max);
      autoEarned = roundScore(autoEarned);
      rubricEarned = roundScore(rubricEarned);
      const totalEarned = roundScore(autoEarned + rubricEarned);

      let status = anyAnswered ? "filled" : "idle";
      if (examState.submitted) {
        if (anyPending) status = "pending";
        else if (totalEarned >= max - 1e-6) status = "correct";
        else status = "wrong";
      }

      return {
        max,
        autoMax: roundScore(autoMax),
        autoEarned,
        rubricMax: roundScore(rubricMax),
        rubricEarned,
        answered: anyAnswered,
        partResults,
        status
      };
    }

    return { max: 0, autoMax: 0, autoEarned: 0, rubricMax: 0, rubricEarned: 0, answered: false, status: "idle" };
  }

  function evaluateExam(exam, examState) {
    let totalMax = 0;
    let autoMax = 0;
    let autoEarned = 0;
    let rubricMax = 0;
    let rubricEarned = 0;
    let pendingCount = 0;
    let answeredCount = 0;
    let questionCount = 0;

    const sectionStats = [];
    const qMap = {};

    exam.sections.forEach((sec) => {
      let sMax = 0;
      let sEarned = 0;
      sec.questions.forEach((q) => {
        questionCount++;
        const r = evaluateQuestion(examState, q);
        qMap[q.id] = r;
        if (r.answered) answeredCount++;
        if (r.status === "pending") pendingCount++;
        totalMax += r.max;
        autoMax += r.autoMax;
        autoEarned += r.autoEarned;
        rubricMax += r.rubricMax;
        rubricEarned += r.rubricEarned;
        sMax += r.max;
        sEarned += r.autoEarned + r.rubricEarned;
      });
      sectionStats.push({
        id: sec.id,
        title: sec.title,
        shortTitle: sec.shortTitle || sec.title,
        max: roundScore(sMax),
        earned: roundScore(sEarned)
      });
    });

    const totalEarned = roundScore(autoEarned + rubricEarned);
    if (examState.submitted) {
      if (examState.bestScore === null || totalEarned > examState.bestScore) {
        examState.bestScore = totalEarned;
      }
    }

    return {
      totalMax: roundScore(totalMax),
      totalEarned,
      autoMax: roundScore(autoMax),
      autoEarned: roundScore(autoEarned),
      rubricMax: roundScore(rubricMax),
      rubricEarned: roundScore(rubricEarned),
      pendingCount,
      answeredCount,
      questionCount,
      sectionStats,
      qMap
    };
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("themeToggleBtn");
    if (btn) btn.textContent = state.theme === "dark" ? "浅色" : "深色";
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function startTimerLoop() {
    if (state.timerInterval) clearInterval(state.timerInterval);
    state.timerInterval = setInterval(() => {
      const exam = getExamById(state.currentExamId);
      if (!exam) return;
      const es = getExamState(exam.id);
      if (!es.submitted && es.timerRunning && es.remainingSec > 0) {
        es.remainingSec--;
        updateTimerUI(es);
        if (es.remainingSec % 10 === 0) saveStorage();
      }
    }, 1000);
  }

  function updateTimerUI(es) {
    const disp = document.getElementById("timerDisplay");
    const toggle = document.getElementById("timerToggleBtn");
    if (disp) disp.textContent = formatTime(es.remainingSec);
    if (toggle) {
      toggle.textContent = es.submitted ? "已交卷" : es.timerRunning ? "暂停" : "继续";
      toggle.disabled = es.submitted;
    }
  }

  function renderSwitcher() {
    const el = document.getElementById("examSwitcher");
    el.innerHTML = (window.EXAM_BANK || [])
      .map((ex) => {
        const active = ex.id === state.currentExamId ? "is-active" : "";
        return `<button type="button" role="tab" aria-selected="${ex.id === state.currentExamId}" class="exam-tab ${active}" data-exam-id="${escapeHtml(ex.id)}">${escapeHtml(ex.shortTitle)}</button>`;
      })
      .join("");

    el.querySelectorAll(".exam-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.currentExamId = btn.dataset.examId;
        state.filterMode = "all";
        saveStorage();
        renderAll();
        window.scrollTo({ top: 0, behavior: "auto" });
      });
    });
  }

  function renderScorePanel(exam, examState, summary) {
    const panel = document.getElementById("scorePanel");
    if (!examState.submitted) {
      panel.hidden = true;
      panel.innerHTML = "";
      return;
    }
    panel.hidden = false;

    const barsHtml = summary.sectionStats
      .map((st) => {
        const pct = st.max > 0 ? Math.min(100, Math.round((st.earned / st.max) * 100)) : 0;
        const shortLabel = (st.shortTitle || st.title).replace(/\s*\(.*?\)/g, "").trim();
        return `
          <div class="section-stat">
            <div class="section-stat-head">
              <span>${escapeHtml(shortLabel)}</span>
              <span>${st.earned} / ${st.max}</span>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
          </div>
        `;
      })
      .join("");

    const pendingMsg =
      summary.pendingCount > 0
        ? `待自评主观题 ${summary.pendingCount} 题（请对照采分点勾选）`
        : "所有主观题已自评完成";

    panel.innerHTML = `
      <div class="score-summary-row">
        <div>
          <div class="score-total">当前得分：${summary.totalEarned} / ${summary.totalMax} 分</div>
        </div>
        <div class="score-breakdown">
          <span>客观与自动填空：<strong>${summary.autoEarned} / ${summary.autoMax}</strong></span>
          <span>主观自评：<strong>${summary.rubricEarned} / ${summary.rubricMax}</strong></span>
          <span>${escapeHtml(pendingMsg)}</span>
        </div>
      </div>
      <div class="section-bars">${barsHtml}</div>
      <div class="filter-bar" role="group" aria-label="题目筛选">
        <button type="button" class="filter-tab ${state.filterMode === "all" ? "is-active" : ""}" data-filter="all">全部题目</button>
        <button type="button" class="filter-tab ${state.filterMode === "wrong" ? "is-active" : ""}" data-filter="wrong">仅看未满分与错题</button>
        <button type="button" class="filter-tab ${state.filterMode === "pending" ? "is-active" : ""}" data-filter="pending">仅看待自评主观题</button>
      </div>
    `;

    panel.querySelectorAll(".filter-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filterMode = btn.dataset.filter;
        renderPaperOnly();
      });
    });
  }

  function renderSidebar(exam, examState, summary) {
    document.getElementById("sidebarExamName").textContent = exam.shortTitle;
    document.getElementById("sidebarProgress").textContent = examState.submitted
      ? `总分 ${summary.totalEarned} / ${summary.totalMax} 分`
      : `已作答 ${summary.answeredCount} / ${summary.questionCount} 题`;

    const nav = document.getElementById("sidebarNav");
    nav.innerHTML = exam.sections
      .map((sec) => {
        const cells = sec.questions
          .map((q) => {
            const r = summary.qMap[q.id];
            const cls = `is-${r.status}`;
            return `<button type="button" class="nav-cell ${cls}" data-target="q_${escapeHtml(q.id)}">${escapeHtml(q.navLabel)}</button>`;
          })
          .join("");
        return `
          <div class="sidebar-section-group">
            <h3 class="sidebar-section-label">${escapeHtml(sec.shortTitle)}</h3>
            <div class="nav-grid">${cells}</div>
          </div>
        `;
      })
      .join("");

    nav.querySelectorAll(".nav-cell").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.dataset.target);
        if (target) {
          target.classList.remove("is-hidden");
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        document.getElementById("sidebar").classList.remove("is-open");
        document.getElementById("mobileNavBtn").setAttribute("aria-expanded", "false");
      });
    });
  }

  function renderPartBody(part, examState, partRes) {
    const ans = examState.answers;
    const submitted = examState.submitted;

    if (part.type === "mcq") {
      const letters = ["A", "B", "C", "D", "E"];
      const userVal = ans[part.id];
      const opts = part.options
        .map((opt, idx) => {
          const isSelected = userVal !== undefined && Number(userVal) === idx;
          let cls = isSelected ? "is-selected" : "";
          if (submitted) {
            if (idx === part.answer) cls = "is-correct";
            else if (isSelected && idx !== part.answer) cls = "is-wrong";
          }
          return `
            <label class="mcq-option ${cls}">
              <input type="radio" name="${escapeHtml(part.id)}" value="${idx}" ${isSelected ? "checked" : ""} ${submitted ? "disabled" : ""}>
              <span><strong>${letters[idx]}.</strong> ${formatInline(opt)}</span>
            </label>
          `;
        })
        .join("");

      const fb = submitted
        ? `<div class="feedback-box ${partRes.status === "correct" ? "is-ok" : "is-err"}">
            <div class="feedback-heading">${partRes.status === "correct" ? "回答正确" : `回答错误，正确答案：${letters[part.answer]}`}</div>
            ${renderRichContent(part.explanation)}
          </div>`
        : "";

      return `<div class="mcq-options" data-qid="${escapeHtml(part.id)}">${opts}</div>${fb}`;
    }

    if (part.type === "blanks") {
      const rows = part.items
        .map((item) => {
          const val = ans[item.id] || "";
          const resObj = (partRes.itemResults || []).find((x) => x.id === item.id);
          let cls = "";
          let fb = "";
          if (submitted && resObj) {
            cls = resObj.ok ? "is-correct" : "is-wrong";
            const refText = Array.isArray(item.accept) ? item.accept[0] : item.accept;
            fb = resObj.ok
              ? `<span class="blank-feedback is-correct">正确 (+${item.points})</span>`
              : `<span class="blank-feedback is-wrong">参考：${escapeHtml(refText)}</span>`;
          }
          return `
            <div class="blank-row">
              <label class="blank-label" for="inp_${escapeHtml(item.id)}">${formatInline(item.label)} <span class="blank-pts">(${item.points} 分)</span></label>
              <input type="text" class="text-input ${cls}" id="inp_${escapeHtml(item.id)}" data-key="${escapeHtml(item.id)}" value="${escapeHtml(val)}" placeholder="${escapeHtml(item.placeholder || "填写答案")}" ${submitted ? "readonly" : ""}>
              ${fb}
            </div>
          `;
        })
        .join("");

      const expl = submitted && part.explanation
        ? `<div class="feedback-box ${partRes.status === "correct" ? "is-ok" : "is-err"}">
            <div class="feedback-heading">核对解析</div>
            ${renderRichContent(part.explanation)}
          </div>`
        : "";

      return `<div class="blanks-list">${rows}</div>${expl}`;
    }

    if (part.type === "table") {
      const thead = `<tr>${part.columns.map((c) => `<th>${formatInline(c)}</th>`).join("")}</tr>`;
      const tbody = part.rows
        .map((row, rIdx) => {
          const tds = row.cells
            .map((cell, cIdx) => {
              if (cell && typeof cell === "object" && cell.input) {
                const key = cell.id || `${part.id}_r${rIdx}_c${cIdx}`;
                const val = ans[key] || "";
                const res = partRes.cellResults ? partRes.cellResults[key] : null;
                let cls = "";
                let hint = "";
                if (submitted && res) {
                  cls = res.ok ? "is-correct" : "is-wrong";
                  if (!res.ok) {
                    const refText = Array.isArray(cell.accept) ? cell.accept[0] : cell.accept;
                    hint = `<span class="cell-hint">${escapeHtml(refText)}</span>`;
                  }
                }
                return `<td><input type="text" class="cell-input ${cls}" data-key="${escapeHtml(key)}" value="${escapeHtml(val)}" ${submitted ? "readonly" : ""}>${hint}</td>`;
              }
              return `<td>${formatInline(cell)}</td>`;
            })
            .join("");
          return `<tr>${tds}</tr>`;
        })
        .join("");

      const expl = submitted && part.explanation
        ? `<div class="feedback-box ${partRes.status === "correct" ? "is-ok" : "is-err"}">
            <div class="feedback-heading">核对解析</div>
            ${renderRichContent(part.explanation)}
          </div>`
        : "";

      return `<div class="table-wrap"><table class="input-table"><thead>${thead}</thead><tbody>${tbody}</tbody></table></div>${expl}`;
    }

    if (part.type === "open") {
      const val = ans[part.id] || "";
      const taCls = part.isCode ? "open-textarea is-code" : "open-textarea";
      let fb = "";
      if (submitted) {
        const rubricHtml = (part.rubric || [])
          .map((item, idx) => {
            const rKey = `${part.id}_rubric_${idx}`;
            const checked = !!examState.rubricChecks[rKey];
            return `
              <label class="rubric-item">
                <input type="checkbox" class="rubric-check" data-qid="${escapeHtml(part.id)}" data-rkey="${escapeHtml(rKey)}" ${checked ? "checked" : ""}>
                <span>${formatInline(item.text)}（<strong>+${item.points} 分</strong>）</span>
              </label>
            `;
          })
          .join("");

        const boxCls = partRes.status === "correct" ? "is-ok" : partRes.status === "pending" ? "is-warn" : "is-err";
        const zeroChecked = !!examState.rubricChecks[`${part.id}_reviewed`] && partRes.rubricEarned === 0;
        fb = `
          <div class="feedback-box ${boxCls}">
            <div class="feedback-heading">参考解答与采分点自评（当前自评：${partRes.rubricEarned} / ${part.points} 分）</div>
            ${renderRichContent(part.solution)}
            <div class="rubric-list">
              ${rubricHtml}
              <label class="rubric-item">
                <input type="checkbox" class="rubric-zero-check" data-qid="${escapeHtml(part.id)}" data-zkey="${escapeHtml(part.id)}_reviewed" ${zeroChecked ? "checked" : ""}>
                <span>以上采分点均未达到（确认记 0 分并完成自评）</span>
              </label>
            </div>
          </div>
        `;
      }
      return `<textarea class="${taCls}" data-key="${escapeHtml(part.id)}" placeholder="${escapeHtml(part.placeholder || "在此输入推导过程、汇编代码或简答要点...")}" ${submitted ? "readonly" : ""}>${escapeHtml(val)}</textarea>${fb}`;
    }

    return "";
  }

  function renderPaperOnly() {
    const exam = getExamById(state.currentExamId);
    const es = getExamState(exam.id);
    const summary = evaluateExam(exam, es);

    renderScorePanel(exam, es, summary);
    renderSidebar(exam, es, summary);

    const body = document.getElementById("paperBody");
    body.innerHTML = exam.sections
      .map((sec) => {
        let visibleCount = 0;
        const qsHtml = sec.questions
          .map((q) => {
            const r = summary.qMap[q.id];
            let hidden = false;
            if (es.submitted) {
              if (state.filterMode === "wrong" && r.status === "correct") hidden = true;
              if (state.filterMode === "pending" && r.status !== "pending") hidden = true;
            }
            if (!hidden) visibleCount++;
            const earned = roundScore(r.autoEarned + r.rubricEarned);
            let scoreText = `${r.max} 分`;
            let scoreCls = "";
            if (es.submitted) {
              scoreText = r.status === "pending" ? `待自评 / ${r.max} 分` : `${earned} / ${r.max} 分`;
              scoreCls = r.status === "correct" ? "is-ok" : r.status === "pending" ? "is-warn" : "is-err";
            }

            let innerHtml = "";
            if (q.type === "composite") {
              innerHtml = q.parts
                .map((part) => {
                  const pr = r.partResults[part.id];
                  const partEarned = roundScore(pr.autoEarned + pr.rubricEarned);
                  const partTag = es.submitted ? `（${partEarned} / ${pr.max} 分）` : `（${pr.max} 分）`;
                  return `
                    <div class="subpart-block">
                      ${part.title ? `<p><strong>${formatInline(part.title)}</strong> <span class="blank-pts">${partTag}</span></p>` : ""}
                      ${part.stem ? `<div class="question-stem">${renderRichContent(part.stem)}</div>` : ""}
                      ${renderPartBody(part, es, pr)}
                    </div>
                  `;
                })
                .join("");
            } else {
              innerHtml = renderPartBody(q, es, r);
            }

            return `
              <article class="question-block ${hidden ? "is-hidden" : ""}" id="q_${escapeHtml(q.id)}">
                <div class="question-head">
                  <h3 class="question-title">${formatInline(q.title)}</h3>
                  <span class="question-score ${scoreCls}">${scoreText}</span>
                </div>
                ${q.stem ? `<div class="question-stem">${renderRichContent(q.stem)}</div>` : ""}
                ${innerHtml}
              </article>
            `;
          })
          .join("");

        return `
          <section class="exam-section ${visibleCount === 0 ? "is-hidden" : ""}" id="sec_${escapeHtml(sec.id)}">
            <h2 class="section-title">${escapeHtml(sec.title)}</h2>
            ${qsHtml}
          </section>
        `;
      })
      .join("");

    bindPaperEvents(exam, es);
  }

  function bindPaperEvents(exam, es) {
    const body = document.getElementById("paperBody");

    body.querySelectorAll(".mcq-options input[type='radio']").forEach((radio) => {
      radio.addEventListener("change", (e) => {
        es.answers[e.target.name] = Number(e.target.value);
        saveStorage();
        const group = e.target.closest(".mcq-options");
        group.querySelectorAll(".mcq-option").forEach((lbl) => lbl.classList.remove("is-selected"));
        e.target.closest(".mcq-option").classList.add("is-selected");
        const summary = evaluateExam(exam, es);
        renderSidebar(exam, es, summary);
      });
    });

    body.querySelectorAll(".text-input, .cell-input, .open-textarea").forEach((inp) => {
      inp.addEventListener("input", (e) => {
        es.answers[e.target.dataset.key] = e.target.value;
        saveStorage();
        const summary = evaluateExam(exam, es);
        renderSidebar(exam, es, summary);
      });
    });

    body.querySelectorAll(".rubric-check").forEach((chk) => {
      chk.addEventListener("change", (e) => {
        const qid = e.target.dataset.qid;
        es.rubricChecks[e.target.dataset.rkey] = e.target.checked;
        es.rubricChecks[`${qid}_reviewed`] = true;
        saveStorage();
        renderPaperOnly();
      });
    });

    body.querySelectorAll(".rubric-zero-check").forEach((chk) => {
      chk.addEventListener("change", (e) => {
        const qid = e.target.dataset.qid;
        es.rubricChecks[`${qid}_reviewed`] = e.target.checked;
        if (e.target.checked) {
          Object.keys(es.rubricChecks).forEach((k) => {
            if (k.startsWith(`${qid}_rubric_`)) es.rubricChecks[k] = false;
          });
        }
        saveStorage();
        renderPaperOnly();
      });
    });
  }

  function renderAll() {
    const exam = getExamById(state.currentExamId);
    if (!exam) return;
    state.currentExamId = exam.id;
    const es = getExamState(exam.id);

    applyTheme();
    renderSwitcher();
    updateTimerUI(es);

    document.getElementById("paperTitle").textContent = exam.title;
    document.getElementById("paperSubtitle").textContent = exam.subtitle;

    const submitBtn = document.getElementById("submitExamBtn");
    submitBtn.textContent = es.submitted ? "已交卷评分" : "交卷并评分";
    submitBtn.disabled = es.submitted;

    renderPaperOnly();
  }

  function openConfirmModal() {
    const exam = getExamById(state.currentExamId);
    const es = getExamState(exam.id);
    const summary = evaluateExam(exam, es);
    const unanswered = summary.questionCount - summary.answeredCount;

    document.getElementById("modalTitle").textContent = "确认交卷并评分";
    document.getElementById("modalDesc").textContent =
      unanswered > 0
        ? `当前还有 ${unanswered} 道题未填写任何内容，确认现在交卷吗？交卷后将锁定客观与填空题，并展开主观题采分点自评。`
        : "所有题目均已作答，确认现在交卷并生成评分诊断报告吗？";
    document.getElementById("confirmModal").hidden = false;
  }

  function submitCurrentExam() {
    const exam = getExamById(state.currentExamId);
    const es = getExamState(exam.id);
    es.submitted = true;
    es.timerRunning = false;
    document.getElementById("confirmModal").hidden = true;
    saveStorage();
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function initGlobalEvents() {
    document.getElementById("themeToggleBtn").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveStorage();
      applyTheme();
    });

    document.getElementById("timerToggleBtn").addEventListener("click", () => {
      const es = getExamState(state.currentExamId);
      if (es.submitted) return;
      es.timerRunning = !es.timerRunning;
      saveStorage();
      updateTimerUI(es);
    });

    document.getElementById("submitExamBtn").addEventListener("click", () => {
      const es = getExamState(state.currentExamId);
      if (!es.submitted) openConfirmModal();
    });

    document.getElementById("modalCancelBtn").addEventListener("click", () => {
      document.getElementById("confirmModal").hidden = true;
    });

    document.getElementById("modalConfirmBtn").addEventListener("click", submitCurrentExam);

    document.getElementById("resetExamBtn").addEventListener("click", () => {
      const exam = getExamById(state.currentExamId);
      if (!exam) return;
      state.exams[exam.id] = {
        submitted: false,
        answers: {},
        rubricChecks: {},
        remainingSec: (exam.durationMin || 120) * 60,
        timerRunning: true,
        bestScore: state.exams[exam.id] ? state.exams[exam.id].bestScore : null
      };
      state.filterMode = "all";
      saveStorage();
      renderAll();
    });

    document.getElementById("mobileNavBtn").addEventListener("click", (e) => {
      const sb = document.getElementById("sidebar");
      const open = sb.classList.toggle("is-open");
      e.currentTarget.setAttribute("aria-expanded", String(open));
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    loadStorage();
    if (!state.currentExamId && window.EXAM_BANK.length > 0) {
      state.currentExamId = window.EXAM_BANK[0].id;
    }
    initGlobalEvents();
    renderAll();
    startTimerLoop();
  });
})();
