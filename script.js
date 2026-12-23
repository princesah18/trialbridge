const BASE_TRIALS = [
  {
    id: "TB-204",
    title: "Targeted Oncology Care & Biomarker Follow-Up Study",
    category: "Cancer",
    phase: "Phase II",
    format: "On-Site",
    status: "Recruiting",
    ageMin: 18,
    ageMax: 75,
    location: "Boston, MA & Partner Clinics",
    duration: "16 weeks",
    sponsor: "Meridian Oncology Group (Sample)",
    summary:
      "Multi-center clinical follow-up evaluating targeted therapy scheduling and quality-of-life markers under standard oncology supervision.",
    criteria: [
      "Adults aged 18 to 75 with confirmed oncology referral",
      "Completed baseline diagnostic imaging within 30 days",
      "Able to attend scheduled outpatient clinic visits"
    ]
  },
  {
    id: "TB-410",
    title: "Early Cancer Screening & Supportive Care Registry",
    category: "Cancer",
    phase: "Phase III",
    format: "Hybrid / Remote",
    status: "Recruiting",
    ageMin: 25,
    ageMax: 80,
    location: "New Delhi & Regional Centers",
    duration: "24 weeks",
    sponsor: "Apex Cancer Research Network (Sample)",
    summary:
      "Observational and supportive care study coordinating routine blood-panel tracking with telehealth check-ins.",
    criteria: [
      "Adults aged 25 to 80 enrolled with a treating oncologist",
      "Willingness to share periodic lab summaries via clinic portal",
      "No concurrent enrollment in conflicting interventional protocols"
    ]
  },
  {
    id: "TB-512",
    title: "Long-Acting HIV Adherence & Antiviral Follow-Up Trial",
    category: "HIV",
    phase: "Phase III",
    format: "Hybrid / Remote",
    status: "Recruiting",
    ageMin: 18,
    ageMax: 70,
    location: "Mumbai & Virtual Check-Ins",
    duration: "28 weeks",
    sponsor: "Global Antiviral Collaborative (Sample)",
    summary:
      "Evaluating long-interval outpatient scheduling, patient adherence support, and routine wellness monitoring in HIV care.",
    criteria: [
      "Adults aged 18 to 70 under active physician care",
      "Stable baseline health profile over the past 8 weeks",
      "Access to a phone for confidential appointment reminders"
    ]
  },
  {
    id: "TB-529",
    title: "HIV Preventive Care & Wellness Monitoring Cohort",
    category: "HIV",
    phase: "Phase II",
    format: "On-Site",
    status: "Recruiting",
    ageMin: 18,
    ageMax: 65,
    location: "Atlanta, GA & 6 Clinics",
    duration: "20 weeks",
    sponsor: "CareBridge Infectious Health (Sample)",
    summary:
      "Outpatient clinical study tracking preventive care schedules, lab safety panels, and patient-reported outcomes.",
    criteria: [
      "Adults aged 18 to 65 meeting baseline clinic screening",
      "Able to complete quarterly laboratory check-ups",
      "Informed consent reviewed with site coordinator"
    ]
  },
  {
    id: "TB-608",
    title: "Rabies Post-Exposure Immunization Schedule & Follow-Up Study",
    category: "Rabies",
    phase: "Phase III",
    format: "On-Site",
    status: "Recruiting",
    ageMin: 18,
    ageMax: 70,
    location: "Bengaluru & Partner Hospitals",
    duration: "12 weeks",
    sponsor: "Public Immunization Research Unit (Sample)",
    summary:
      "Clinical evaluation comparing streamlined outpatient immunization visit schedules and antibody durability follow-up.",
    criteria: [
      "Healthy adults aged 18 to 70 eligible for preventive immunization study",
      "No prior rabies vaccination within the past 12 months",
      "Available for scheduled day-0, day-7, and follow-up visits"
    ]
  },
  {
    id: "TB-311",
    title: "Home-Monitored Lipid & Cardiovascular Health Registry",
    category: "Cardiology",
    phase: "Phase III",
    format: "Hybrid / Remote",
    status: "Recruiting",
    ageMin: 35,
    ageMax: 80,
    location: "Remote + Regional Labs",
    duration: "24 weeks",
    sponsor: "CardioVantage Institute (Sample)",
    summary:
      "Decentralized Phase III evaluation pairing wearable vitals tracking with quarterly cardiovascular lab panels.",
    criteria: [
      "Adults aged 35 to 80 with elevated cardiovascular risk markers",
      "Stable baseline medication regimen for at least 6 weeks",
      "Access to a smartphone for home vitals sync"
    ]
  },
  {
    id: "TB-118",
    title: "Early-Stage Neurological Care & Cognitive Baseline Study",
    category: "Neurology",
    phase: "Phase I",
    format: "On-Site",
    status: "Recruiting",
    ageMin: 21,
    ageMax: 68,
    location: "San Diego, CA",
    duration: "12 weeks",
    sponsor: "Synapse Clinical Center (Sample)",
    summary:
      "First-in-cohort safety and tolerability study tracking cognitive stability and standard outpatient assessments.",
    criteria: [
      "Adults aged 21 to 68 meeting early-stage screening criteria",
      "Caregiver or study partner available for scheduled assessments",
      "No contraindications to standard clinic imaging"
    ]
  },
  {
    id: "TB-245",
    title: "Once-Weekly Metabolic Wellness Multi-Center Study",
    category: "Metabolic",
    phase: "Phase II",
    format: "Hybrid / Remote",
    status: "Recruiting",
    ageMin: 18,
    ageMax: 70,
    location: "Chicago, IL & Virtual",
    duration: "20 weeks",
    sponsor: "Kinetix Metabolic Labs (Sample)",
    summary:
      "Investigating glycemic variability and metabolic panel trends using continuous sensor telemetry.",
    criteria: [
      "Adults aged 18 to 70 with documented insulin resistance",
      "Willingness to wear a provided continuous sensor",
      "No major surgery within the last 12 months"
    ]
  },
  {
    id: "TB-276",
    title: "Outpatient Cardiac Recovery & Exercise Tolerance Trial",
    category: "Cardiology",
    phase: "Phase II",
    format: "On-Site",
    status: "Recruiting",
    ageMin: 40,
    ageMax: 82,
    location: "New York, NY",
    duration: "18 weeks",
    sponsor: "Northstar Clinical Group (Sample)",
    summary:
      "Assessing cardiovascular recovery and exercise tolerance using standardized outpatient assessments.",
    criteria: [
      "Adults aged 40 to 82 with mild-to-moderate cardiac symptoms",
      "Stable blood pressure on current prescribed therapy",
      "Ability to complete baseline 6-minute walk assessment"
    ]
  }
];

