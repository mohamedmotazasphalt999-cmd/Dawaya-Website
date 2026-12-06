const $ = (id) => document.getElementById(id);

const STORE = {
  meds: "dawaya_complete_meds",
  profile: "dawaya_complete_profile",
  fired: "dawaya_reminder_fired",
};

let meds = load(STORE.meds, []);
let profile = load(STORE.profile, {});
let lang = profile.language || "ar";
let history = [];
let map = null;
let userMarker = null;
let facilityMarkers = [];

const dict = {
  ar: {
    setupTitle: "خلّينا نجهّز مساحتك الصحية",
    setupIntro: "أجب عن الأسئلة الاختيارية لتخصيص تجربتك. يمكنك تخطي أي سؤال.",
    finishSetup: "ابدأ استخدام Dawaya",
    skip: "تخطي",
    setupPrivacy:
      "هذه النسخة تحفظ البيانات على جهازك فقط. لا تدخل معلومات صحية حساسة أو بيانات تعريفية.",
    workspace: "مساحة الرعاية",
    home: "الرئيسية",
    myMeds: "أدويتي",
    prescription: "الروشتة",
    assistant: "مساعد Dawaya AI",
    emergency: "الطوارئ",
    profile: "ملفي الصحي",
    privacy: "الخصوصية أولاً",
    privacySub: "بياناتك تبقى في هذا المتصفح.",
    daily: "رعايتك اليومية",
    privateSpace: "مساحة خاصة",
    welcome: "أهلاً بك في Dawaya",
    heroTitle: "رعاية أذكى، ليوم أكثر اطمئناناً.",
    heroText: "نظّم أدويتك، اسأل مساعدك الصحي، واعثر على المساعدة عند الحاجة.",
    manage: "إدارة أدويتي ←",
    overview: "نظرة عامة",
    summary: "ملخصك الصحي",
    registered: "الأدوية المسجلة",
    onDevice: "على هذا الجهاز",
    reminders: "مواعيد اليوم",
    savedSchedule: "حسب جدولك",
    pharmacy: "الصيدلية المفضلة",
    profileSetting: "من الملف الصحي",
    medicineSchedule: "جدول الأدوية",
    viewAll: "عرض الكل",
    noMeds: "لم تضف أدوية بعد.",
    ask: "اسأل Dawaya",
    askText: "معلومات صحية عامة بالعربية أو الإنجليزية.",
    chatNow: "ابدأ المحادثة",
    needHelp: "تحتاج مساعدة طارئة؟",
    helpText: "اعثر على مستشفى قريب أو اتصل بالإسعاف 123.",
    organize: "نظّم رعايتك",
    addMed: "إضافة دواء",
    medName: "اسم الدواء",
    prescribedDose: "الجرعة كما في الوصفة",
    takeAt: "موعد التناول",
    medNotes: "ملاحظات (اختياري)",
    enableReminder: "تفعيل تذكير يومي أثناء فتح الموقع",
    save: "حفظ",
    cancel: "إلغاء",
    doseSafety:
      "أدخل تعليمات الطبيب كما هي. لا تستخدم Dawaya لتحديد الجرعات أو تغييرها.",
    prescriptionTitle: "قارئ الروشتة",
    uploadTitle: "ارفع صورة الروشتة",
    uploadText:
      "ستتم محاولة قراءة النص داخل متصفحك. راجع كل كلمة بنفسك قبل استخدامها.",
    choosePhoto: "اختيار صورة",
    recognizedText: "النص المستخرج (قابل للتعديل)",
    askAIAboutRx: "اسأل AI عن النص",
    copyText: "نسخ النص",
    rxWarning:
      "تنبيه: OCR قد يخطئ في أسماء الأدوية والجرعات. لا تعتمد على القراءة الآلية لتناول الدواء. أكّد كل شيء مع الصيدلي أو الطبيب.",
    assistantTitle: "مساعدك الصحي الذكي",
    generalInfo: "معلومات صحية عامة فقط",
    chatWelcome:
      "أهلاً! أنا مساعد Dawaya. أستطيع شرح معلومات صحية عامة. كيف أساعدك؟",
    chatPlaceholder: "اكتب سؤالك...",
    chatDisclaimer: "ليس بديلاً عن الطبيب أو الصيدلي. للطوارئ اتصل بـ123.",
    askAbout: "يمكنك السؤال عن",
    topic1: "شرح مصطلحات صحية عامة",
    topic2: "معلومات عامة عن الأدوية",
    topic3: "الاستعداد لزيارة الطبيب",
    aiLimit: "لا يشخّص ولا يصف العلاج ولا يغيّر الجرعات.",
    readReplies: "قراءة الردود بصوت عالٍ",
    emTitle: "المساعدة الطبية عند الحاجة",
    emText: "اسمح بالموقع لعرض المستشفيات وأقسام الطوارئ القريبة.",
    urgent: "حالة طارئة في مصر؟",
    callNow: "اتصل بالإسعاف فوراً، ولا تنتظر الخريطة أو AI.",
    callAmbulance: "اتصل بالإسعاف",
    nearHospitals: "أقرب المستشفيات والطوارئ",
    locationAsk: "لن نطلب موقعك إلا عند الضغط على الزر.",
    useLocation: "استخدم موقعي",
    mapEmpty: "ستظهر النتائج هنا بعد تحديد موقعك.",
    mapCaution:
      "بيانات الخرائط قد تكون ناقصة أو قديمة. تأكد من توفر قسم الطوارئ هاتفياً. لا تعتمد على الخريطة بدلاً من الإسعاف.",
    preferences: "التفضيلات",
    displayName: "الاسم المفضل (اختياري)",
    age: "العمر (اختياري)",
    gender: "النوع (اختياري)",
    preferNot: "أفضل عدم الإجابة",
    male: "ذكر",
    female: "أنثى",
    other: "أفضل وصفاً آخر",
    language: "اللغة",
    conditions: "حالات صحية (اختياري)",
    saveProfile: "حفظ الملف",
    deleteData: "حذف كل بيانات هذا المتصفح",
    localNote:
      "البيانات في هذه النسخة محفوظة محلياً في متصفحك وليست مشفرة أو مناسبة لسجلات المرضى الحقيقية. لا تدخل معلومات صحية حساسة.",
    footer: "معلومات عامة وليست بديلاً عن الرعاية الطبية.",
  },

  en: {
    setupTitle: "Let’s set up your health space",
    setupIntro:
      "Answer optional questions to personalize Dawaya. You can skip any question.",
    finishSetup: "Start using Dawaya",
    skip: "Skip",
    setupPrivacy:
      "This demo stores data only on your device. Do not enter sensitive health or identifying information.",
    workspace: "CARE SPACE",
    home: "Home",
    myMeds: "My medicines",
    prescription: "Prescription",
    assistant: "Dawaya AI",
    emergency: "Emergency",
    profile: "Health profile",
    privacy: "Privacy first",
    privacySub: "Your data stays in this browser.",
    daily: "YOUR DAILY CARE",
    privateSpace: "Private space",
    welcome: "Welcome to Dawaya",
    heroTitle: "Smarter care for more confident days.",
    heroText:
      "Organize medicines, ask your health assistant, and find help when needed.",
    manage: "Manage medicines →",
    overview: "OVERVIEW",
    summary: "Your health summary",
    registered: "Saved medicines",
    onDevice: "On this device",
    reminders: "Today's reminders",
    savedSchedule: "Based on your schedule",
    pharmacy: "Preferred pharmacy",
    profileSetting: "From your health profile",
    medicineSchedule: "Medicine schedule",
    viewAll: "View all",
    noMeds: "No medicines added yet.",
    ask: "Ask Dawaya",
    askText: "General health information in Arabic or English.",
    chatNow: "Start chatting",
    needHelp: "Need emergency help?",
    helpText: "Find a nearby hospital or call Egypt ambulance 123.",
    organize: "ORGANIZE YOUR CARE",
    addMed: "Add medicine",
    medName: "Medicine name",
    prescribedDose: "Dose as written on prescription",
    takeAt: "Time to take",
    medNotes: "Notes (optional)",
    enableReminder: "Daily reminder while this website is open",
    save: "Save",
    cancel: "Cancel",
    doseSafety:
      "Enter the clinician's instructions exactly. Dawaya does not set or change doses.",
    prescriptionTitle: "Prescription reader",
    uploadTitle: "Upload a prescription image",
    uploadText:
      "Text will be recognized in your browser. Review every word before using it.",
    choosePhoto: "Choose image",
    recognizedText: "Recognized text (editable)",
    askAIAboutRx: "Ask AI about this text",
    copyText: "Copy text",
    rxWarning:
      "OCR can misread medicine names and doses. Never rely on automated reading to take medicine. Confirm everything with a pharmacist or doctor.",
    assistantTitle: "Your AI health assistant",
    generalInfo: "General health information only",
    chatWelcome:
      "Hello! I'm Dawaya. I can explain general health information. How can I help?",
    chatPlaceholder: "Type your question...",
    chatDisclaimer:
      "Not a substitute for a doctor or pharmacist. For emergencies call 123.",
    askAbout: "You can ask about",
    topic1: "General health terms",
    topic2: "General medicine information",
    topic3: "Preparing for a doctor visit",
    aiLimit: "No diagnosis, prescriptions, or dose changes.",
    readReplies: "Read replies aloud",
    emTitle: "Medical help when needed",
    emText:
      "Allow location access to show nearby hospitals and emergency departments.",
    urgent: "Medical emergency in Egypt?",
    callNow: "Call an ambulance now. Do not wait for the map or AI.",
    callAmbulance: "Call ambulance",
    nearHospitals: "Nearby hospitals & emergency departments",
    locationAsk: "Your location is requested only when you press the button.",
    useLocation: "Use my location",
    mapEmpty: "Results will appear here after location is shared.",
    mapCaution:
      "Map data may be incomplete or outdated. Confirm emergency department availability by phone. Do not rely on the map instead of an ambulance.",
    preferences: "PREFERENCES",
    displayName: "Preferred name (optional)",
    age: "Age (optional)",
    gender: "Gender (optional)",
    preferNot: "Prefer not to say",
    male: "Male",
    female: "Female",
    other: "Another description",
    language: "Language",
    conditions: "Health conditions (optional)",
    saveProfile: "Save profile",
    deleteData: "Delete all browser data",
    localNote:
      "This demo stores data locally in your browser. It is not encrypted or suitable for real patient records. Do not enter sensitive health information.",
    footer: "General information, not a substitute for medical care.",
  },
};
function load(k, fallback) {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? fallback;
  } catch {
    return fallback;
  }
}

