/**
 * FrostHoot Studio — Portfolio Core Script
 * Fully Vanilla JS, Zero Dependencies, Ultra-Fast Execution
 */

// ==========================================================================
// 1. CONFIGURATION (Edit your profile & social links here anytime!)
// ==========================================================================
const STUDIO_CONFIG = {
  name: "Babah",
  brand: "FrostHoot Studio",
  email: "frosthoot.studio@gmail.com",
  links: {
    github: "https://github.com/frosthootstudio",
    prayerAppGithub: "https://github.com/frosthootstudio/prayer_app",
    opencodeRepo: "https://github.com/frosthootstudio/opencode-termux",
    playStore: "https://play.google.com/store/apps/details?id=studio.frosthoot.prayer_app",
    linkedin: "https://linkedin.com/in/", // Paste profile LinkedIn di sini
    instagram: "https://instagram.com/",
    tiktok: "https://tiktok.com/@"
  }
};

// ==========================================================================
// 2. CASE STUDY DATA (Deep-Dive Modal Details)
// ==========================================================================
const CASE_STUDIES = {
  prayer_app: {
    badge: "Consumer Utility • Live di Google Play",
    badgeClass: "badge-pulse",
    title: "Waktu Shalat — 100% Offline-First & Bebas Iklan",
    subtitle: "Aplikasi Ibadah Muslim Harian Tanpa Distraksi & Tanpa Ketergantungan Internet",
    problem: "Sebagian besar aplikasi jadwal shalat di pasaran dipenuhi iklan banner/interstitial yang mengganggu kekhusyukan dan menuntut sambungan GPS online terus menerus yang boros baterai dan sering lambat dibuka.",
    solution: "Merancang arsitektur murni Offline-First menggunakan library pure-Dart `adhan` dengan pangkalan data koordinat seluruh kota di Indonesia tanpa butuh GPS. Seluruh dependensi iklan dihapus total (100% gratis & bersih selamanya).",
    highlights: [
      "Kalkulasi shalat presisi & arah kiblat offline (Adhan + Flutter Compass).",
      "Al-Qur'an 30 Juz & Tafsir Ringkas Kemenag RI dengan sistem cache Hive lokal (365 hari TTL).",
      "Murottal Audio Cache: Pengunduhan surah per qari ke memori lokal untuk pemutaran tanpa kuota.",
      "Backup & Restore Mandiri: Ekspor dan impor data checklist ibadah, bookmark ayat, dan streak ke format JSON.",
      "Tasbih digital terintegrasi haptic feedback halus dan pengingat puasa sunnah dinamis."
    ],
    techStack: ["Flutter", "Dart", "Hive NoSQL", "adhan", "just_audio", "Android Native"],
    actionUrl: STUDIO_CONFIG.links.playStore,
    actionLabel: "Buka di Google Play"
  },
  shift_calendar: {
    badge: "Workplace Utility • Internal Production v1.1.9",
    badgeClass: "badge-blue",
    title: "Shift Calendar — Kalender Rotasi 4 Tim 12-Hari",
    subtitle: "Sistem Penjadwalan & Pengingat Rotasi Kerja Operasional Pabrik",
    problem: "Pekerja industri dengan sistem kerja rotasi 4 regu (Alpha, Bravo, Charlie, Delta) siklus 12 hari sering kesulitan mencocokkan jadwal shift kerja dengan agenda keluarga atau hari libur nasional. Selain itu, sistem operasi Android agresif (seperti MIUI/HyperOS) sering mematikan notifikasi alarm shift di background.",
    solution: "Merancang aplikasi kalender khusus rotasi shift dengan algoritma kalkulasi siklus otomatis lintas tahun, integrasi Google Calendar API untuk hari libur nasional, dan Native Android Homescreen Widget.",
    highlights: [
      "Algoritma Siklus Otomatis via ShiftScheduleService: Menghitung posisi shift setiap tim secara instan hingga bertahun-tahun ke depan.",
      "Native Android Homescreen Widget: Pekerja dapat langsung melihat jadwal shift hari ini dan besok langsung dari beranda HP tanpa membuka aplikasi.",
      "OEM Battery Keepalive Foreground Service: Notifikasi pengingat shift dan catatan harian tetap berbunyi tepat waktu meski pada ROM agresif pembersih RAM.",
      "Sinkronisasi Hari Libur Nasional secara real-time via integrasi Google Cloud Calendar API."
    ],
    techStack: ["Flutter", "Dart", "Android AppWidgetProvider", "Google Calendar API", "Awesome Notifications"],
    actionUrl: "#",
    actionLabel: "Alat Operasional Internal"
  },
  opencode_termux: {
    badge: "Developer Tool • Open Source",
    badgeClass: "badge-cyan",
    title: "OpenCode Termux — AI Coding Agent Native di Android",
    subtitle: "OpenCode 2 di Termux aarch64 tanpa proot, tanpa Ubuntu, dan tanpa root",
    problem: "Binary resmi OpenCode linux-arm64 dibangun untuk glibc, sedangkan Termux memakai Bionic. Menjalankannya langsung gagal, sementara proot Ubuntu terlalu berat untuk HP dan memakan storage.",
    solution: "Installer memakai glibc-runner Termux, mem-patch interpreter ELF dengan patchelf, menulis launcher yang menghapus LD_PRELOAD, menstabilkan PTY helper, dan menyediakan skrip repatch, health check, backup, serta sandbox mode.",
    highlights: [
      "Native Termux aarch64: glibc loader + patchelf, tanpa proot dan tanpa root.",
      "Launcher PTY stabil dengan OPENCODE_PTY_BIN dan socket di $PREFIX/tmp/oc-pty.",
      "Installer, repatch, health check, backup terenkripsi, dan sandbox mode.",
      "Dokumentasi teknis lengkap plus bot Telegram daily/trading."
    ],
    techStack: ["Bash", "Termux", "glibc", "patchelf", "OpenCode"],
    actionUrl: STUDIO_CONFIG.links.opencodeRepo,
    actionLabel: "Buka Repo GitHub"
  }
};

