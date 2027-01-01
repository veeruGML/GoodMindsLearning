const DEFAULT_SUBJECTS = [
  { slug: "social-science", name_en: "Social Science", name_kn: "ಸಮಾಜ ವಿಜ್ಞಾನ", icon: "🌍" },
  { slug: "science", name_en: "Science", name_kn: "ವಿಜ್ಞಾನ", icon: "🔬" },
  { slug: "mathematics", name_en: "Mathematics", name_kn: "ಗಣಿತ", icon: "📐" },
  { slug: "english", name_en: "English", name_kn: "ಇಂಗ್ಲಿಷ್", icon: "📖" },
  { slug: "kannada", name_en: "Kannada", name_kn: "ಕನ್ನಡ", icon: "📝" },
  { slug: "hindi", name_en: "Hindi", name_kn: "ಹಿಂದಿ", icon: "📚" },
];

const UI_TEXT = {
  en: {
    tagline: "Karnataka SSLC Exam Preparation Portal",
    searchPh: "Search subjects or chapters…",
    subjectsHeading: "Choose a Subject",
    comingSoon: "Chapters under verification",
    emptyChapterNote: "Only human-approved and fact-checked SSLC quizzes are published here. More chapters are added soon!",
    missedNav: "Missed",
    allQuizzes: "Quizzes",
    chapters: "chapters",
    questions: "questions",
    best: "Best",
    practice: "Practice",
    exam: "Exam",
    hint: "Show Hint",
    hideHint: "Hide Hint",
    backHome: "Home",
    submitExam: "Submit Assessment",
    retake: "Retake Fresh",
    retryMissed: "Retry Missed",
    printPdf: "Print / Save PDF",
    noMissed: "Zero missed questions saved on this device yet. Great job!",
    startMissed: "Missed Questions Practice",
    fullChapter: "Full Chapter",
    fullChapterSub: "Easy → Medium → Hard",
    allLevels: "All Levels",
    chapterMastered: "Chapter Mastered!",
    nextChapter: "Next Chapter",
    shareWa: "Share Score on WhatsApp",
    revisionNotes: "Revision Notes",
    showAllAns: "Show All Answers",
    hideAllAns: "Hide All Answers",
    tapReveal: "Tap to reveal answer",
    visits: "visits",
    like: "Like",
    liked: "Liked",
    share: "Share",
    helpful: "Helpful",
    feedback: "Feedback / Report",
  },
  kn: {
    tagline: "ಕರ್ನಾಟಕ ಎಸ್‌ಎಸ್‌ಎಲ್‌ಸಿ ಪರೀಕ್ಷಾ ಸಿದ್ಧತಾ ತಾಣ",
    searchPh: "ವಿಷಯಗಳು ಅಥವಾ ಅಧ್ಯಾಯಗಳನ್ನು ಹುಡುಕಿ…",
    subjectsHeading: "ವಿಷಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    comingSoon: "ಪರಿಶೀಲನೆಯಲ್ಲಿರುವ ಅಧ್ಯಾಯಗಳು",
    emptyChapterNote: "ಮಾನವರಿಂದ ಅನುಮೋದಿತ ಮತ್ತು ಸತ್ಯ-ಪರಿಶೀಲಿತ ಎಸ್‌ಎಸ್‌ಎಲ್‌ಸಿ ರಸಪ್ರಶ್ನೆಗಳನ್ನು ಮಾತ್ರ ಇಲ್ಲಿ ಪ್ರಕಟಿಸಲಾಗುತ್ತದೆ.",
    missedNav: "ತಪ್ಪಿದವು",
    allQuizzes: "ರಸಪ್ರಶ್ನೆಗಳು",
    chapters: "ಅಧ್ಯಾಯಗಳು",
    questions: "ಪ್ರಶ್ನೆಗಳು",
    best: "ಅತ್ಯುತ್ತಮ",
    practice: "ಅಭ್ಯಾಸ",
    exam: "ಪರೀಕ್ಷೆ",
    hint: "ಸುಳಿವು ನೋಡಿ",
    hideHint: "ಸುಳಿವು ಮರೆಮಾಡಿ",
    backHome: "ಮುಖಪುಟ",
    submitExam: "ಪರೀಕ್ಷೆ ಸಲ್ಲಿಸಿ",
    retake: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
    retryMissed: "ತಪ್ಪಿದ ಪ್ರಶ್ನೆಗಳು",
    printPdf: "ಮುದ್ರಿಸಿ / PDF",
    noMissed: "ಈ ಸಾಧನದಲ್ಲಿ ಇನ್ನೂ ಯಾವುದೇ ತಪ್ಪಿದ ಪ್ರಶ್ನೆಗಳಿಲ್ಲ. ಶುಭವಾಗಲಿ!",
    startMissed: "ತಪ್ಪಿದ ಪ್ರಶ್ನೆಗಳ ಅಭ್ಯಾಸ",
    fullChapter: "ಪೂರ್ಣ ಅಧ್ಯಾಯ",
    fullChapterSub: "ಸುಲಭ → ಮಧ್ಯಮ → ಕಠಿಣ",
    allLevels: "ಎಲ್ಲಾ ಹಂತಗಳು",
    chapterMastered: "ಅಧ್ಯಾಯ ಪೂರ್ಣಗೊಂಡಿದೆ!",
    nextChapter: "ಮುಂದಿನ ಅಧ್ಯಾಯ",
    shareWa: "WhatsApp ನಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಿ",
    revisionNotes: "ಪುನರಾವರ್ತನಾ ಟಿಪ್ಪಣಿಗಳು",
    showAllAns: "ಎಲ್ಲಾ ಉತ್ತರ ತೋರಿಸಿ",
    hideAllAns: "ಎಲ್ಲಾ ಉತ್ತರ ಮರೆಮಾಡಿ",
    tapReveal: "ಉತ್ತರ ನೋಡಲು ಒತ್ತಿರಿ",
    visits: "ಭೇಟಿಗಳು",
    like: "ಇಷ್ಟ",
    liked: "ಇಷ್ಟವಾಯಿತು",
    share: "ಹಂಚಿಕೊಳ್ಳಿ",
    helpful: "ಉಪಯುಕ್ತ",
    feedback: "ಪ್ರತಿಕ್ರಿಯೆ / ವರದಿ",
  },
};

const LETTERS = ["A", "B", "C", "D"];
const STORAGE_KEY = "gml_progress_v1";

const state = {
  catalog: { quizzes: [], notes: [], stats: {} },
  config: { subjects: DEFAULT_SUBJECTS, report_error_url: "" },
  medium: localStorage.getItem("gml_medium") || "en",
  search: "",
  progress: loadProgress(), // { scores: { quizId: bestPct }, missed: { qid: questionObj } }
  quizMode: "practice",     // "practice" | "exam"
  answers: {},
  submitted: false,
  hints: new Set(),
  currentQuizId: null,
  notesFilter: "all",
  notesOpen: new Set(),
  notesShowAll: false,
  counts: {},               // counterKey -> number
  helpfulSet: loadHelpfulSet(),
  siteLiked: localStorage.getItem("gml_site_liked") === "1",
  shareCtx: null,
  fbCtx: null,
};