function store(k, value) {
  localStorage.setItem(k, JSON.stringify(value));
}

function tr(key) {
  return dict[lang][key] || key;
}

function escapeHtml(value) {
  return String(value ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[c],
  );
}

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (dict[lang][key]) element.textContent = dict[lang][key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    if (dict[lang][key]) element.placeholder = dict[lang][key];
  });

  const langButton = $("langSwitch");
  if (langButton) {
    langButton.textContent = lang === "ar" ? "English" : "العربية";
  }

  render();
}

function go(page) {
  document.querySelectorAll(".page").forEach((p) => {
    p.classList.toggle("show", p.id === "page-" + page);
  });

  document.querySelectorAll(".nav").forEach((button) => {
    button.classList.toggle("active", button.dataset.page === page);
  });

  const heading = $("pageHeading");
  const headingKey = {
    home: "home",
    meds: "myMeds",
    prescription: "prescription",
    assistant: "assistant",
    emergency: "emergency",
    profile: "profile",
  }[page];

  if (heading && headingKey) heading.textContent = tr(headingKey);

  if (page === "emergency" && map) {
    setTimeout(() => map.invalidateSize(), 120);
  }
}

document.querySelectorAll("[data-page]").forEach((button) => {
  button.addEventListener("click", () => go(button.dataset.page));
});