// ==========================================================================
// 3. TYPING EFFECT IN HERO SECTION
// ==========================================================================
function initTypingAnimation() {
  const targetElement = document.getElementById("typingTagline");
  if (!targetElement) return;

  const phrases = [
    "Membangun dari masalah nyata ⚙️",
    "Offline-first, open source, dan praktis 🚀",
    "Android · Flutter · AI coding 🤖",
    "Turning real problems into apps 🌙"
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 80;

  function typeStep() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      targetElement.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 40;
    } else {
      targetElement.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 80;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      typingSpeed = 2200; // Jeda saat selesai mengetik
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typingSpeed = 400; // Jeda sebelum mulai frasa baru
    }

    setTimeout(typeStep, typingSpeed);
  }

  typeStep();
}

// ==========================================================================
// 4. PORTFOLIO CATEGORY FILTERING
// ==========================================================================
function initProjectFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filterValue = btn.getAttribute("data-filter");

      projectCards.forEach(card => {
        const category = card.getAttribute("data-category");
        if (filterValue === "all" || category === filterValue) {
          card.style.display = "flex";
          setTimeout(() => {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
          }, 10);
        } else {
          card.style.opacity = "0";
          card.style.transform = "translateY(15px)";
          setTimeout(() => {
            card.style.display = "none";
          }, 200);
        }
      });
    });
  });
}

