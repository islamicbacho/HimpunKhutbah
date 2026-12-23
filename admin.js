let createClient = null;
try {
  ({ createClient } = await import("https://esm.sh/@supabase/supabase-js@2.121.0"));
} catch {
  // Show a friendly setup error if the auth client CDN is unavailable.
}

const translations = {
  th: {
    brand: "คุตบะห์",
    "brand.tagline": "คลังคุตบะห์วันศุกร์",
    language: "เลือกภาษา",
    back: "กลับหน้าคลัง",
    eyebrow: "พื้นที่สำหรับผู้ตรวจสอบ",
    title: "ตรวจสอบคุตบะห์",
    description: "เข้าสู่ระบบด้วยบัญชีที่ผู้ดูแลเพิ่มสิทธิ์ไว้ เพื่อพิจารณาคุตบะห์ก่อนเผยแพร่",
    "setup.title": "ยังไม่ได้ตั้งค่าระบบ",
    "setup.description": "ไม่พบการตั้งค่า Supabase กรุณาตรวจสอบการเชื่อมต่อก่อนใช้งาน",
    "setup.migration": "ยังไม่ได้ติดตั้งสิทธิ์ผู้ตรวจสอบ กรุณาให้เจ้าของระบบรันไฟล์ supabase/migrations/20261223_add_moderator_review.sql",
    "setup.clientError": "โหลดไลบรารีสำหรับเข้าสู่ระบบไม่สำเร็จ กรุณารีโหลดหน้าเว็บแล้วลองอีกครั้ง",
    "login.title": "เข้าสู่ระบบผู้ตรวจสอบ",
    "login.description": "บัญชีผู้ตรวจสอบต้องได้รับสิทธิ์จากเจ้าของโปรเจกต์ก่อน",
    "login.email": "อีเมล",
    "login.password": "รหัสผ่าน",
    "login.submit": "เข้าสู่ระบบ",
    "login.loading": "กำลังเข้าสู่ระบบ…",
    "login.error": "เข้าสู่ระบบไม่สำเร็จ ตรวจสอบอีเมลและรหัสผ่านแล้วลองอีกครั้ง",
    "access.title": "บัญชีนี้ยังไม่มีสิทธิ์ผู้ตรวจสอบ",
    "access.description": "ติดต่อเจ้าของระบบให้เพิ่มบัญชีนี้เป็นผู้ตรวจสอบ แล้วเข้าสู่ระบบอีกครั้ง",
    "access.checkError": "ตรวจสอบสิทธิ์ไม่สำเร็จ กรุณาตรวจว่าติดตั้ง migration สำหรับผู้ตรวจสอบแล้ว",
    "logout": "ออกจากระบบ",
    "queue.label": "แสดงรายการ",
    "queue.refresh": "รีเฟรช",
    "queue.loading": "กำลังโหลดรายการ…",
    "queue.error": "โหลดรายการไม่สำเร็จ กรุณาลองอีกครั้ง",
    "queue.retry": "ลองอีกครั้ง",
    "queue.count": "{count} รายการ",
    "queue.emptyTitle": "ไม่มีรายการในหมวดนี้",
    "queue.emptyDescription": "เมื่อมีคุตบะห์ส่งเข้ามา รายการจะแสดงที่นี่",
    "queue.readContent": "ดูเนื้อหาคุตบะห์",
    "queue.first": "คุตบะห์ที่หนึ่ง",
    "queue.second": "คุตบะห์ที่สอง",
    "queue.references": "แหล่งอ้างอิง",
    "queue.noAuthor": "ไม่ระบุผู้เรียบเรียง",
    "status.pending": "รอตรวจสอบ",
    "status.published": "เผยแพร่แล้ว",
    "status.rejected": "ไม่อนุมัติ",
    "action.publish": "อนุมัติและเผยแพร่",
    "action.reject": "ไม่อนุมัติ",
    "action.updating": "กำลังบันทึก…",
    "action.updateError": "บันทึกสถานะไม่สำเร็จ กรุณารีเฟรชแล้วลองใหม่",
    "action.stale": "รายการนี้ถูกตรวจไปแล้ว กำลังโหลดรายการใหม่",
    "action.published": "เผยแพร่คุตบะห์แล้ว",
    "action.rejected": "เปลี่ยนสถานะเป็นไม่อนุมัติแล้ว",
    "securityNote": "สิทธิ์ตรวจสอบถูกควบคุมโดย Supabase RLS ไม่ใช่เพียงการซ่อนปุ่มบนหน้านี้",
    "footer.note": "อ่าน · เรียนรู้ · แบ่งปัน",
  },
  ms: {
    brand: "Khutbah",
    "brand.tagline": "Koleksi khutbah Jumaat",
    language: "Pilih bahasa",
    back: "Kembali ke koleksi",
    eyebrow: "Ruang penyemak",
    title: "Semak khutbah",
    description: "Log masuk menggunakan akaun yang diberi kebenaran untuk menyemak khutbah sebelum diterbitkan.",
    "setup.title": "Sistem belum dikonfigurasi",
    "setup.description": "Tetapan Supabase tidak ditemui. Semak sambungan sebelum menggunakan halaman ini.",
    "setup.migration": "Kebenaran penyemak belum dipasang. Minta pemilik sistem menjalankan supabase/migrations/20261223_add_moderator_review.sql.",
    "setup.clientError": "Pustaka log masuk gagal dimuatkan. Muat semula halaman dan cuba lagi.",
    "login.title": "Log masuk penyemak",
    "login.description": "Akaun penyemak mesti diberi kebenaran oleh pemilik projek terlebih dahulu.",
    "login.email": "E-mel",
    "login.password": "Kata laluan",
    "login.submit": "Log masuk",
    "login.loading": "Sedang log masuk…",
    "login.error": "Log masuk gagal. Semak e-mel dan kata laluan, kemudian cuba lagi.",
    "access.title": "Akaun ini belum mempunyai kebenaran penyemak",
    "access.description": "Minta pemilik sistem menambah akaun ini sebagai penyemak, kemudian log masuk semula.",
    "access.checkError": "Kebenaran tidak dapat disahkan. Pastikan migrasi penyemak telah dipasang.",
    "logout": "Log keluar",
    "queue.label": "Papar senarai",
    "queue.refresh": "Muat semula",
    "queue.loading": "Sedang memuatkan senarai…",
    "queue.error": "Senarai gagal dimuatkan. Cuba lagi.",
    "queue.retry": "Cuba lagi",
    "queue.count": "{count} item",
    "queue.emptyTitle": "Tiada item dalam kategori ini",
    "queue.emptyDescription": "Khutbah yang dihantar akan dipaparkan di sini.",
    "queue.readContent": "Lihat kandungan khutbah",
    "queue.first": "Khutbah pertama",
    "queue.second": "Khutbah kedua",
    "queue.references": "Rujukan",
    "queue.noAuthor": "Penulis tidak dinyatakan",
    "status.pending": "Menunggu semakan",
    "status.published": "Diterbitkan",
    "status.rejected": "Ditolak",
    "action.publish": "Luluskan dan terbitkan",
    "action.reject": "Tolak",
    "action.updating": "Sedang menyimpan…",
    "action.updateError": "Status gagal disimpan. Muat semula dan cuba lagi.",
    "action.stale": "Item ini telah disemak. Senarai sedang dimuat semula.",
    "action.published": "Khutbah telah diterbitkan",
    "action.rejected": "Status ditukar kepada ditolak",
    "securityNote": "Kebenaran semakan dikuatkuasakan oleh Supabase RLS, bukan sekadar menyembunyikan butang.",
    "footer.note": "Baca · Pelajari · Kongsi",
  },
};