document.querySelectorAll("[data-jump]").forEach((button) => {
  button.addEventListener("click", () => go(button.dataset.jump));
});

const avatar = $("profileAvatar");
if (avatar) avatar.onclick = () => go("profile");

const languageButton = $("langSwitch");
if (languageButton) {
  languageButton.onclick = () => {
    lang = lang === "ar" ? "en" : "ar";
    profile.language = lang;
    store(STORE.profile, profile);
    applyLang();
  };
}

function render() {
  const medCount = $("medCount");
  const remCount = $("remCount");
  const pharmacyStat = $("pharmacyStat");
  const today = $("today");
  const homeMeds = $("homeMeds");
  const medList = $("medList");

  if (medCount) medCount.textContent = meds.length;

  if (remCount) {
    remCount.textContent = meds.filter((m) => m.reminder).length;
  }

  if (pharmacyStat) {
    pharmacyStat.textContent = profile.pharmacy || "—";
  }

  if (today) {
    today.textContent = new Intl.DateTimeFormat(
      lang === "ar" ? "ar-EG" : "en-GB",
      { weekday: "short", day: "numeric", month: "short" },
    ).format(new Date());
  }

  if (homeMeds) {
    homeMeds.innerHTML = meds.length
      ? meds
          .slice(0, 5)
          .map(
            (m) => `
          <div class="simple-med">
            <b>${escapeHtml(m.name)}</b>
            <small>${escapeHtml(m.time)}</small>
          </div>
        `,
          )
          .join("")
      : `<div class="empty">${tr("noMeds")}</div>`;
  }

  if (medList) {
    medList.innerHTML = meds.length
      ? meds
          .map(
            (m, i) => `
          <article class="med-card">
            <div>
              <h3>${escapeHtml(m.name)}</h3>
              <p>${escapeHtml(m.dose || "—")}${m.notes ? " · " + escapeHtml(m.notes) : ""}</p>
              <button class="delete" data-del="${i}">
                ${lang === "ar" ? "حذف" : "Delete"}
              </button>
            </div>
            <span class="time">◷ ${escapeHtml(m.time)}</span>
          </article>
        `,
          )
          .join("")
      : `<div class="empty">${tr("noMeds")}</div>`;

    medList.querySelectorAll("[data-del]").forEach((button) => {
      button.onclick = () => {
        meds.splice(Number(button.dataset.del), 1);
        store(STORE.meds, meds);
        render();
      };
    });
  }
}
const showMedForm = $("showMedForm");
if (showMedForm) {
  showMedForm.onclick = () => {
    $("medFormWrap").hidden = false;
    $("medName").focus();
  };
}