function loadHelpfulSet() {
  try {
    return new Set(JSON.parse(localStorage.getItem("gml_helpful_v1") || "[]"));
  } catch {
    return new Set();
  }
}

function saveHelpfulSet() {
  try {
    localStorage.setItem("gml_helpful_v1", JSON.stringify(Array.from(state.helpfulSet)));
  } catch {}
}

function showToast(msg, ms = 2600) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add("hidden"), ms);
}

function counterNs() {
  return (state.config.counter_namespace || "veerugml-goodmindslearning").replace(/[^a-z0-9_-]/gi, "-").toLowerCase();
}

function chapterKey(medium, subjectSlug, chapterSlug) {
  const raw = `ch-${medium}-${subjectSlug}-${chapterSlug}`.toLowerCase().replace(/[^a-z0-9_-]/g, "-");
  return raw.slice(0, 60);
}

async function abacusCall(action, key) {
  try {
    const resp = await fetch(`https://abacus.jasoncameron.dev/${action}/${counterNs()}/${encodeURIComponent(key)}`, {
      cache: "no-store",
    });
    if (!resp.ok) return null;
    const data = await resp.json();
    return typeof data.value === "number" ? data.value : null;
  } catch {
    return null;
  }
}

function syncSiteCommunityBar() {
  document.getElementById("visitsLbl").textContent = t("visits");
  document.getElementById("likeLbl").textContent = state.siteLiked ? t("liked") : t("like");
  document.getElementById("shareSiteLbl").textContent = t("share");
  document.getElementById("siteLikeIcon").textContent = state.siteLiked ? "♥" : "♡";
  document.getElementById("siteLikeBtn").classList.toggle("liked", state.siteLiked);
  if (state.counts["site-visits"] !== undefined) {
    document.getElementById("siteVisitsVal").textContent = state.counts["site-visits"].toLocaleString();
  }
  if (state.counts["site-likes"] !== undefined) {
    document.getElementById("siteLikesVal").textContent = state.counts["site-likes"].toLocaleString();
  }
}

async function initSiteCounters() {
  syncSiteCommunityBar();
  const alreadyCounted = sessionStorage.getItem("gml_visit_counted") === "1";
  const [visits, likes] = await Promise.all([
    abacusCall(alreadyCounted ? "get" : "hit", "site-visits"),
    abacusCall("get", "site-likes"),
  ]);
  if (visits !== null) {
    state.counts["site-visits"] = visits;
    sessionStorage.setItem("gml_visit_counted", "1");
  }
  if (likes !== null) state.counts["site-likes"] = likes;
  syncSiteCommunityBar();
}

function chapterEngageBarHtml(subjectSlug, chapterSlug, subjectName, chapterName, defaultSection = "General") {
  const ck = chapterKey(state.medium, subjectSlug, chapterSlug);
  const isLiked = state.helpfulSet.has(ck);
  const val = state.counts[ck];
  const cntStr = val !== undefined ? ` (${val})` : "";
  return `
    <div class="chapter-engage no-print" data-ck="${esc(ck)}" data-subj="${esc(subjectName)}" data-ch="${esc(chapterName)}" data-subj-slug="${esc(subjectSlug)}" data-ch-slug="${esc(chapterSlug)}" data-sec="${esc(defaultSection)}">
      <button class="eng-btn ${isLiked ? "active" : ""}" data-act="helpful" type="button">
        <span>${isLiked ? "👍" : "👍"}</span> <span>${t("helpful")}${cntStr}</span>
      </button>
      <button class="eng-btn share-accent" data-act="share" type="button">↗ ${t("share")}</button>
      <span class="eng-spacer"></span>
      <button class="eng-btn" data-act="feedback" type="button">💬 ${t("feedback")}</button>
    </div>
  `;
}

function wireChapterEngageBars(container) {
  const bars = container.querySelectorAll(".chapter-engage");
  bars.forEach((bar) => {
    const ck = bar.dataset.ck;
    const subj = bar.dataset.subj;
    const ch = bar.dataset.ch;
    const subjSlug = bar.dataset.subjSlug;
    const chSlug = bar.dataset.chSlug;
    const sec = bar.dataset.sec || "General";

    // Lazily fetch live Helpful count if not cached yet
    if (state.counts[ck] === undefined) {
      abacusCall("get", ck).then((val) => {
        if (val !== null) {
          state.counts[ck] = val;
          const btn = bar.querySelector('[data-act="helpful"] span:last-child');
          if (btn) btn.textContent = `${t("helpful")} (${val})`;
        }
      });
    }

    bar.querySelector('[data-act="helpful"]')?.addEventListener("click", async (e) => {
      if (state.helpfulSet.has(ck)) {
        showToast("Thanks! You already marked this chapter helpful.");
        return;
      }
      state.helpfulSet.add(ck);
      saveHelpfulSet();
      const btnEl = e.currentTarget;
      btnEl.classList.add("active");
      const optimistic = (state.counts[ck] ?? 0) + 1;
      state.counts[ck] = optimistic;
      btnEl.querySelector("span:last-child").textContent = `${t("helpful")} (${optimistic})`;
      showToast("Thanks for the feedback! 👍");
      const remote = await abacusCall("hit", ck);
      if (remote !== null) {
        state.counts[ck] = remote;
        btnEl.querySelector("span:last-child").textContent = `${t("helpful")} (${remote})`;
      }
    });

    bar.querySelector('[data-act="share"]')?.addEventListener("click", () => {
      const base = window.location.href.split("#")[0];
      const targetHash = sec === "Revision Notes" ? "notes" : "all";
      const url = `${base}#/${state.medium}/${subjSlug}/${chSlug}/${targetHash}`;
      openShareModal({
        title: `Share ${ch}`,
        sub: `${subj} · ${sec === "Revision Notes" ? "Revision Notes & MCQs" : "Easy / Medium / Hard & Revision Notes"}`,
        text: `Practice ${subj} — ${ch} on Good Minds Learning (Free Karnataka SSLC quizzes + Revision Notes):`,
        url,
      });
    });

    bar.querySelector('[data-act="feedback"]')?.addEventListener("click", () => {
      openFeedbackModal(subj, ch, sec);
    });
  });
}

function openShareModal({ title, sub, text, url }) {
  state.shareCtx = { title, sub, text, url };
  document.getElementById("shareModalTitle").textContent = title || "Share Good Minds Learning";
  document.getElementById("shareModalSub").textContent = sub || "Help fellow Karnataka SSLC students prepare!";
  document.getElementById("shareUrlPreview").value = url;

  const fullText = `${text}\n${url}`;
  document.getElementById("shWa").href = `https://wa.me/?text=${encodeURIComponent(fullText)}`;
  document.getElementById("shTg").href = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
  document.getElementById("shFb").href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
  document.getElementById("shMail").href = `mailto:?subject=${encodeURIComponent(title || "Good Minds Learning")}&body=${encodeURIComponent(fullText)}`;

  const nativeBtn = document.getElementById("shNative");
  nativeBtn.classList.toggle("hidden", typeof navigator.share !== "function");
  document.getElementById("shareModal").classList.remove("hidden");
}