const categoryLabels = {
  "อีมานและอิบาดะฮ์": { th: "อีมานและอิบาดะฮ์", ms: "Iman dan ibadah" },
  "ครอบครัวและสังคม": { th: "ครอบครัวและสังคม", ms: "Keluarga dan masyarakat" },
  "จริยธรรมและหัวใจ": { th: "จริยธรรมและหัวใจ", ms: "Akhlak dan hati" },
  "อัลกุรอานและซุนนะฮ์": { th: "อัลกุรอานและซุนนะฮ์", ms: "Al-Quran dan Sunnah" },
  "เดือนสำคัญ": { th: "เดือนสำคัญ", ms: "Bulan-bulan istimewa" },
  "เยาวชนและการศึกษา": { th: "เยาวชนและการศึกษา", ms: "Belia dan pendidikan" },
};

const config = window.KHUTBAH_CONFIG || {};
const projectUrl = String(config.supabaseUrl || "").trim().replace(/\/+$/, "");
const publishableKey = String(config.supabaseAnonKey || "").trim();
const languageSelect = document.querySelector("#language-select");
const loginPanel = document.querySelector("#login-panel");
const setupPanel = document.querySelector("#setup-panel");
const accessDeniedPanel = document.querySelector("#access-denied");
const moderatorPanel = document.querySelector("#moderator-panel");
const adminMessage = document.querySelector("#admin-message");
const queue = document.querySelector("#admin-queue");
const queueStatus = document.querySelector("#queue-status");
const adminEmpty = document.querySelector("#admin-empty");
let language = "th";
try {
  language = localStorage.getItem("khutbah-language") === "ms" ? "ms" : "th";
} catch {
  // The reviewer page remains usable when browser storage is disabled.
}
let supabase = null;
let currentFilter = "pending";
let loadingQueue = false;