const cancelMed = $("cancelMed");
if (cancelMed) {
  cancelMed.onclick = () => ($("medFormWrap").hidden = true);
}

const medForm = $("medForm");
if (medForm) {
  medForm.onsubmit = async (e) => {
    e.preventDefault();

    let reminder = $("dailyReminder").checked;

    if (
      reminder &&
      (!("Notification" in window) || Notification.permission !== "granted")
    ) {
      reminder = await requestNotifications();
    }

    meds.push({
      name: $("medName").value.trim(),
      dose: $("medDose").value.trim(),
      time: $("medTime").value,
      notes: $("medNotes").value.trim(),
      reminder,
      id: crypto.randomUUID(),
    });

    store(STORE.meds, meds);
    e.target.reset();
    $("medFormWrap").hidden = true;
    render();
  };
}

function fillProfile() {
  $("pName").value = profile.name || "";
  $("pAge").value = profile.age || "";
  $("pGender").value = profile.gender || "";
  $("pLanguage").value = lang;
  $("pPharmacy").value = profile.pharmacy || "";
  $("pConditions").value = profile.conditions || "";
}

const profileForm = $("profileForm");
if (profileForm) {
  profileForm.onsubmit = (e) => {
    e.preventDefault();

    profile = {
      name: $("pName").value.trim(),
      age: $("pAge").value,
      gender: $("pGender").value,
      language: $("pLanguage").value,
      pharmacy: $("pPharmacy").value.trim(),
      conditions: $("pConditions").value.trim(),
    };

    lang = profile.language;
    store(STORE.profile, profile);
    applyLang();

    alert(
      lang === "ar"
        ? "تم حفظ الملف على هذا الجهاز."
        : "Profile saved on this device.",
    );
  };
}