function openFeedbackModal(subject, chapter, defaultSection = "General") {
  state.fbCtx = { subject, chapter };
  document.getElementById("fbChapterLabel").textContent = `${subject} · ${chapter}`;
  document.getElementById("fbSection").value = defaultSection;
  document.getElementById("fbText").value = "";

  const formBtn = document.getElementById("fbFormBtn");
  const emailBtn = document.getElementById("fbEmailBtn");
  const hint = document.getElementById("fbHintNote");

  if (state.config.feedback_form_url) {
    formBtn.href = state.config.feedback_form_url;
    formBtn.classList.remove("hidden");
  } else {
    formBtn.classList.add("hidden");
  }

  if (state.config.contact_email) {
    emailBtn.classList.remove("hidden");
  } else {
    emailBtn.classList.add("hidden");
  }

  hint.textContent = state.config.feedback_form_url || state.config.contact_email
    ? "Your feedback helps keep every SSLC question accurate."
    : "Copy your feedback and send it to the Good Minds Learning admin (or add a Google Form URL in data/site_config.json).";

  document.getElementById("feedbackModal").classList.remove("hidden");
}

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { scores: parsed.scores || {}, missed: parsed.missed || {} };
    }
  } catch {}
  return { scores: {}, missed: {} };
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
  } catch {}
  updateMissedBadge();
}

function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function t(key) {
  return (UI_TEXT[state.medium] || UI_TEXT.en)[key] || UI_TEXT.en[key] || key;
}

function updateMissedBadge() {
  const count = Object.keys(state.progress.missed).length;
  const badge = document.getElementById("missedBadge");
  badge.textContent = String(count);
  badge.classList.toggle("zero", count === 0);
  document.getElementById("missedNavLabel").textContent = t("missedNav");
}

const COMMON_LANGUAGE_SLUGS = new Set(["kannada", "english", "hindi"]);

function matchesMedium(item, medium = state.medium) {
  if (!item) return false;
  if (COMMON_LANGUAGE_SLUGS.has(String(item.subject_slug || "").toLowerCase())) return true;
  return item.medium === medium;
}

function renderHeroMeta() {
  document.getElementById("heroTagline").textContent = t("tagline");
  const quizzes = state.catalog.quizzes.filter((q) => matchesMedium(q, state.medium));
  const qCount = quizzes.reduce((s, q) => s + q.questions.length, 0);
  const chSet = new Set(quizzes.map((q) => `${q.subject_slug}/${q.chapter_slug}`));
  const completed = quizzes.filter((q) => state.progress.scores[q.id] !== undefined).length;
  document.getElementById("heroStats").innerHTML = `
    <span class="hero-chip">${chSet.size} ${chSet.size === 1 && state.medium === "en" ? "chapter" : t("chapters")}</span>
    <span class="hero-chip">${qCount} verified ${t("questions")}</span>
    <span class="hero-chip">✓ Human-Approved</span>
    ${completed ? `<span class="hero-chip">${completed}/${quizzes.length} done</span>` : ""}
  `;
}

function getSubjectsList() {
  const map = new Map();
  (state.config.subjects || DEFAULT_SUBJECTS).forEach((s) => map.set(s.slug, { ...s }));
  state.catalog.quizzes.forEach((q) => {
    if (!map.has(q.subject_slug)) {
      map.set(q.subject_slug, { slug: q.subject_slug, name_en: q.subject, name_kn: q.subject, icon: "📘" });
    }
  });
  return Array.from(map.values());
}

function safeDecodeSegment(seg) {
  try {
    return decodeURIComponent(seg);
  } catch {
    return seg;
  }
}