const text = (key) => translations[language][key] || translations.th[key] || key;

function applyLanguage() {
  document.documentElement.lang = language;
  document.documentElement.dir = "ltr";
  document.title = `${text("title")} — ${text("brand")}`;
  languageSelect.value = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = text(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", text(element.dataset.i18nAria));
  });
}

function showPanel(panel) {
  loginPanel.hidden = panel !== "login";
  setupPanel.hidden = panel !== "setup";
  accessDeniedPanel.hidden = panel !== "denied";
  moderatorPanel.hidden = panel !== "moderator";
}

function showMessage(message, kind = "info") {
  adminMessage.textContent = message;
  adminMessage.dataset.kind = kind;
  adminMessage.hidden = !message;
}

function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const locale = language === "ms" ? "ms-MY" : "th-TH";
  return new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short" }).format(date);
}

function makeText(tag, className, value) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.textContent = value || "";
  return element;
}

function addContentDetails(card, row) {
  const details = document.createElement("details");
  details.className = "admin-content-details";
  details.append(makeText("summary", "", text("queue.readContent")));

  const content = document.createElement("div");
  content.className = "admin-sermon-content";
  [
    [text("queue.first"), row.first_content],
    [text("queue.second"), row.second_content],
    [text("queue.references"), row.source_references],
  ].forEach(([heading, value]) => {
    if (!value) return;
    content.append(makeText("h4", "", heading));
    const body = makeText("pre", "admin-sermon-text", value);
    if (/[\u0600-\u06FF]/.test(value)) {
      body.dir = "auto";
      body.classList.add("contains-arabic");
    }
    content.append(body);
  });
  details.append(content);
  card.append(details);
}

function renderRows(rows) {
  queue.replaceChildren();
  rows.forEach((row) => {
    const card = document.createElement("article");
    card.className = "admin-sermon-card";

    const header = document.createElement("div");
    header.className = "admin-sermon-header";
    const titleBlock = document.createElement("div");
    titleBlock.append(makeText("h2", "admin-sermon-title", row.title));
    titleBlock.append(makeText("p", "admin-sermon-meta", `${row.author || text("queue.noAuthor")} · ${formatDate(row.created_at)}`));
    header.append(titleBlock);
    header.append(makeText("span", `admin-status-tag status-${row.status}`, text(`status.${row.status}`)));
    card.append(header);

    const category = categoryLabels[row.category]?.[language] || row.category;
    card.append(makeText("p", "admin-sermon-category", category));
    if (row.summary) card.append(makeText("p", "admin-sermon-summary", row.summary));
    addContentDetails(card, row);

    if (row.status === "pending") {
      const actions = document.createElement("div");
      actions.className = "admin-review-actions";
      const publishButton = makeText("button", "button button-dark", text("action.publish"));
      publishButton.type = "button";
      publishButton.addEventListener("click", () => updateStatus(row.id, "published", publishButton));
      const rejectButton = makeText("button", "button button-outline danger-button", text("action.reject"));
      rejectButton.type = "button";
      rejectButton.addEventListener("click", () => updateStatus(row.id, "rejected", rejectButton));
      actions.append(publishButton, rejectButton);
      card.append(actions);
    }
    queue.append(card);
  });
}