const deleteData = $("deleteData");
if (deleteData) {
  deleteData.onclick = () => {
    if (
      confirm(
        lang === "ar"
          ? "حذف بيانات الملف والأدوية المحفوظة في هذا المتصفح؟"
          : "Delete profile and medicine data stored in this browser?",
      )
    ) {
      Object.values(STORE).forEach((k) => localStorage.removeItem(k));

      meds = [];
      profile = {};
      lang = "ar";

      fillProfile();
      applyLang();
    }
  };
}

async function requestNotifications() {
  if (!("Notification" in window)) {
    alert(
      lang === "ar"
        ? "المتصفح لا يدعم الإشعارات."
        : "Notifications are not supported.",
    );
    return false;
  }

  if (Notification.permission === "granted") return true;

  const result = await Notification.requestPermission();

  if (result !== "granted") {
    alert(
      lang === "ar"
        ? "لم يتم السماح بالإشعارات؛ سيُحفظ الدواء دون تذكير."
        : "Notifications were not allowed; the medicine will be saved without reminders.",
    );
  }

  return result === "granted";
}

let lastMinute = "";

function reminderTick() {
  const now = new Date();
  const minute =
    now.getHours() + ":" + String(now.getMinutes()).padStart(2, "0");

  if (minute === lastMinute) return;
  lastMinute = minute;

  if (!("Notification" in window) || Notification.permission !== "granted")
    return;

  const fired = load(STORE.fired, {});
  const today = now.toISOString().slice(0, 10);

  meds
    .filter((m) => m.reminder && m.time === minute)
    .forEach((m) => {
      const key = today + "_" + m.id;
      if (fired[key]) return;

      new Notification(
        lang === "ar" ? "موعد الدواء — Dawaya" : "Medicine reminder — Dawaya",
        {
          body:
            lang === "ar"
              ? "موعد " + m.name + ". اتبع تعليمات الوصفة."
              : `Time for ${m.name}. Follow your prescription instructions.`,
        },
      );

      fired[key] = true;
      store(STORE.fired, fired);
    });
}

setInterval(reminderTick, 15000);
// Prescription image OCR
const rxFile = $("rxFile");

if (rxFile) {
  rxFile.onchange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      return alert("Please choose an image.");
    }

    if (file.size > 10 * 1024 * 1024) {
      return alert("Image is larger than 10 MB.");
    }

    $("rxPreview").src = URL.createObjectURL(file);
    $("rxPreview").hidden = false;
    $("ocrProgress").hidden = false;
    $("ocrBar").style.width = "0%";

    try {
      if (!window.Tesseract) throw new Error("OCR library unavailable");

      const worker = await Tesseract.createWorker(
        lang === "ar" ? "ara+eng" : "eng",
        1,
        {
          logger: (m) => {
            if (m.status === "recognizing text") {
              $("ocrBar").style.width = Math.round(m.progress * 100) + "%";
            }
          },
        },
      );

      const result = await worker.recognize(file);
      await worker.terminate();

      $("rxText").value = result.data.text || "";
      $("ocrStatus").textContent = "OCR complete. Review the text manually.";
    } catch (error) {
      $("ocrStatus").textContent =
        "OCR failed. You can type the text manually.";
    }
  };
}