function parseRoute() {
  const hash = window.location.hash.replace(/^#\/?/, "");
  if (!hash) return { page: "home" };
  const parts = hash.split("/").filter(Boolean).map(safeDecodeSegment);
  if (parts[0] === "missed") return { page: "missed" };
  if (parts[0] === "en" || parts[0] === "kn") {
    state.medium = parts[0];
    syncMediumButtons();
    if (parts.length === 2) return { page: "subject", subjectSlug: parts[1] };
    if (parts.length >= 4 && parts[3] === "notes") return { page: "notes", subjectSlug: parts[1], chapterSlug: parts[2] };
    if (parts.length >= 4) return { page: "quiz", subjectSlug: parts[1], chapterSlug: parts[2], difficulty: parts[3] };
  }
  return { page: "home" };
}

function syncMediumButtons() {
  document.getElementById("medEnBtn").classList.toggle("active", state.medium === "en");
  document.getElementById("medKnBtn").classList.toggle("active", state.medium === "kn");
  localStorage.setItem("gml_medium", state.medium);
  renderHeroMeta();
  updateMissedBadge();
  syncSiteCommunityBar();
}

function renderHome() {
  const root = document.getElementById("appRoot");
  const medQuizzes = state.catalog.quizzes.filter((q) => matchesMedium(q, state.medium));
  const subjects = getSubjectsList();
  const qLower = state.search.trim().toLowerCase();

  const filteredSubjects = subjects.filter((s) => {
    if (!qLower) return true;
    const nm = (state.medium === "kn" ? s.name_kn : s.name_en).toLowerCase();
    if (nm.includes(qLower) || s.name_en.toLowerCase().includes(qLower)) return true;
    return medQuizzes.some(
      (q) => q.subject_slug === s.slug && q.chapter.toLowerCase().includes(qLower)
    );
  });

  root.innerHTML = `
    <div class="toolbar">
      <h2 class="section-title" style="margin:0;">${t("subjectsHeading")}</h2>
      <input class="search-input" id="searchBox" type="search" value="${esc(state.search)}" placeholder="${t("searchPh")}" />
    </div>
    <div class="grid-subjects">
      ${filteredSubjects
        .map((s) => {
          const sq = medQuizzes.filter((q) => q.subject_slug === s.slug);
          const chCount = new Set(sq.map((q) => q.chapter_slug)).size;
          const qCount = sq.reduce((acc, q) => acc + q.questions.length, 0);
          const displayName = state.medium === "kn" ? s.name_kn : s.name_en;
          return `
          <a href="#/${state.medium}/${esc(s.slug)}" class="subject-card">
            <div class="subj-icon">${esc(s.icon || "📘")}</div>
            <div class="subj-name">${esc(displayName)}</div>
            <div class="subj-meta">${chCount} ${chCount === 1 && state.medium === "en" ? "chapter" : t("chapters")} · ${qCount} ${t("questions")}</div>
            <span class="subj-badge ${sq.length ? "live" : ""}">
              ${sq.length ? "✓ Live Quizzes" : t("comingSoon")}
            </span>
          </a>`;
        })
        .join("")}
    </div>
    ${
      medQuizzes.length === 0
        ? `<div class="info-card" style="margin-top:20px;">
            <strong style="color:var(--text);">No published ${state.medium === "kn" ? "Kannada" : "English"}-medium quizzes yet.</strong>
            <p style="margin:8px 0 0;">${t("emptyChapterNote")}</p>
          </div>`
        : ""
    }
  `;

  document.getElementById("searchBox").addEventListener("input", (e) => {
    state.search = e.target.value;
    renderHome();
    const nb = document.getElementById("searchBox");
    nb.focus();
    nb.setSelectionRange(nb.value.length, nb.value.length);
  });
}

function renderSubject(subjectSlug) {
  const root = document.getElementById("appRoot");
  const subj = getSubjectsList().find((s) => s.slug === subjectSlug) || {
    slug: subjectSlug, name_en: subjectSlug, name_kn: subjectSlug, icon: "📘",
  };
  const subjName = state.medium === "kn" ? subj.name_kn : subj.name_en;
  const sq = state.catalog.quizzes.filter(
    (q) => matchesMedium(q, state.medium) && q.subject_slug === subjectSlug
  );
  const sn = (state.catalog.notes || []).filter(
    (n) => matchesMedium(n, state.medium) && n.subject_slug === subjectSlug
  );

  // Group by chapter (include chapters that have notes even if no MCQs yet!)
  const chMap = new Map();
  sq.forEach((q) => {
    if (!chMap.has(q.chapter_slug)) {
      chMap.set(q.chapter_slug, { slug: q.chapter_slug, name: q.chapter, quizzes: {}, noteCount: 0 });
    }
    const existing = chMap.get(q.chapter_slug).quizzes[q.difficulty];
    if (!existing) {
      chMap.get(q.chapter_slug).quizzes[q.difficulty] = { ...q, questions: [...q.questions] };
    } else {
      existing.questions.push(...q.questions);
      existing.question_count = existing.questions.length;
    }
  });
  sn.forEach((n) => {
    if (!chMap.has(n.chapter_slug)) {
      chMap.set(n.chapter_slug, { slug: n.chapter_slug, name: n.chapter, quizzes: {}, noteCount: 0 });
    }
    chMap.get(n.chapter_slug).noteCount += 1;
  });

  const chapterSortKey = (name) => {
    const s = String(name || "").trim();
    const m = s.match(/(?:chapter|ch\.?)\s*(\d+)/i) || s.match(/^(\d+)\b/);
    return m ? Number(m[1]) : Number.POSITIVE_INFINITY;
  };
  const chapters = Array.from(chMap.values()).sort((a, b) => {
    const na = chapterSortKey(a.name);
    const nb = chapterSortKey(b.name);
    if (na !== nb) return na - nb;
    return String(a.name || "").localeCompare(String(b.name || ""), undefined, { numeric: true, sensitivity: "base" });
  });
  root.innerHTML = `
    <div class="breadcrumb">
      <a href="#/">${t("backHome")}</a> <span>›</span> <span>${esc(subjName)}</span>
    </div>
    <h2 class="section-title">${esc(subj.icon || "📘")} ${esc(subjName)}</h2>
    ${
      chapters.length === 0
        ? `<div class="info-card">
            <strong style="color:var(--text);">${t("comingSoon")}</strong>
            <p style="margin:8px 0 0;">${t("emptyChapterNote")}</p>
          </div>`
        : chapters
            .map((ch) => {
              const diffs = ["easy", "medium", "hard"].filter((d) => ch.quizzes[d]);
              return `
              <div class="chapter-card">
                <div class="chapter-top">
                  <h3 class="chapter-name">${esc(ch.name)}</h3>
                  <span class="pill verified">✓ Fact-Checked &amp; Approved</span>
                </div>
                <div class="diff-row">
                  ${diffs
                    .map((d) => {
                      const qz = ch.quizzes[d];
                      const best = state.progress.scores[qz.id];
                      return `
                      <a href="#/${state.medium}/${esc(subjectSlug)}/${esc(ch.slug)}/${d}" class="diff-btn ${d}">
                        <span class="diff-label">${d}</span>
                        <span class="diff-sub">${qz.questions.length} ${t("questions")}</span>
                        ${best !== undefined ? `<span class="diff-score">${t("best")}: ${best}%</span>` : ""}
                      </a>`;
                    })
                    .join("")}
                  ${
                    diffs.length >= 2
                      ? (() => {
                          const totalQs = diffs.reduce((sum, d) => sum + ch.quizzes[d].questions.length, 0);
                          const allDone = diffs.every((d) => state.progress.scores[ch.quizzes[d].id] !== undefined);
                          return `
                          <a href="#/${state.medium}/${esc(subjectSlug)}/${esc(ch.slug)}/all" class="diff-btn full">
                            <span class="diff-label">★ ${t("fullChapter")}</span>
                            <span class="diff-sub">${t("fullChapterSub")} (${totalQs} ${t("questions")})</span>
                            ${allDone ? `<span class="diff-score">✓ ${t("chapterMastered")}</span>` : ""}
                          </a>`;
                        })()
                      : ""
                  }
                  ${
                    ch.noteCount > 0
                      ? `<a href="#/${state.medium}/${esc(subjectSlug)}/${esc(ch.slug)}/notes" class="diff-btn notes">
                           <span class="diff-label">📘 ${t("revisionNotes")}</span>
                           <span class="diff-sub">${ch.noteCount} Q&amp;A</span>
                         </a>`
                      : ""
                  }
                </div>
                ${chapterEngageBarHtml(subjectSlug, ch.slug, subjName, ch.name, "General")}
              </div>`;
            })
            .join("")
    }
  `;
  wireChapterEngageBars(root);
}

function getChapterLevelMap(subjectSlug, chapterSlug) {
  const map = {};
  ["easy", "medium", "hard"].forEach((d) => {
    const matches = state.catalog.quizzes.filter(
      (q) =>
        matchesMedium(q, state.medium) &&
        q.subject_slug === subjectSlug &&
        q.chapter_slug === chapterSlug &&
        q.difficulty === d
    );
    if (matches.length) {
      map[d] = {
        id: matches[0].id,
        subject: matches[0].subject,
        subject_slug: subjectSlug,
        chapter: matches[0].chapter,
        chapter_slug: chapterSlug,
        difficulty: d,
        questions: matches.flatMap((m) => m.questions),
      };
    }
  });
  return map;
}

function getNextChapterInSubject(subjectSlug, currentChapterSlug) {
  const ordered = [];
  const seen = new Set();
  state.catalog.quizzes
    .filter((q) => matchesMedium(q, state.medium) && q.subject_slug === subjectSlug)
    .forEach((q) => {
      if (!seen.has(q.chapter_slug)) {
        seen.add(q.chapter_slug);
        ordered.push({ slug: q.chapter_slug, name: q.chapter });
      }
    });
  const idx = ordered.findIndex((c) => c.slug === currentChapterSlug);
  if (idx !== -1 && idx + 1 < ordered.length) return ordered[idx + 1];
  return null;
}

function getMergedQuiz(subjectSlug, chapterSlug, difficulty) {
  const levelMap = getChapterLevelMap(subjectSlug, chapterSlug);
  const availDiffs = ["easy", "medium", "hard"].filter((d) => levelMap[d]);
  if (!availDiffs.length) return null;

  if (difficulty === "all") {
    const first = levelMap[availDiffs[0]];
    return {
      id: `${state.medium}-${subjectSlug}-${chapterSlug}-all`,
      subject: first.subject,
      subject_slug: subjectSlug,
      chapter: first.chapter,
      chapter_slug: chapterSlug,
      difficulty: "all",
      levelIds: availDiffs.reduce((acc, d) => ({ ...acc, [d]: levelMap[d].id }), {}),
      questions: availDiffs.flatMap((d) =>
        levelMap[d].questions.map((q) => ({ ...q, difficulty: d }))
      ),
    };
  }

  return levelMap[difficulty] || null;
}

function cap(s) {
  return s ? s[0].toUpperCase() + s.slice(1) : s;
}

function renderLevelStepper(quiz) {
  if (!quiz.subject_slug || !quiz.chapter_slug) return "";
  const levelMap = getChapterLevelMap(quiz.subject_slug, quiz.chapter_slug);
  const avail = ["easy", "medium", "hard"].filter((d) => levelMap[d]);
  if (avail.length < 2) return "";

  const totalQs = avail.reduce((s, d) => s + levelMap[d].questions.length, 0);
  const pills = avail
    .map((d, i) => {
      const qz = levelMap[d];
      const best = state.progress.scores[qz.id];
      const isDone = best !== undefined;
      const isAct = quiz.difficulty === d;
      const prefix = isDone ? "✓ " : isAct ? "● " : "○ ";
      const arrow = i > 0 ? `<span class="step-arrow">→</span>` : "";
      return `${arrow}<a href="#/${state.medium}/${esc(quiz.subject_slug)}/${esc(quiz.chapter_slug)}/${d}" class="step-link ${isAct ? "active" : ""} ${isDone ? "done" : ""}">${prefix}${cap(d)}${isDone ? ` · ${best}%` : ` (${qz.questions.length})`}</a>`;
    })
    .join("");

  const allActive = quiz.difficulty === "all";
  const allDone = avail.every((d) => state.progress.scores[levelMap[d].id] !== undefined);
  return `
    <div class="level-stepper no-print" aria-label="Difficulty levels in this chapter">
      ${pills}
      <span class="step-sep"></span>
      <a href="#/${state.medium}/${esc(quiz.subject_slug)}/${esc(quiz.chapter_slug)}/all" class="step-link ${allActive ? "active" : ""} ${allDone ? "done" : ""}">★ ${t("allLevels")} (${totalQs})</a>
    </div>
  `;
}

function renderQuizRunner(quiz, backHref, isMissedMode = false) {
  const root = document.getElementById("appRoot");
  if (state.currentQuizId !== quiz.id) {
    state.currentQuizId = quiz.id;
    state.answers = {};
    state.submitted = false;
    state.hints = new Set();
  }

  const total = quiz.questions.length;
  const answered = Object.keys(state.answers).length;
  const correctCount = quiz.questions.filter((q) => state.answers[q.id] === q.correct_index).length;
  const pct = Math.round((answered / Math.max(1, total)) * 100);

  let summaryHtml = "";
  if (state.submitted) {
    const scorePct = Math.round((correctCount / Math.max(1, total)) * 100);
    const levelBreakdown = {};

    if (!isMissedMode) {
      if (quiz.difficulty === "all" && quiz.levelIds) {
        ["easy", "medium", "hard"].forEach((d) => {
          const qs = quiz.questions.filter((q) => q.difficulty === d);
          if (!qs.length) return;
          const ok = qs.filter((q) => state.answers[q.id] === q.correct_index).length;
          const dpct = Math.round((ok / qs.length) * 100);
          levelBreakdown[d] = { ok, total: qs.length, pct: dpct };
          const lid = quiz.levelIds[d];
          if (lid && (state.progress.scores[lid] === undefined || dpct > state.progress.scores[lid])) {
            state.progress.scores[lid] = dpct;
          }
        });
      } else {
        const prev = state.progress.scores[quiz.id];
        if (prev === undefined || scorePct > prev) {
          state.progress.scores[quiz.id] = scorePct;
        }
      }
      saveProgress();
      renderHeroMeta();
    }

    const missedNow = quiz.questions.filter((q) => state.answers[q.id] !== q.correct_index);

    // Smart "Next Level" & "Chapter Mastered" guidance
    let masteryBlock = "";
    let nextButtonsHtml = "";
    if (!isMissedMode && quiz.subject_slug && quiz.chapter_slug) {
      const levelMap = getChapterLevelMap(quiz.subject_slug, quiz.chapter_slug);
      const avail = ["easy", "medium", "hard"].filter((d) => levelMap[d]);
      const remaining = avail.filter((d) => state.progress.scores[levelMap[d].id] === undefined);

      // Breakdown chips for Full Chapter Run OR when all levels done
      const breakdownChips = avail
        .filter((d) => levelBreakdown[d] || state.progress.scores[levelMap[d].id] !== undefined)
        .map((d) => {
          const b = levelBreakdown[d];
          const val = b ? `${b.ok}/${b.total} (${b.pct}%)` : `Best ${state.progress.scores[levelMap[d].id]}%`;
          return `<span class="bd-chip">${cap(d)}: ${val}</span>`;
        })
        .join("");

      if (remaining.length === 0 && avail.length >= 2) {
        const nextCh = getNextChapterInSubject(quiz.subject_slug, quiz.chapter_slug);
        const shareText = `I completed ${quiz.chapter} on Good Minds Learning (${avail.map((d) => `${cap(d)}: ${state.progress.scores[levelMap[d].id]}%`).join(", ")})! Try it free: ${window.location.href.split("#")[0]}#/${state.medium}/${quiz.subject_slug}/${quiz.chapter_slug}/easy`;
        masteryBlock = `
          <div class="mastery-banner">
            <div class="mastery-title">🏆 ${t("chapterMastered")}</div>
            <div class="breakdown-grid">${breakdownChips}</div>
          </div>`;
        nextButtonsHtml += `<a href="https://wa.me/?text=${encodeURIComponent(shareText)}" target="_blank" rel="noopener" class="btn btn-whatsapp">${t("shareWa")}</a>`;
        if (nextCh) {
          nextButtonsHtml += `<a href="#/${state.medium}/${esc(quiz.subject_slug)}/${esc(nextCh.slug)}/easy" class="btn btn-primary">${t("nextChapter")} →</a>`;
        }
      } else if (remaining.length > 0) {
        // Pick natural next progression
        const preferredOrder =
          quiz.difficulty === "easy" ? ["medium", "hard"] :
          quiz.difficulty === "medium" ? ["hard", "easy"] :
          ["medium", "easy"];
        const orderedNext = preferredOrder.filter((d) => remaining.includes(d));
        const primaryNext = orderedNext[0] || remaining[0];
        const nudgeMsg =
          scorePct >= 70
            ? `Great score! Ready to challenge yourself with ${cap(primaryNext)}?`
            : `Good practice! Retry missed items or try ${cap(primaryNext)} next.`;

        masteryBlock = `
          ${quiz.difficulty === "all" && breakdownChips ? `<div class="breakdown-grid">${breakdownChips}</div>` : ""}
          <p class="next-nudge">${esc(nudgeMsg)}</p>`;

        orderedNext.forEach((d, idx) => {
          const cnt = levelMap[d].questions.length;
          const cls = idx === 0 && scorePct >= 70 ? "btn-primary" : "btn-ghost";
          nextButtonsHtml += `<a href="#/${state.medium}/${esc(quiz.subject_slug)}/${esc(quiz.chapter_slug)}/${d}" class="btn ${cls}">${idx === 0 ? "Next: " : ""}Try ${cap(d)} (${cnt} Qs) →</a>`;
        });
      } else if (quiz.difficulty === "all" && breakdownChips) {
        masteryBlock = `<div class="breakdown-grid">${breakdownChips}</div>`;
      }
    }

    summaryHtml = `
      <div class="summary-card">
        <span class="pill verified">✓ Assessment Complete</span>
        <div class="summary-pct" style="color:${scorePct >= 70 ? "var(--ok)" : scorePct >= 40 ? "var(--warn)" : "var(--bad)"}">${scorePct}%</div>
        <div style="color:var(--muted); font-size:14px;">${correctCount} of ${total} correct</div>
        ${masteryBlock}
        <div class="row no-print" style="justify-content:center; margin-top:8px;">
          ${nextButtonsHtml}
        ${
          missedNow.length && !isMissedMode
            ? `<a href="#/missed" class="btn btn-ghost">${t("retryMissed")} (${missedNow.length})</a>`
            : ""
        }
          <button class="btn btn-ghost" id="retakeQuizBtn">${t("retake")}</button>
          <button class="btn btn-ghost" onclick="window.print()">${t("printPdf")}</button>
        </div>
        ${
          !isMissedMode && quiz.subject_slug && quiz.chapter_slug && quiz.difficulty === "all"
            ? `<div style="width:100%; margin-top:6px;">${chapterEngageBarHtml(quiz.subject_slug, quiz.chapter_slug, quiz.subject, quiz.chapter, "General")}</div>`
            : ""
        }
      </div>
    `;
  }

  const stepperHtml = !isMissedMode ? renderLevelStepper(quiz) : "";

  root.innerHTML = `
    <div class="quiz-wrap">
      <div class="breadcrumb no-print">
        <a href="#/">${t("backHome")}</a>
        ${!isMissedMode ? `<span>›</span> <a href="${backHref}">${esc(quiz.subject)}</a> <span>›</span> <span>${esc(quiz.chapter)}</span>` : `<span>›</span> <span>${t("missedNav")}</span>`}
      </div>

      <div class="quiz-head-card">
        <div>
          <h2>${esc(quiz.chapter || t("startMissed"))}</h2>
          <div style="margin-top:6px; display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
            <span class="pill ${esc(quiz.difficulty)}">${quiz.difficulty === "all" ? `★ ${t("fullChapter")}` : esc(quiz.difficulty)}</span>
            <span class="pill verified">✓ ${total} Verified Qs</span>
          </div>
        </div>
        <div class="mode-switch no-print">
          <button data-mode="practice" class="${state.quizMode === "practice" ? "active" : ""}">${t("practice")}</button>
          <button data-mode="exam" class="${state.quizMode === "exam" ? "active" : ""}">${t("exam")}</button>
        </div>
      </div>

      ${stepperHtml}

      <div class="progress-track no-print">
        <div class="progress-fill" style="width:${pct}%"></div>
      </div>

      ${summaryHtml}

      ${quiz.questions
        .map((q, qi) => {
          const sel = state.answers[q.id];
          const showFeedback = state.submitted || (state.quizMode === "practice" && sel !== undefined);
          const hintOpen = state.hints.has(q.id);
          return `
          <div class="q-card">
            <div class="q-meta">
              <span class="pill">Question ${qi + 1} / ${total}</span>
              ${quiz.difficulty === "all" && q.difficulty ? `<span class="pill ${esc(q.difficulty)}">${esc(q.difficulty)}</span>` : ""}
            </div>
            <p class="q-text">${esc(q.question)}</p>
            <div class="opts">
              ${q.options
                .map((opt, oi) => {
                  let cls = "";
                  if (showFeedback) {
                    if (oi === q.correct_index) cls = "correct";
                    else if (oi === sel && sel !== q.correct_index) cls = "wrong";
                  } else if (sel === oi) {
                    cls = "selected";
                  }
                  const rawReason = q.distractor_reasons?.[oi] ? String(q.distractor_reasons[oi]).trim() : "";
                  const validReason =
                    rawReason.length >= 12 &&
                    !["distractor_reasons", "option_notes", "n/a", "none"].includes(rawReason.toLowerCase()) &&
                    !(/[\]\}\[\{]/.test(rawReason) && rawReason.length < 24);
                  const reason =
                    showFeedback && oi !== q.correct_index && validReason
                      ? `<span class="opt-reason">Why not: ${esc(rawReason)}</span>`
                      : "";
                  return `
                  <button class="opt-btn ${cls}" data-qid="${esc(q.id)}" data-oi="${oi}" ${showFeedback ? "disabled" : ""}>
                    <span class="opt-l">${LETTERS[oi]}</span>
                    <span>${esc(opt)}${reason}</span>
                  </button>`;
                })
                .join("")}
            </div>
            ${
              !showFeedback && state.quizMode === "practice" && q.hint
                ? `<div class="no-print"><button class="btn btn-ghost btn-sm" data-hint="${esc(q.id)}">${hintOpen ? t("hideHint") : t("hint")}</button></div>`
                : ""
            }
            ${hintOpen && q.hint ? `<div class="hint-box"><strong>Hint:</strong> ${esc(q.hint)}</div>` : ""}
            ${
              showFeedback
                ? `<div class="explain-box">
                    <strong style="color:${sel === q.correct_index ? "var(--ok)" : "var(--bad)"}">
                      ${sel === undefined ? "Unanswered" : sel === q.correct_index ? "✓ Correct!" : "✕ Incorrect"}
                    </strong>
                    <span>${esc(q.explanation || "")}</span>
                    ${q.quote ? `<span class="cite-line">Source (${esc(q.source_ref || "Textbook")}): “${esc(q.quote)}”</span>` : ""}
                  </div>`
                : ""
            }
          </div>`;
        })
        .join("")}

      ${
        !state.submitted
          ? `<div class="quiz-head-card no-print">
              <span style="font-size:13px; color:var(--muted);">${answered} / ${total} answered</span>
              <button class="btn btn-primary" id="submitQuizBtn">${t("submitExam")}</button>
            </div>`
          : ""
      }
    </div>
  `;

  root.querySelectorAll("[data-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.quizMode = btn.dataset.mode;
      renderQuizRunner(quiz, backHref, isMissedMode);
    });
  });

  root.querySelectorAll("[data-qid]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (state.submitted) return;
      const qid = btn.dataset.qid;
      const oi = Number(btn.dataset.oi);
      state.answers[qid] = oi;
      const qObj = quiz.questions.find((x) => x.id === qid);
      if (state.quizMode === "practice" && qObj) {
        if (oi === qObj.correct_index) delete state.progress.missed[qid];
        else state.progress.missed[qid] = qObj;
        saveProgress();
      }
      renderQuizRunner(quiz, backHref, isMissedMode);
    });
  });

  root.querySelectorAll("[data-hint]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const qid = btn.dataset.hint;
      if (state.hints.has(qid)) state.hints.delete(qid);
      else state.hints.add(qid);
      renderQuizRunner(quiz, backHref, isMissedMode);
    });
  });

  const subBtn = document.getElementById("submitQuizBtn");
  if (subBtn) {
    subBtn.addEventListener("click", () => {
      state.submitted = true;
      quiz.questions.forEach((q) => {
        if (state.answers[q.id] === q.correct_index) delete state.progress.missed[q.id];
        else state.progress.missed[q.id] = q;
      });
      saveProgress();
      renderQuizRunner(quiz, backHref, isMissedMode);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  const retakeBtn = document.getElementById("retakeQuizBtn");
  if (retakeBtn) {
    retakeBtn.addEventListener("click", () => {
      state.answers = {};
      state.submitted = false;
      state.hints = new Set();
      renderQuizRunner(quiz, backHref, isMissedMode);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
  wireChapterEngageBars(root);
}

function renderMissed() {
  const missedList = Object.values(state.progress.missed);
  const root = document.getElementById("appRoot");
  if (!missedList.length) {
    root.innerHTML = `
      <div class="breadcrumb"><a href="#/">${t("backHome")}</a> <span>›</span> <span>${t("missedNav")}</span></div>
      <div class="info-card">
        <strong style="color:var(--ok); font-size:18px;">${t("noMissed")}</strong>
        <div style="margin-top:14px;"><a href="#/" class="btn btn-primary">${t("backHome")}</a></div>
      </div>
    `;
    return;
  }
  renderQuizRunner(
    {
      id: "missed-local",
      subject: t("missedNav"),
      chapter: t("startMissed"),
      difficulty: "medium",
      questions: missedList,
    },
    "#/",
    true
  );
}

function renderChapterNotes(subjectSlug, chapterSlug) {
  const root = document.getElementById("appRoot");
  const notes = (state.catalog.notes || []).filter(
    (n) => matchesMedium(n, state.medium) && n.subject_slug === subjectSlug && n.chapter_slug === chapterSlug
  );
  if (!notes.length) {
    root.innerHTML = `
      <div class="info-card">
        <strong>No Revision Notes published for this chapter yet.</strong>
        <div style="margin-top:12px;"><a href="#/${state.medium}/${esc(subjectSlug)}" class="btn btn-primary">← Back</a></div>
      </div>`;
    return;
  }

  const chName = notes[0].chapter;
  const subjName = notes[0].subject;
  const filtered =
    state.notesFilter === "all" ? notes : notes.filter((n) => n.difficulty === state.notesFilter);
  const levelMap = getChapterLevelMap(subjectSlug, chapterSlug);
  const availDiffs = ["easy", "medium", "hard"].filter((d) => levelMap[d]);

  root.innerHTML = `
    <div class="quiz-wrap">
      <div class="breadcrumb no-print">
        <a href="#/">${t("backHome")}</a> <span>›</span>
        <a href="#/${state.medium}/${esc(subjectSlug)}">${esc(subjName)}</a> <span>›</span>
        <span>${esc(chName)}</span>
      </div>

      <div class="quiz-head-card">
        <div>
          <h2>${esc(chName)}</h2>
          <div style="margin-top:6px; display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
            <span class="pill" style="background:rgba(0,184,244,0.14); color:var(--royal);">📘 ${t("revisionNotes")}</span>
            <span class="pill verified">✓ ${notes.length} Approved Q&amp;A</span>
          </div>
        </div>
        <div class="row no-print">
          <button class="btn btn-ghost btn-sm" id="toggleAllNotesBtn">${state.notesShowAll ? t("hideAllAns") : t("showAllAns")}</button>
          <button class="btn btn-primary btn-sm" onclick="window.print()">${t("printPdf")}</button>
        </div>
      </div>

      <div class="toolbar no-print" style="margin-bottom:2px;">
        <div class="filter-row">
          ${["all", "easy", "medium", "hard"]
            .map(
              (f) =>
                `<button class="filter-pill ${state.notesFilter === f ? "active" : ""}" data-nfilt="${f}">${
                  f === "all" ? `All (${notes.length})` : `${cap(f)} (${notes.filter((n) => n.difficulty === f).length})`
                }</button>`
            )
            .join("")}
        </div>
        ${
          availDiffs.length
            ? `<a href="#/${state.medium}/${esc(subjectSlug)}/${esc(chapterSlug)}/${availDiffs[0]}" class="btn btn-ghost btn-sm">Practice MCQs →</a>`
            : ""
        }
      </div>

      ${filtered
        .map((n, i) => {
          const isOpen = state.notesShowAll || state.notesOpen.has(n.id);
          return `
          <div class="note-card">
            <div class="note-meta">
              <span class="pill ${esc(n.difficulty)}">${esc(n.difficulty)}</span>
              <span>${esc(n.source_ref || "")}</span>
            </div>
            <button class="note-q" data-note-toggle="${esc(n.id)}">
              <span>${i + 1}. ${esc(n.question)}</span>
              <span class="no-print" style="font-size:12px; color:var(--royal); flex-shrink:0;">${isOpen ? "▲" : "▼"}</span>
            </button>
            <div class="note-a ${isOpen ? "" : "hidden"}">${esc(n.answer)}</div>
            ${!isOpen ? `<div class="note-meta no-print"><span>${t("tapReveal")}</span></div>` : ""}
          </div>`;
        })
        .join("")}

      <div class="quiz-head-card no-print" style="display:block; padding:12px 18px;">
        ${chapterEngageBarHtml(subjectSlug, chapterSlug, subjName, chName, "Revision Notes").replace("border-top: 1px solid var(--border);", "")}
      </div>
    </div>
  `;
  wireChapterEngageBars(root);

  root.querySelectorAll("[data-nfilt]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.notesFilter = btn.dataset.nfilt;
      renderChapterNotes(subjectSlug, chapterSlug);
    });
  });
  document.getElementById("toggleAllNotesBtn").addEventListener("click", () => {
    state.notesShowAll = !state.notesShowAll;
    renderChapterNotes(subjectSlug, chapterSlug);
  });
  root.querySelectorAll("[data-note-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.noteToggle;
      if (state.notesShowAll) {
        state.notesShowAll = false;
        notes.forEach((n) => state.notesOpen.add(n.id));
        state.notesOpen.delete(id);
      } else if (state.notesOpen.has(id)) {
        state.notesOpen.delete(id);
      } else {
        state.notesOpen.add(id);
      }
      renderChapterNotes(subjectSlug, chapterSlug);
    });
  });
}