const STORAGE_KEYS = {
  user: "trialbridge_demo_user",
  customTrials: "trialbridge_custom_trials",
  inquiries: "trialbridge_demo_inquiries",
  saved: "trialbridge_saved_ids"
};

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

const state = {
  category: "all",
  phase: "all",
  format: "all",
  search: "",
  age: null,
  onlySaved: false,
  savedIds: new Set(loadJson(STORAGE_KEYS.saved, [])),
  customTrials: loadJson(STORAGE_KEYS.customTrials, []),
  inquiries: loadJson(STORAGE_KEYS.inquiries, [
    {
      id: "INQ-101",
      trialId: "TB-204",
      trialTitle: "Targeted Oncology Care & Biomarker Follow-Up Study",
      patientName: "Meera Nair (Sample)",
      contact: "meera.sample@example.com",
      createdAt: "Sample Referral"
    }
  ]),
  user: loadJson(STORAGE_KEYS.user, null),
  authModalRole: "patient",
  activeModalTrialId: null
};

const els = {
  trialsGrid: document.getElementById("trialsGrid"),
  emptyState: document.getElementById("emptyState"),
  resultsCountText: document.getElementById("resultsCountText"),
  activeCriteriaBadge: document.getElementById("activeCriteriaBadge"),
  metricTotalStudies: document.getElementById("metricTotalStudies"),
  searchInput: document.getElementById("searchInput"),
  phaseFilter: document.getElementById("phaseFilter"),
  formatFilter: document.getElementById("formatFilter"),
  categoryChips: document.getElementById("categoryChips"),
  resetFiltersBtn: document.getElementById("resetFiltersBtn"),
  emptyResetBtn: document.getElementById("emptyResetBtn"),
  quickMatchForm: document.getElementById("quickMatchForm"),
  qmCondition: document.getElementById("qmCondition"),
  qmAge: document.getElementById("qmAge"),
  qmPhase: document.getElementById("qmPhase"),
  qmFormat: document.getElementById("qmFormat"),
  quickMatchCount: document.getElementById("quickMatchCount"),
  savedCount: document.getElementById("savedCount"),
  openSavedBtn: document.getElementById("openSavedBtn"),
  studyModal: document.getElementById("studyModal"),
  closeModalBtn: document.getElementById("closeModalBtn"),
  modalPhase: document.getElementById("modalPhase"),
  modalCode: document.getElementById("modalCode"),
  modalTitle: document.getElementById("modalTitle"),
  modalSponsor: document.getElementById("modalSponsor"),
  modalMetaGrid: document.getElementById("modalMetaGrid"),
  modalDescription: document.getElementById("modalDescription"),
  modalCriteria: document.getElementById("modalCriteria"),
  modalInquiryForm: document.getElementById("modalInquiryForm"),
  modalFeedback: document.getElementById("modalFeedback"),
  partnerForm: document.getElementById("partnerForm"),
  partnerFeedback: document.getElementById("partnerFeedback"),
  faqList: document.getElementById("faqList"),
  mobileMenuBtn: document.getElementById("mobileMenuBtn"),
  navLinks: document.getElementById("navLinks"),
  // Auth & Role Portals
  authHeaderControls: document.getElementById("authHeaderControls"),
  userHeaderBadge: document.getElementById("userHeaderBadge"),
  headerUserRole: document.getElementById("headerUserRole"),
  headerUserName: document.getElementById("headerUserName"),
  openPatientLoginBtn: document.getElementById("openPatientLoginBtn"),
  openResearcherLoginBtn: document.getElementById("openResearcherLoginBtn"),
  heroAuthBtn: document.getElementById("heroAuthBtn"),
  splitResearcherBtn: document.getElementById("splitResearcherBtn"),
  logoutBtn: document.getElementById("logoutBtn"),
  portalLogoutBtn: document.getElementById("portalLogoutBtn"),
  switchRoleQuickBtn: document.getElementById("switchRoleQuickBtn"),
  navPortalLink: document.getElementById("navPortalLink"),
  portalSection: document.getElementById("portalSection"),
  portalKicker: document.getElementById("portalKicker"),
  portalHeading: document.getElementById("portalHeading"),
  portalSubtext: document.getElementById("portalSubtext"),
  patientPortalView: document.getElementById("patientPortalView"),
  researcherPortalView: document.getElementById("researcherPortalView"),
  patientSavedList: document.getElementById("patientSavedList"),
  patientInquiryList: document.getElementById("patientInquiryList"),
  researcherInquiryList: document.getElementById("researcherInquiryList"),
  addTrialForm: document.getElementById("addTrialForm"),
  addTrialFeedback: document.getElementById("addTrialFeedback"),
  authModal: document.getElementById("authModal"),
  closeAuthModalBtn: document.getElementById("closeAuthModalBtn"),
  tabPatientRole: document.getElementById("tabPatientRole"),
  tabResearcherRole: document.getElementById("tabResearcherRole"),
  authForm: document.getElementById("authForm"),
  authName: document.getElementById("authName"),
  authEmail: document.getElementById("authEmail"),
  authOrgGroup: document.getElementById("authOrgGroup"),
  authOrg: document.getElementById("authOrg"),
  authPassword: document.getElementById("authPassword"),
  authSubmitBtn: document.getElementById("authSubmitBtn"),
  quickDemoFillBtn: document.getElementById("quickDemoFillBtn")
};