const copyRx = $("copyRx");

if (copyRx) {
  copyRx.onclick = async () => {
    try {
      await navigator.clipboard.writeText($("rxText").value);
      alert("Text copied.");
    } catch {
      alert("Could not copy.");
    }
  };
}

const sendRx = $("sendRxToAI");

if (sendRx) {
  sendRx.onclick = () => {
    const text = $("rxText").value.trim();
    if (!text) return alert("No text to send.");

    go("assistant");

    $("chatText").value =
      "Explain this text generally. Do not guess any medicine or dose. " + text;
  };
}

// AI chat
function addBubble(role, text) {
  const bubble = document.createElement("div");
  bubble.className = "bubble " + role;
  bubble.textContent = text;

  $("chatMessages").appendChild(bubble);
  $("chatMessages").scrollTop = $("chatMessages").scrollHeight;

  return bubble;
}

async function sendChat(text) {
  addBubble("user", text);
  history.push({ role: "user", content: text });

  const pending = addBubble(
    "bot",
    lang === "ar" ? "Dawaya يفكر..." : "Dawaya is thinking...",
  );

  try {
    const response = await fetch("/api/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text,
        language: lang,
        history: history.slice(-6, -1),
      }),
    });

    const data = await response.json();

    if (!response.ok) throw new Error(data.error || "AI error");

    pending.textContent = data.answer;
    history.push({ role: "assistant", content: data.answer });

    if ($("speakReplies")?.checked && "speechSynthesis" in window) {
      speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(data.answer);
      utterance.lang = lang === "ar" ? "ar-EG" : "en-US";

      speechSynthesis.speak(utterance);
    }
  } catch (error) {
    pending.textContent = error.message;
  }
}

const chatForm = $("chatForm");

if (chatForm) {
  chatForm.onsubmit = (e) => {
    e.preventDefault();

    const text = $("chatText").value.trim();
    if (!text) return;

    $("chatText").value = "";
    sendChat(text);
  };
}

const voiceInput = $("voiceInput");

if (voiceInput) {
  voiceInput.onclick = () => {
    const Recognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!Recognition) {
      return alert("Voice input is not supported in this browser.");
    }

    const recognition = new Recognition();
    recognition.lang = lang === "ar" ? "ar-EG" : "en-US";

    recognition.onresult = (e) => {
      $("chatText").value = e.results[0][0].transcript;
    };

    recognition.start();
  };
}

// AI connection status
fetch("/api/status")
  .then((response) => response.json())
  .then((data) => {
    $("aiStatus").textContent = data.aiReady
      ? "● AI connected"
      : "● AI offline";
  })
  .catch(() => {
    $("aiStatus").textContent = "AI offline";
  });

// Emergency map
function initMap() {
  if (!window.L || !$("map")) return;

  map = L.map("map").setView([31.0409, 31.3785], 12);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap",
  }).addTo(map);
}

function km(a, b, c, d) {
  const r = (n) => (n * Math.PI) / 180;
  const dl = r(c - a);
  const dn = r(d - b);

  const x =
    Math.sin(dl / 2) ** 2 +
    Math.cos(r(a)) * Math.cos(r(c)) * Math.sin(dn / 2) ** 2;

  return 6371 * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
}