function route() {
  const r = parseRoute();
  if (r.page === "home") {
    state.currentQuizId = null;
    renderHome();
  } else if (r.page === "subject") {
    state.currentQuizId = null;
    renderSubject(r.subjectSlug);
  } else if (r.page === "notes") {
    state.currentQuizId = null;
    renderChapterNotes(r.subjectSlug, r.chapterSlug);
  } else if (r.page === "quiz") {
    const qz = getMergedQuiz(r.subjectSlug, r.chapterSlug, r.difficulty);
    if (!qz) {
      document.getElementById("appRoot").innerHTML = `
        <div class="info-card">
          <strong>Quiz not found.</strong>
          <div style="margin-top:12px;"><a href="#/" class="btn btn-primary">${t("backHome")}</a></div>
        </div>`;
    } else {
      renderQuizRunner(qz, `#/${state.medium}/${r.subjectSlug}`, false);
    }
  } else if (r.page === "missed") {
    renderMissed();
  }
}

function initTheme() {
  const saved = localStorage.getItem("gml_theme") || "light";
  document.documentElement.setAttribute("data-theme", saved);
  document.getElementById("themeBtn").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("gml_theme", next);
  });
}

(async function boot() {
  initTheme();
  document.getElementById("medEnBtn").addEventListener("click", () => {
    state.medium = "en";
    syncMediumButtons();
    window.location.hash = "#/";
    route();
  });
  document.getElementById("medKnBtn").addEventListener("click", () => {
    state.medium = "kn";
    syncMediumButtons();
    window.location.hash = "#/";
    route();
  });
  window.addEventListener("hashchange", route);

  // Site-wide Like & Share bar
  document.getElementById("siteLikeBtn").addEventListener("click", async () => {
    if (state.siteLiked) {
      showToast("Thanks! You already liked Good Minds Learning ♥");
      return;
    }
    state.siteLiked = true;
    localStorage.setItem("gml_site_liked", "1");
    state.counts["site-likes"] = (state.counts["site-likes"] ?? 0) + 1;
    syncSiteCommunityBar();
    showToast("Thank you for liking Good Minds Learning! ♥");
    const remote = await abacusCall("hit", "site-likes");
    if (remote !== null) {
      state.counts["site-likes"] = remote;
      syncSiteCommunityBar();
    }
  });

  document.getElementById("siteShareBtn").addEventListener("click", () => {
    const base = window.location.href.split("#")[0];
    openShareModal({
      title: "Share Good Minds Learning",
      sub: "Karnataka SSLC Exam Preparation Portal",
      text: "Good Minds Learning — Free verified Karnataka SSLC Class 10 quizzes (Easy · Medium · Hard) & Revision Notes!",
      url: base,
    });
  });

  // Share modal controls
  document.getElementById("closeShareBtn").addEventListener("click", () => {
    document.getElementById("shareModal").classList.add("hidden");
  });
  document.getElementById("shareModal").addEventListener("click", (e) => {
    if (e.target.id === "shareModal") e.currentTarget.classList.add("hidden");
  });
  document.getElementById("shCopy").addEventListener("click", async () => {
    const url = document.getElementById("shareUrlPreview").value;
    try { await navigator.clipboard.writeText(url); } catch {}
    showToast("Link copied to clipboard!");
  });
  document.getElementById("shIg").addEventListener("click", async () => {
    const url = document.getElementById("shareUrlPreview").value;
    try { await navigator.clipboard.writeText(url); } catch {}
    showToast("Link copied! Paste it in Instagram Story, Bio, or DM.");
  });
  document.getElementById("shNative").addEventListener("click", async () => {
    if (!state.shareCtx || typeof navigator.share !== "function") return;
    try {
      await navigator.share({
        title: state.shareCtx.title,
        text: state.shareCtx.text,
        url: state.shareCtx.url,
      });
    } catch {}
  });

  // Feedback modal controls
  document.getElementById("closeFbBtn").addEventListener("click", () => {
    document.getElementById("feedbackModal").classList.add("hidden");
  });
  document.getElementById("feedbackModal").addEventListener("click", (e) => {
    if (e.target.id === "feedbackModal") e.currentTarget.classList.add("hidden");
  });
  document.getElementById("fbCopyBtn").addEventListener("click", async () => {
    const ctx = state.fbCtx || { subject: "", chapter: "" };
    const sec = document.getElementById("fbSection").value;
    const msg = document.getElementById("fbText").value.trim();
    if (!msg) { showToast("Please type a short note first."); return; }
    const formatted = `[GoodMindsLearning Feedback]\nSubject: ${ctx.subject}\nChapter: ${ctx.chapter}\nSection: ${sec}\nMessage: ${msg}`;
    try { await navigator.clipboard.writeText(formatted); } catch {}
    showToast("Feedback copied!");
  });
  document.getElementById("fbEmailBtn").addEventListener("click", (e) => {
    e.preventDefault();
    const email = state.config.contact_email;
    if (!email) return;
    const ctx = state.fbCtx || { subject: "", chapter: "" };
    const sec = document.getElementById("fbSection").value;
    const msg = document.getElementById("fbText").value.trim();
    const subj = `Feedback: ${ctx.subject} - ${ctx.chapter} (${sec})`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(msg)}`;
  });

  try {
    const [cfgResp, catResp] = await Promise.all([
      fetch("./data/site_config.json", { cache: "no-store" }),
      fetch("./data/catalog.json", { cache: "no-store" }),
    ]);
    if (cfgResp.ok) state.config = await cfgResp.json();
    if (catResp.ok) state.catalog = await catResp.json();
  } catch (err) {
    console.warn("Could not load catalog:", err);
  }

  if (state.config.report_error_url) {
    const rl = document.getElementById("reportLink");
    rl.href = state.config.report_error_url;
    rl.classList.remove("hidden");
  }
  if (state.catalog.generated_at) {
    document.getElementById("updatedStamp").textContent =
      `Updated ${state.catalog.generated_at.slice(0, 10)} · Verified & human-approved`;
  }

  syncMediumButtons();
  initSiteCounters();
  route();
})();