// ==========================================================================
// 5. INTERACTIVE CASE STUDY MODAL
// ==========================================================================
function initModalHandlers() {
  const modalOverlay = document.getElementById("caseStudyModal");
  const closeBtn = document.getElementById("modalCloseBtn");
  const modalBadge = document.getElementById("modalBadge");
  const modalTitle = document.getElementById("modalTitle");
  const modalSubtitle = document.getElementById("modalSubtitle");
  const modalProblem = document.getElementById("modalProblem");
  const modalSolution = document.getElementById("modalSolution");
  const modalHighlights = document.getElementById("modalHighlights");
  const modalTechStack = document.getElementById("modalTechStack");
  const modalActionBtn = document.getElementById("modalActionBtn");

  if (!modalOverlay) return;

  // Open Modal trigger
  document.querySelectorAll("[data-open-case-study]").forEach(trigger => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      const studyKey = trigger.getAttribute("data-open-case-study");
      const data = CASE_STUDIES[studyKey];

      if (!data) return;

      modalBadge.textContent = data.badge;
      modalBadge.className = `badge ${data.badgeClass || 'badge-cyan'}`;
      modalTitle.textContent = data.title;
      modalSubtitle.textContent = data.subtitle;
      modalProblem.textContent = data.problem;
      modalSolution.textContent = data.solution;

      // Populate highlights
      modalHighlights.innerHTML = "";
      data.highlights.forEach(h => {
        const li = document.createElement("li");
        li.textContent = h;
        modalHighlights.appendChild(li);
      });

      // Populate tech stack
      modalTechStack.innerHTML = "";
      data.techStack.forEach(t => {
        const span = document.createElement("span");
        span.className = "tech-chip";
        span.textContent = t;
        modalTechStack.appendChild(span);
      });

      // Modal action button
      if (data.actionUrl && data.actionUrl !== "#") {
        modalActionBtn.href = data.actionUrl;
        modalActionBtn.textContent = data.actionLabel;
        modalActionBtn.style.display = "inline-flex";
        modalActionBtn.target = "_blank";
      } else {
        modalActionBtn.style.display = "none";
      }

      modalOverlay.classList.add("active");
      document.body.style.overflow = "hidden";
    });
  });

  function closeModal() {
    modalOverlay.classList.remove("active");
    document.body.style.overflow = "";
  }

  closeBtn.addEventListener("click", closeModal);

  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalOverlay.classList.contains("active")) {
      closeModal();
    }
  });
}

// ==========================================================================
// 6. COPY EMAIL & TOAST NOTIFICATION
// ==========================================================================
function initCopyEmail() {
  const copyBtn = document.getElementById("copyEmailBtn");
  const emailTextElem = document.getElementById("emailAddressText");
  const toast = document.getElementById("toastMsg");

  if (!copyBtn) return;

  copyBtn.addEventListener("click", () => {
    const emailToCopy = emailTextElem ? emailTextElem.textContent.trim() : STUDIO_CONFIG.email;

    navigator.clipboard.writeText(emailToCopy).then(() => {
      showToast("Email berhasil disalin ke clipboard!");
    }).catch(() => {
      showToast("Email: " + emailToCopy);
    });
  });

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => {
      toast.classList.remove("show");
    }, 3200);
  }
}

// ==========================================================================
// 7. MOBILE NAVIGATION & ACTIVE LINK SPY
// ==========================================================================
function initNavigation() {
  const toggleBtn = document.getElementById("mobileToggle");
  const toggleIcon = document.getElementById("mobileToggleIcon");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");
  const firstNavLink = navMenu ? navMenu.querySelector(".nav-link") : null;

  if (toggleBtn && navMenu) {
    const setMenu = (open) => {
      navMenu.classList.toggle("mobile-open", open);
      toggleBtn.setAttribute("aria-expanded", open ? "true" : "false");
      toggleBtn.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi");
      if (toggleIcon) toggleIcon.textContent = open ? "✕" : "☰";
    };

    toggleBtn.addEventListener("click", () => {
      const willOpen = !navMenu.classList.contains("mobile-open");
      setMenu(willOpen);
      if (willOpen && firstNavLink) firstNavLink.focus();
    });

    // Close when clicking nav items
    navLinks.forEach(link => {
      link.addEventListener("click", () => setMenu(false));
    });

    // Close with Escape and return focus to the toggle
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navMenu.classList.contains("mobile-open")) {
        setMenu(false);
        toggleBtn.focus();
      }
    });

    // Close when clicking outside the menu
    document.addEventListener("click", (event) => {
      if (!navMenu.classList.contains("mobile-open")) return;
      if (navMenu.contains(event.target) || toggleBtn.contains(event.target)) return;
      setMenu(false);
    });

    // Reset state when returning to desktop layout
    window.addEventListener("resize", () => {
      if (window.innerWidth > 860) setMenu(false);
    });
  }

  // ScrollSpy for Active Nav Link
  window.addEventListener("scroll", () => {
    const scrollPos = window.scrollY + 120;
    const sections = document.querySelectorAll("section[id]");

    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          const isActive = link.getAttribute("href") === `#${id}`;
          link.classList.toggle("active", isActive);
          if (isActive) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      }
    });
  });
}

// ==========================================================================
// DOM READY INITIALIZER
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  initTypingAnimation();
  initProjectFilters();
  initModalHandlers();
  initCopyEmail();
  initNavigation();
});