function getAllTrials() {
  return [...state.customTrials, ...BASE_TRIALS];
}

function getFilteredTrials() {
  const query = state.search.trim().toLowerCase();
  return getAllTrials().filter((trial) => {
    if (state.onlySaved && !state.savedIds.has(trial.id)) return false;
    if (state.category !== "all" && trial.category !== state.category) return false;
    if (state.phase !== "all" && trial.phase !== state.phase) return false;
    if (state.format !== "all" && trial.format !== state.format) return false;
    if (state.age !== null && (state.age < trial.ageMin || state.age > trial.ageMax)) return false;
    if (query) {
      const hay = `${trial.id} ${trial.title} ${trial.category} ${trial.location} ${trial.summary}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });
}

function updateQuickPreviewCount() {
  const ageVal = Number(els.qmAge.value) || null;
  const condVal = els.qmCondition.value;
  const phaseVal = els.qmPhase.value;
  const formatVal = els.qmFormat.value;

  const matches = getAllTrials().filter((trial) => {
    if (condVal !== "all" && trial.category !== condVal) return false;
    if (phaseVal !== "all" && trial.phase !== phaseVal) return false;
    if (formatVal !== "all" && trial.format !== formatVal) return false;
    if (ageVal !== null && (ageVal < trial.ageMin || ageVal > trial.ageMax)) return false;
    return true;
  });

  els.quickMatchCount.textContent = `${matches.length} ${matches.length === 1 ? "study" : "studies"}`;
}

function renderTrials() {
  const all = getAllTrials();
  const matches = getFilteredTrials();
  els.trialsGrid.innerHTML = "";
  els.metricTotalStudies.textContent = String(all.length);
  els.savedCount.textContent = String(state.savedIds.size);
  els.resultsCountText.textContent = `Showing ${matches.length} of ${all.length} active studies`;

  const badges = [];
  if (state.age !== null) badges.push(`Age: ${state.age}`);
  if (state.onlySaved) badges.push("Saved Only");
  if (badges.length > 0) {
    els.activeCriteriaBadge.textContent = badges.join(" · ");
    els.activeCriteriaBadge.classList.remove("hidden");
  } else {
    els.activeCriteriaBadge.classList.add("hidden");
  }

  if (matches.length === 0) {
    els.emptyState.classList.remove("hidden");
    return;
  }
  els.emptyState.classList.add("hidden");

  matches.forEach((trial) => {
    const isSaved = state.savedIds.has(trial.id);
    const card = document.createElement("article");
    card.className = "trial-card";
    card.innerHTML = `
      <div>
        <div class="trial-top">
          <div class="trial-badges">
            <span class="pill pill-teal">${trial.phase}</span>
            <span class="pill pill-neutral">${trial.category}</span>
          </div>
          <button class="save-btn ${isSaved ? "saved" : ""}" data-save-id="${trial.id}" type="button">
            ${isSaved ? "Saved" : "Save"}
          </button>
        </div>
        <div class="study-code">${trial.id} · ${trial.status}</div>
        <h3 class="trial-title">${trial.title}</h3>
        <p class="trial-summary">${trial.summary}</p>
      </div>

      <div>
        <div class="trial-meta">
          <div>
            <span class="meta-label">Age Range</span>
            <span class="meta-val">${trial.ageMin}–${trial.ageMax} yrs</span>
          </div>
          <div>
            <span class="meta-label">Visit Format</span>
            <span class="meta-val">${trial.format}</span>
          </div>
          <div>
            <span class="meta-label">Location</span>
            <span class="meta-val">${trial.location}</span>
          </div>
          <div>
            <span class="meta-label">Duration</span>
            <span class="meta-val">${trial.duration}</span>
          </div>
        </div>
        <div class="trial-actions">
          <span class="match-tag">${state.age !== null ? "Age-aligned" : "Criteria available"}</span>
          <button class="btn btn-secondary btn-sm" data-open-id="${trial.id}" type="button">View Details</button>
        </div>
      </div>
    `;
    els.trialsGrid.appendChild(card);
  });
}

function renderAuthAndPortals() {
  const user = state.user;
  if (!user) {
    els.authHeaderControls.classList.remove("hidden");
    els.userHeaderBadge.classList.add("hidden");
    els.navPortalLink.classList.add("hidden");
    els.portalSection.classList.add("hidden");
    return;
  }

  els.authHeaderControls.classList.add("hidden");
  els.userHeaderBadge.classList.remove("hidden");
  els.navPortalLink.classList.remove("hidden");
  els.portalSection.classList.remove("hidden");

  const isResearcher = user.role === "researcher";
  els.headerUserRole.textContent = isResearcher ? "Researcher" : "Patient";
  els.headerUserName.textContent = user.name;
  els.portalKicker.textContent = isResearcher ? "Researcher Workspace" : "Patient Workspace";
  els.portalHeading.textContent = `Welcome, ${user.name}`;
  els.portalSubtext.textContent = isResearcher
    ? `Signed in as Medical Researcher${user.org ? ` · ${user.org}` : ""} (${user.email})`
    : `Signed in as Patient / Caregiver (${user.email})`;

  els.patientPortalView.classList.toggle("hidden", isResearcher);
  els.researcherPortalView.classList.toggle("hidden", !isResearcher);

  if (isResearcher) {
    renderResearcherInquiries();
  } else {
    renderPatientPortalLists();
  }
}

function renderPatientPortalLists() {
  const all = getAllTrials();
  const savedTrials = all.filter((t) => state.savedIds.has(t.id));

  els.patientSavedList.innerHTML = savedTrials.length
    ? savedTrials
        .map(
          (t) => `
          <div class="portal-item">
            <div class="portal-item-title">${t.id} · ${t.title}</div>
            <div class="portal-item-meta">${t.category} · ${t.phase} · ${t.location}</div>
          </div>`
        )
        .join("")
    : `<div class="portal-empty">No saved studies yet. Click "Save" on any study card below.</div>`;

  const mine = state.inquiries.filter(
    (inq) => !state.user || inq.contact === state.user.email || inq.patientName === state.user.name
  );

  els.patientInquiryList.innerHTML = mine.length
    ? mine
        .map(
          (inq) => `
          <div class="portal-item">
            <div class="portal-item-title">${inq.trialId} · ${inq.trialTitle}</div>
            <div class="portal-item-meta">Submitted as ${inq.patientName} · ${inq.createdAt}</div>
          </div>`
        )
        .join("")
    : `<div class="portal-empty">No inquiries submitted yet. Open any trial and send a pre-screen inquiry.</div>`;
}

function renderResearcherInquiries() {
  els.researcherInquiryList.innerHTML = state.inquiries.length
    ? state.inquiries
        .map(
          (inq) => `
          <div class="portal-item">
            <div class="portal-item-title">${inq.patientName} → ${inq.trialId}</div>
            <div class="portal-item-meta">${inq.trialTitle} · Contact: ${inq.contact} (${inq.createdAt})</div>
          </div>`
        )
        .join("")
    : `<div class="portal-empty">No candidate inquiries received yet.</div>`;
}

function setAuthModalRole(role) {
  state.authModalRole = role;
  const isResearcher = role === "researcher";
  els.tabPatientRole.classList.toggle("active", !isResearcher);
  els.tabResearcherRole.classList.toggle("active", isResearcher);
  els.authOrgGroup.classList.toggle("hidden", !isResearcher);
  els.authOrg.required = isResearcher;
  els.authSubmitBtn.textContent = isResearcher ? "Sign In as Medical Researcher" : "Sign In as Patient";
}

function openAuthModal(role = "patient") {
  setAuthModalRole(role);
  els.authModal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeAuthModal() {
  els.authModal.classList.add("hidden");
  document.body.style.overflow = "";
}

function syncCategoryChips() {
  const chips = els.categoryChips.querySelectorAll(".chip");
  chips.forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.category === state.category);
  });
}

function resetAllFilters() {
  state.category = "all";
  state.phase = "all";
  state.format = "all";
  state.search = "";
  state.age = null;
  state.onlySaved = false;

  els.searchInput.value = "";
  els.phaseFilter.value = "all";
  els.formatFilter.value = "all";
  syncCategoryChips();
  renderTrials();
}

function openStudyModal(trialId) {
  const trial = getAllTrials().find((t) => t.id === trialId);
  if (!trial) return;

  state.activeModalTrialId = trial.id;
  els.modalPhase.textContent = trial.phase;
  els.modalCode.textContent = `${trial.id} · ${trial.category}`;
  els.modalTitle.textContent = trial.title;
  els.modalSponsor.textContent = `${trial.sponsor} — ${trial.location}`;
  els.modalDescription.textContent = trial.summary;

  els.modalMetaGrid.innerHTML = `
    <div><span class="meta-label">Age Range</span><span class="meta-val">${trial.ageMin}–${trial.ageMax} years</span></div>
    <div><span class="meta-label">Visit Format</span><span class="meta-val">${trial.format}</span></div>
    <div><span class="meta-label">Duration</span><span class="meta-val">${trial.duration}</span></div>
  `;

  els.modalCriteria.innerHTML = trial.criteria.map((c) => `<li>${c}</li>`).join("");
  els.modalFeedback.classList.add("hidden");
  els.modalInquiryForm.reset();

  if (state.user) {
    document.getElementById("inqName").value = state.user.name;
    document.getElementById("inqContact").value = state.user.email;
  }

  els.studyModal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeStudyModal() {
  els.studyModal.classList.add("hidden");
  document.body.style.overflow = "";
}

function signOutUser() {
  state.user = null;
  saveJson(STORAGE_KEYS.user, null);
  renderAuthAndPortals();
}

// Event Listeners
els.searchInput.addEventListener("input", (e) => {
  state.search = e.target.value;
  renderTrials();
});

els.phaseFilter.addEventListener("change", (e) => {
  state.phase = e.target.value;
  renderTrials();
});

els.formatFilter.addEventListener("change", (e) => {
  state.format = e.target.value;
  renderTrials();
});

els.categoryChips.addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  state.category = btn.dataset.category;
  syncCategoryChips();
  renderTrials();
});

els.resetFiltersBtn.addEventListener("click", resetAllFilters);
els.emptyResetBtn.addEventListener("click", resetAllFilters);

[els.qmCondition, els.qmAge, els.qmPhase, els.qmFormat].forEach((el) => {
  el.addEventListener("input", updateQuickPreviewCount);
  el.addEventListener("change", updateQuickPreviewCount);
});

els.quickMatchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  state.category = els.qmCondition.value;
  state.phase = els.qmPhase.value;
  state.format = els.qmFormat.value;
  state.age = Number(els.qmAge.value) || null;
  state.onlySaved = false;

  els.phaseFilter.value = state.phase;
  els.formatFilter.value = state.format;
  syncCategoryChips();
  renderTrials();
  document.getElementById("matcher").scrollIntoView({ behavior: "smooth" });
});

els.trialsGrid.addEventListener("click", (e) => {
  const saveBtn = e.target.closest("[data-save-id]");
  if (saveBtn) {
    const id = saveBtn.dataset.saveId;
    if (state.savedIds.has(id)) state.savedIds.delete(id);
    else state.savedIds.add(id);
    saveJson(STORAGE_KEYS.saved, Array.from(state.savedIds));
    renderTrials();
    renderAuthAndPortals();
    return;
  }

  const openBtn = e.target.closest("[data-open-id]");
  if (openBtn) {
    openStudyModal(openBtn.dataset.openId);
  }
});

els.openSavedBtn.addEventListener("click", () => {
  state.onlySaved = !state.onlySaved;
  renderTrials();
  document.getElementById("matcher").scrollIntoView({ behavior: "smooth" });
});

els.closeModalBtn.addEventListener("click", closeStudyModal);
els.studyModal.addEventListener("click", (e) => {
  if (e.target === els.studyModal) closeStudyModal();
});

els.openPatientLoginBtn.addEventListener("click", () => openAuthModal("patient"));
els.openResearcherLoginBtn.addEventListener("click", () => openAuthModal("researcher"));
els.heroAuthBtn.addEventListener("click", () => openAuthModal("patient"));
els.splitResearcherBtn.addEventListener("click", () => openAuthModal("researcher"));
els.switchRoleQuickBtn.addEventListener("click", () =>
  openAuthModal(state.user && state.user.role === "patient" ? "researcher" : "patient")
);
els.closeAuthModalBtn.addEventListener("click", closeAuthModal);
els.authModal.addEventListener("click", (e) => {
  if (e.target === els.authModal) closeAuthModal();
});

els.tabPatientRole.addEventListener("click", () => setAuthModalRole("patient"));
els.tabResearcherRole.addEventListener("click", () => setAuthModalRole("researcher"));

els.quickDemoFillBtn.addEventListener("click", () => {
  if (state.authModalRole === "researcher") {
    els.authName.value = "Dr. Prince Sah";
    els.authEmail.value = "researcher@trialbridge.demo";
    els.authOrg.value = "National Clinical Research Institute";
    els.authPassword.value = "demo1234";
  } else {
    els.authName.value = "Aarav Verma";
    els.authEmail.value = "patient@trialbridge.demo";
    els.authPassword.value = "demo1234";
  }
});

els.authForm.addEventListener("submit", (e) => {
  e.preventDefault();
  state.user = {
    role: state.authModalRole,
    name: els.authName.value.trim(),
    email: els.authEmail.value.trim(),
    org: state.authModalRole === "researcher" ? els.authOrg.value.trim() : ""
  };
  saveJson(STORAGE_KEYS.user, state.user);
  closeAuthModal();
  renderAuthAndPortals();
  els.portalSection.scrollIntoView({ behavior: "smooth" });
});

els.logoutBtn.addEventListener("click", signOutUser);
els.portalLogoutBtn.addEventListener("click", signOutUser);

els.addTrialForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("newTrialTitle").value.trim();
  const category = document.getElementById("newTrialCat").value;
  const phase = document.getElementById("newTrialPhase").value;
  const format = document.getElementById("newTrialFormat").value;
  const location = document.getElementById("newTrialLocation").value.trim();
  const ageMin = Number(document.getElementById("newTrialAgeMin").value) || 18;
  const ageMax = Number(document.getElementById("newTrialAgeMax").value) || 75;
  const summary = document.getElementById("newTrialSummary").value.trim();

  const newId = `TB-${Math.floor(700 + Math.random() * 290)}`;
  const newTrial = {
    id: newId,
    title,
    category,
    phase,
    format,
    status: "Recruiting",
    ageMin,
    ageMax,
    location,
    duration: "16 weeks",
    sponsor: state.user && state.user.org ? state.user.org : "Partner Research Site",
    summary,
    criteria: [
      `Adults aged ${ageMin} to ${ageMax}`,
      `Confirmed physician referral in ${category} focus area`,
      `Format: ${format}`
    ]
  };

  state.customTrials.unshift(newTrial);
  saveJson(STORAGE_KEYS.customTrials, state.customTrials);
  updateQuickPreviewCount();
  renderTrials();

  els.addTrialFeedback.textContent = `Published ${newId} ("${title}") to the live directory.`;
  els.addTrialFeedback.classList.remove("hidden");
  els.addTrialForm.reset();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!els.studyModal.classList.contains("hidden")) closeStudyModal();
    if (!els.authModal.classList.contains("hidden")) closeAuthModal();
  }
});

els.modalInquiryForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("inqName").value.trim();
  const contact = document.getElementById("inqContact").value.trim();
  const trial = getAllTrials().find((t) => t.id === state.activeModalTrialId);

  if (trial) {
    state.inquiries.unshift({
      id: `INQ-${Date.now().toString().slice(-4)}`,
      trialId: trial.id,
      trialTitle: trial.title,
      patientName: name,
      contact,
      createdAt: "Just now"
    });
    saveJson(STORAGE_KEYS.inquiries, state.inquiries);
    renderAuthAndPortals();
  }

  els.modalFeedback.textContent = `Pre-screen inquiry recorded for ${name}. Visible in Patient & Researcher portals.`;
  els.modalFeedback.classList.remove("hidden");
});

els.partnerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const org = document.getElementById("orgName").value.trim();
  els.partnerFeedback.textContent = `Demo confirmation: Site verification request received for ${org}.`;
  els.partnerFeedback.classList.remove("hidden");
  els.partnerForm.reset();
});

els.faqList.addEventListener("click", (e) => {
  const trigger = e.target.closest(".faq-trigger");
  if (!trigger) return;
  const item = trigger.closest(".faq-item");
  const isOpen = item.classList.toggle("open");
  trigger.setAttribute("aria-expanded", String(isOpen));
});

els.mobileMenuBtn.addEventListener("click", () => {
  const isOpen = els.navLinks.classList.toggle("open");
  els.mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
});

// Initial render
updateQuickPreviewCount();
renderTrials();
renderAuthAndPortals();