async function loadHospitals(lat, lon) {
  const query = `[out:json][timeout:25];(node["amenity"="hospital"](around:12000,${lat},${lon});way["amenity"="hospital"](around:12000,${lat},${lon}););out center tags;`;

  const response = await fetch("https://overpass-api.de/api/interpreter", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
    },
    body: "data=" + encodeURIComponent(query),
  });

  if (!response.ok) throw new Error("Map data unavailable");

  const data = await response.json();

  facilityMarkers.forEach((marker) => map.removeLayer(marker));
  facilityMarkers = [];

  const results = (data.elements || [])
    .map((element) => ({
      element,
      lat: element.lat ?? element.center?.lat,
      lon: element.lon ?? element.center?.lon,
    }))
    .filter((item) => typeof item.lat === "number")
    .map((item) => ({
      ...item,
      distance: km(lat, lon, item.lat, item.lon),
    }))
    .sort((a, b) => a.distance - b.distance)
    .slice(0, 25);

  const list = $("hospitalList");
  list.innerHTML = "";

  if (!results.length) {
    list.textContent = "No hospitals found in map data.";
    return;
  }

  results.forEach((item) => {
    const tags = item.element.tags || {};
    const name = tags.name || "Hospital";

    const marker = L.marker([item.lat, item.lon])
      .addTo(map)
      .bindPopup(escapeHtml(name));

    facilityMarkers.push(marker);

    const article = document.createElement("article");
    article.className = "hospital";

    const heading = document.createElement("b");
    heading.textContent = name;

    const distance = document.createElement("p");
    distance.textContent = item.distance.toFixed(1) + " km";

    const link = document.createElement("a");
    link.href = `https://www.google.com/maps/dir/?api=1&destination=${item.lat},${item.lon}`;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "Directions";

    article.append(heading, distance, link);
    list.appendChild(article);
  });
}

const locate = $("locate");

if (locate) {
  locate.onclick = () => {
    if (!navigator.geolocation) {
      $("locationStatus").textContent = "Location is not supported.";
      return;
    }

    locate.disabled = true;
    $("locationStatus").textContent = "Waiting for location permission...";

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        map.setView([lat, lon], 14);

        if (userMarker) map.removeLayer(userMarker);

        userMarker = L.marker([lat, lon]).addTo(map).bindPopup("Your location");

        try {
          await loadHospitals(lat, lon);
          $("locationStatus").textContent = "Search complete.";
        } catch {
          $("locationStatus").textContent = "Could not load map data.";
        }

        locate.disabled = false;
      },
      () => {
        $("locationStatus").textContent = "Could not get your location.";
        locate.disabled = false;
      },
      { enableHighAccuracy: true, timeout: 15000 },
    );
  };
}

// Onboarding
function finishOnboarding(skip = false) {
  if (!skip) {
    profile = {
      ...profile,
      language: $("oLanguage").value,
      age: $("oAge").value,
      gender: $("oGender").value,
      pharmacy: $("oPharmacy").value.trim(),
      conditions: $("oConditions").value.trim(),
      onboarded: true,
    };

    if ($("oMedName").value.trim() && $("oMedTime").value) {
      meds.push({
        id: crypto.randomUUID(),
        name: $("oMedName").value.trim(),
        dose: "",
        time: $("oMedTime").value,
        notes: "",
        reminder: false,
      });
    }
  } else {
    profile = { ...profile, onboarded: true };
  }

  lang = profile.language || lang;

  store(STORE.profile, profile);
  store(STORE.meds, meds);

  $("onboarding").hidden = true;

  fillProfile();
  applyLang();
}

const onboardForm = $("onboardForm");

if (onboardForm) {
  onboardForm.onsubmit = (e) => {
    e.preventDefault();
    finishOnboarding(false);
  };
}

const skipSetup = $("skipSetup");

if (skipSetup) {
  skipSetup.onclick = () => finishOnboarding(true);
}

function showOnboarding() {
  if (!profile.onboarded) {
    $("oLanguage").value = lang;
    $("onboarding").hidden = false;
  }
}

// Start Dawaya
initMap();
fillProfile();
applyLang();
showOnboarding();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  });
}
