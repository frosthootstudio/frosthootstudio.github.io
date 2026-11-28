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
    badge: "Consumer App • Tersedia di Google Play",
    badgeClass: "badge-pulse",
    title: "Waktu Shalat — Pendamping Ibadah dengan Fungsi Inti Offline",
    subtitle: "Versi 2.1.3 di Google Play • Tanpa SDK iklan pihak ketiga",
    problem: "Aplikasi ibadah harian perlu tetap berguna saat sinyal lemah, tanpa iklan yang mengganggu, dan tanpa membuat baterai cepat habis. Teks Al-Qur'an, tafsir, dan audio juga perlu strategi cache yang jelas agar tidak bergantung pada koneksi terus-menerus.",
    solution: "Perhitungan shalat dan arah kiblat dilakukan di perangkat. Lokasi dapat diambil dari GPS atau dipilih manual dari daftar kota. Teks Al-Qur'an, terjemahan, dan tafsir disimpan memakai Hive; murottal diunduh saat dibutuhkan lalu diputar dari cache. Tidak ada SDK iklan yang dipasang.",
    highlights: [
      "Jadwal shalat dihitung offline; lokasi dapat dipilih manual dari daftar kota atau memakai GPS.",
      "Al-Qur'an 114 surah, terjemahan, dan Tafsir Ringkas Kemenag RI; teks di-cache hingga satu tahun.",
      "Murottal dapat diunduh untuk diputar offline; notifikasi adzan dan widget beranda tersedia.",
      "Backup & restore data ibadah ke JSON; tidak ada SDK iklan pihak ketiga."
    ],
    techStack: ["Flutter", "Dart", "Hive", "adhan", "geolocator", "just_audio", "Android Native"],
    actionUrl: STUDIO_CONFIG.links.playStore,
    actionLabel: "Buka di Google Play"
  },
  shift_calendar: {
    badge: "Workplace Tool • Closed Beta v1.2.0",
    badgeClass: "badge-blue",
    title: "Shift Calendar — Kalender Rotasi 4 Tim 12-Hari",
    subtitle: "Closed beta versi 1.2.0 (build 25); distribusi masih terbatas.",
    problem: "Pekerja rotasi 4 tim perlu mencocokkan siklus 12 hari dengan agenda keluarga dan hari libur. Di sisi lain, ROM Android yang agresif dapat mematikan pengingat shift di background.",
    solution: "Aplikasi menghitung siklus 12 hari secara lokal, menampilkan shift aktif lewat widget, dan menyimpan catatan harian di perangkat. Hari libur nasional diambil dari Google Calendar API dengan fallback data lokal. Panduan baterai OEM membantu menjaga alarm tetap berjalan.",
    highlights: [
      "Siklus 12 hari untuk tim Alpha–Delta dihitung otomatis lintas tahun.",
      "Widget beranda menampilkan shift aktif; pengingat dan catatan harian tersimpan lokal.",
      "Hari libur nasional disinkronkan via Google Calendar API, dengan fallback lokal saat offline.",
      "Panduan optimasi baterai OEM untuk MIUI/HyperOS/ColorOS."
    ],
    techStack: ["Flutter", "Dart", "SharedPreferences", "Android AppWidget", "Google Calendar API", "Awesome Notifications"],
    actionUrl: null,
    actionLabel: null,
    gallery: [
      {
        src: "assets/images/shift_calendar_dark.png",
        alt: "Screenshot kalender Shift Calendar mode gelap dengan shift dial dan kalender November 2026",
        caption: "Kalender mode gelap (screenshot asli v1.2.0)."
      },
      {
        src: "assets/images/shift_calendar_light.png",
        alt: "Screenshot kalender Shift Calendar mode terang dengan shift dial dan kalender November 2026",
        caption: "Kalender mode terang (screenshot asli v1.2.0)."
      }
    ]
  },
  opencode_termux: {
    badge: "Developer Tool • Open Source v0.2.4",
    badgeClass: "badge-cyan",
    title: "OpenCode Termux — AI Coding Agent Native di Android",
    subtitle: "OpenCode v2 di Termux Android aarch64, tanpa proot, Ubuntu, atau root.",
    problem: "Binary resmi OpenCode linux-arm64 dibangun untuk glibc, sedangkan Termux memakai Bionic. Menjalankannya langsung gagal, sementara proot Ubuntu terlalu berat untuk HP dan memakan storage.",
    solution: "Installer memakai glibc-runner Termux, mem-patch interpreter ELF dengan patchelf, menulis launcher yang menghapus LD_PRELOAD, dan menstabilkan PTY helper. Tersedia skrip repatch, health check, backup GPG opsional, serta mode sandbox.",
    highlights: [
      "OpenCode v2 native di Termux aarch64; tanpa proot dan tanpa root.",
      "Launcher PTY stabil, opencode-repatch, dan opencode-health.",
      "opencode-backup dengan enkripsi GPG opsional; mode --sandbox mengisolasi data.",
      "Lisensi MIT; dokumentasi instalasi, troubleshooting, dan kompatibilitas."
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
  const modalGallerySection = document.getElementById("modalGallerySection");
  const modalGallery = document.getElementById("modalGallery");
  const modalTechStack = document.getElementById("modalTechStack");
  const modalActionWrap = document.getElementById("modalActionWrap");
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

      // Populate gallery (only when original screenshots are available)
      const gallery = Array.isArray(data.gallery) ? data.gallery : [];
      modalGallery.innerHTML = "";
      modalGallerySection.hidden = gallery.length === 0;

      gallery.forEach(item => {
        const figure = document.createElement("figure");
        const img = document.createElement("img");
        const caption = document.createElement("figcaption");

        img.src = item.src;
        img.alt = item.alt;
        img.width = 720;
        img.height = 1600;
        img.loading = "lazy";
        img.decoding = "async";
        caption.textContent = item.caption;

        figure.appendChild(img);
        figure.appendChild(caption);
        modalGallery.appendChild(figure);
      });

      // Populate tech stack
      modalTechStack.innerHTML = "";
      data.techStack.forEach(t => {
        const span = document.createElement("span");
        span.className = "tech-chip";
        span.textContent = t;
        modalTechStack.appendChild(span);
      });

      // Modal action button (hidden when no verified public destination exists)
      const hasAction = Boolean(data.actionUrl && data.actionUrl !== "#");
      modalActionWrap.style.display = hasAction ? "flex" : "none";

      if (hasAction) {
        modalActionBtn.href = data.actionUrl;
        modalActionBtn.textContent = data.actionLabel;
        modalActionBtn.target = "_blank";
        modalActionBtn.rel = "noopener noreferrer";
      } else {
        modalActionBtn.removeAttribute("href");
        modalActionBtn.textContent = "";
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
  let toastTimer;

  if (!copyBtn) return;

  function showToast(message, duration = 3600) {
    if (!toast) return;
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("show");
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("show");
    }, duration);
  }

  function legacyCopy(text) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.setAttribute("aria-hidden", "true");
    textarea.setAttribute("tabindex", "-1");
    textarea.style.position = "fixed";
    textarea.style.top = "0";
    textarea.style.left = "-9999px";
    textarea.style.fontSize = "16px";
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);

    let copied = false;
    try {
      copied = typeof document.execCommand === "function" && document.execCommand("copy");
    } catch (_) {
      copied = false;
    }

    textarea.remove();
    return copied;
  }

  async function copyText(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {
        // Clipboard API can be blocked; try the legacy path below.
      }
    }
    return legacyCopy(text);
  }

  function selectEmailText() {
    if (!emailTextElem) return false;
    const selection = window.getSelection();
    if (!selection) return false;

    try {
      emailTextElem.focus({ preventScroll: true });
      const range = document.createRange();
      range.selectNodeContents(emailTextElem);
      selection.removeAllRanges();
      selection.addRange(range);
      return true;
    } catch (_) {
      return false;
    }
  }

  copyBtn.addEventListener("click", async () => {
    const emailToCopy = emailTextElem ? emailTextElem.textContent.trim() : STUDIO_CONFIG.email;
    const copied = await copyText(emailToCopy);

    if (copied) {
      showToast("Email berhasil disalin.");
      return;
    }

    if (selectEmailText()) {
      showToast("Clipboard diblokir. Email sudah dipilih—salin manual.", 5200);
    } else {
      showToast(`Clipboard tidak tersedia. Salin manual: ${emailToCopy}`, 5200);
    }
  });
}

// ==========================================================================
// COPYRIGHT YEAR (footer)
// ==========================================================================
function initCopyrightYear() {
  const yearTarget = document.getElementById("copyrightYear");
  if (yearTarget) yearTarget.textContent = Math.max(2026, new Date().getFullYear());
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
  initCopyrightYear();
  initNavigation();
});