async function loadQueue() {
  if (!supabase || loadingQueue) return;
  loadingQueue = true;
  queue.replaceChildren();
  adminEmpty.hidden = true;
  queueStatus.textContent = text("queue.loading");
  try {
    const { data, error } = await supabase
      .from("khutbahs")
      .select("id,title,category,author,summary,first_content,second_content,source_references,status,created_at")
      .eq("status", currentFilter)
      .order("created_at", { ascending: false })
      .limit(100);
    if (error) throw error;
    renderRows(data || []);
    queueStatus.textContent = text("queue.count").replace("{count}", new Intl.NumberFormat(language === "ms" ? "ms-MY" : "th-TH").format(data?.length || 0));
    adminEmpty.hidden = Boolean(data?.length);
  } catch {
    queueStatus.textContent = text("queue.error");
    showMessage(text("queue.error"), "error");
  } finally {
    loadingQueue = false;
  }
}

async function updateStatus(id, nextStatus, button) {
  if (!supabase || nextStatus === "pending") return;
  button.disabled = true;
  button.setAttribute("aria-busy", "true");
  button.dataset.previousText = button.textContent;
  button.textContent = text("action.updating");
  showMessage("");
  try {
    const { data, error } = await supabase
      .from("khutbahs")
      .update({ status: nextStatus })
      .eq("id", id)
      .eq("status", "pending")
      .select("id")
      .maybeSingle();
    if (error) throw error;
    if (!data) {
      showMessage(text("action.stale"), "info");
    } else {
      showMessage(text(nextStatus === "published" ? "action.published" : "action.rejected"), "success");
    }
    await loadQueue();
  } catch {
    showMessage(text("action.updateError"), "error");
  } finally {
    button.disabled = false;
    button.removeAttribute("aria-busy");
    button.textContent = button.dataset.previousText || "";
    delete button.dataset.previousText;
  }
}

async function checkModerator(session) {
  if (!session) {
    showPanel("login");
    showMessage("");
    return;
  }
  showMessage("");
  try {
    const { data, error } = await supabase
      .from("khutbah_moderators")
      .select("user_id")
      .eq("user_id", session.user.id)
      .maybeSingle();
    if (error) {
      showPanel("denied");
      showMessage(text("access.checkError"), "error");
      return;
    }
    if (!data) {
      showPanel("denied");
      return;
    }
    showPanel("moderator");
    await loadQueue();
  } catch {
    showPanel("denied");
    showMessage(text("access.checkError"), "error");
  }
}

async function signOut() {
  if (!supabase) return;
  const { error } = await supabase.auth.signOut();
  if (error) {
    showMessage(text("access.checkError"), "error");
    return;
  }
  showPanel("login");
  showMessage("");
  queue.replaceChildren();
  queueStatus.textContent = "";
}

document.querySelector("#login-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!supabase) return;
  const form = event.currentTarget;
  const button = document.querySelector("#login-button");
  const label = button.querySelector("span");
  const email = String(new FormData(form).get("email") || "").trim();
  const password = String(new FormData(form).get("password") || "");
  button.disabled = true;
  label.textContent = text("login.loading");
  showMessage("");
  try {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error || !data.session) {
      showMessage(text("login.error"), "error");
      return;
    }
    form.reset();
    await checkModerator(data.session);
  } catch {
    showMessage(text("login.error"), "error");
  } finally {
    button.disabled = false;
    label.textContent = text("login.submit");
  }
});

document.querySelector("#denied-signout").addEventListener("click", signOut);
document.querySelector("#signout-button").addEventListener("click", signOut);
document.querySelector("#refresh-queue").addEventListener("click", loadQueue);
document.querySelector("#queue-filter").addEventListener("change", (event) => {
  currentFilter = event.currentTarget.value;
  showMessage("");
  loadQueue();
});
languageSelect.addEventListener("change", (event) => {
  language = event.currentTarget.value === "ms" ? "ms" : "th";
  try {
    localStorage.setItem("khutbah-language", language);
  } catch {
    // Language selection still works without browser storage.
  }
  applyLanguage();
  if (!moderatorPanel.hidden) loadQueue();
});

applyLanguage();

if (!projectUrl || !publishableKey) {
  showPanel("setup");
  showMessage(text("setup.description"), "error");
} else if (!createClient) {
  showPanel("setup");
  showMessage(text("setup.clientError"), "error");
} else {
  supabase = createClient(projectUrl, publishableKey, {
    auth: { autoRefreshToken: true, persistSession: true, detectSessionInUrl: true },
  });
  supabase.auth.getSession().then(({ data, error }) => {
    if (error) {
      showPanel("login");
      showMessage(text("login.error"), "error");
      return;
    }
    return checkModerator(data.session);
  }).catch(() => {
    showPanel("login");
    showMessage(text("login.error"), "error");
  });
}
