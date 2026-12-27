/* ==========================================================================
   Volex Islam — Official Landing Page Configuration & Interactive Logic
   ========================================================================== */

/**
 * EASY APK DOWNLOAD CONFIGURATION
 * --------------------------------------------------------------------------
 * Update `apkDownloadUrl` below to point to your hosted production APK file
 * (for example: "https://cdn.yourdomain.com/releases/Volex-Islam-v1.apk").
 */
export const VOLEX_CONFIG = {
  apkDownloadUrl: "/Volex-Islam-v1.apk",
  apkFileName: "Volex-Islam-v1.apk",
  defaultLanguage: "ar" as const,
};

type SupportedLang = "ar" | "en";

/* --------------------------------------------------------------------------
   Complete Bilingual Dictionary (Arabic RTL & English LTR)
   -------------------------------------------------------------------------- */
const TRANSLATIONS: Record<SupportedLang, Record<string, string>> = {
  ar: {
    meta_title: "Volex Islam | رفيقك اليومي في رحلة الإيمان",
    meta_desc:
      "تطبيق Volex Islam — اقرأ القرآن الكريم واستمع إليه بأصوات كبار القراء، وحافظ على أذكارك اليومية، وتابع مواقيت الصلاة بدقة وسهولة.",
    lang_switch_label: "English",
    lang_switch_code: "EN",
    lang_switch_aria: "Switch language to English",
    mobile_menu_aria: "فتح أو إغلاق القائمة",
    wave_toggle_aria: "تبديل المؤثر المرئي للتلاوة",

    brand_tagline: "رفيقك الإيماني اليومي",
    nav_home: "الرئيسية",
    nav_features: "المميزات",
    nav_about: "عن التطبيق",
    nav_download: "التحميل",
    nav_cta: "تحميل التطبيق",

    hero_eyebrow: "تطبيق Volex Islam الرسمي",
    hero_heading: "رفيقك اليومي في رحلة الإيمان",
    hero_description:
      "اقرأ القرآن الكريم واستمع إليه بأصوات كبار القراء، وحافظ على أذكارك اليومية، وتابع مواقيت الصلاة بدقة وسهولة.",
    hero_btn_download: "حمّل التطبيق الآن",
    hero_btn_features: "اكتشف المميزات",
    hero_meta_1: "إصدار رسمي لأجهزة Android",
    hero_meta_2: "خفيف وسريع (20 MB)",
    hero_meta_3: "واجهة عربية وإنجليزية",

    widget_next_prayer_label: "الصلاة القادمة",
    widget_next_prayer_name: "صلاة المغرب",
    widget_surah: "سورة الفاتحة",
    widget_reciter: "تلاوة خاشعة",
    widget_dhikr_phrase: "سبحان الله وبحمده",
    widget_dhikr_tap: "تسبيح",

    features_eyebrow: "مميزات Volex Islam",
    features_heading: "كل ما يحتاجه المسلم في تطبيق واحد",
    features_subheading:
      "صُمم تطبيق Volex Islam بعناية فائقة ليجمع بين الأصالة الإسلامية والتقنية الحديثة في تجربة هادئة وميسّرة.",

    feat_1_title: "القرآن الكريم والاستماع للقراء",
    feat_1_desc:
      "تصفّح المصحف الشريف بخط واضح ومريح للعين، واستمع إلى تلاوات خاشعة بأصوات نخبة من كبار قراء العالم الإسلامي بجودة صوتية نقية.",
    feat_2_title: "أذكار الصباح والمساء",
    feat_2_desc:
      "حصّن يومك بأذكار الصباح والمساء والأدعية المأثورة المرتّبة بعناية مع عدّاد تسبيح ذكي يساعدك على المداومة بسهولة وخشوع.",
    feat_3_title: "مواقيت الصلاة",
    feat_3_desc:
      "حساب دقيق لمواقيت الصلوات الخمس ووقت الشروق حسب موقعك الجغرافي، مع عرض واضح للوقت المتبقي للصلاة القادمة.",
    feat_5_title: "واجهة سهلة الاستخدام",
    feat_5_desc:
      "تصميم عصري أنيق وخالٍ من التعقيد يتيح لجميع الفئات العمرية الوصول السريع إلى المصحف والأذكار والمواقيت بلمسة واحدة.",
    feat_6_title: "تجربة إيمانية متكاملة",
    feat_6_desc:
      "بيئة روحانية متناغمة تجمع تلاوة القرآن، وذكر الله، والمحافظة على الصلاة في تطبيق موثوق يرافقك طوال يومك.",

    about_eyebrow: "عن تطبيق Volex Islam",
    about_heading: "نجعل عباداتك اليومية أيسر وأقرب إليك في كل لحظة",
    about_lead:
      "ابتُكر تطبيق Volex Islam ليكون رفيقاً إيمانياً موثوقاً يسهّل على المسلم أداء عباداته اليومية والوصول إليها بكل يسر وسكينة، بعيداً عن التشتت والتعقيد.",
    about_body:
      "سواء كنت ترغب في قراءة وردك اليومي من القرآن الكريم، أو الاستماع إلى تلاوات خاشعة تلامس القلوب، أو المحافظة على أذكار الصباح والمساء ومواقيت الصلاة الدقيقة، يوفّر لك Volex Islam تجربة روحانية متكاملة بتصميم إسلامي راقٍ يجمع بين الهدوء والوضوح والسرعة.",
    about_pillar_1_title: "موثوقية ودقة عالية",
    about_pillar_1_desc:
      "محتوى قرآني وأذكار مراجعة بعناية، مع مواقيت صلاة دقيقة يعتمد عليها يومياً.",
    about_pillar_2_title: "سكينة بصرية وتجربة ميسّرة",
    about_pillar_2_desc:
      "هوية بصرية مستوحاة من الفن الإسلامي الأصيل بألوان الزمرد والذهب المريحة للعين.",

    download_badge: "الإصدار الرسمي المباشر",
    download_heading: "حمّل تطبيق Volex Islam الآن",
    download_subheading:
      "ابدأ رحلتك الإيمانية اليومية مع النسخة الرسمية لأجهزة أندرويد بتحميل مباشر وسريع.",
    spec_name_label: "اسم التطبيق",
    spec_version_label: "الإصدار",
    spec_size_label: "حجم الملف",
    spec_date_label: "تاريخ الإصدار",
    spec_date_value: "27 ديسمبر 2026",
    spec_platform_label: "نظام التشغيل",
    spec_format_label: "الصيغة",
    download_btn_text: "تحميل التطبيق الآن",
    download_security_note: "ملف APK رسمي وآمن • متوافق مع أجهزة Android",

    footer_desc:
      "تطبيق إسلامي متكامل يجمع القرآن الكريم بتلاوات كبار القراء، وأذكار الصباح والمساء، ومواقيت الصلاة في تجربة يومية ميسّرة.",
    footer_quick_links: "روابط سريعة",
    footer_support_heading: "الدعم والخصوصية",
    footer_privacy: "سياسة الخصوصية",
    footer_contact: "تواصل معنا",
    footer_copyright: "Copyright © 2026 Volex Islam. جميع الحقوق محفوظة.",
    footer_crafted: "صُمم بعناية لخدمة المسلمين في كل مكان",

    privacy_title: "سياسة الخصوصية — Volex Islam",
    privacy_p1:
      "يحترم تطبيق Volex Islam خصوصية مستخدميه بشكل كامل، ولا يقوم بجمع أو بيع أي بيانات شخصية لطرف ثالث.",
    privacy_p2:
      "يُستخدم الموقع الجغرافي — عند موافقتك فقط — لحساب مواقيت الصلاة بدقة في مدينتك، وتُحفظ إعدادات التطبيق واللغة محلياً على جهازك لضمان أفضل تجربة استخدام.",

    contact_title: "تواصل معنا",
    contact_p1:
      "نسعد دائماً باستقبال استفساراتكم ومقترحاتكم لتطوير تطبيق Volex Islam وتقديم تجربة إيمانية أفضل.",
    contact_email_label: "البريد الإلكتروني الرسمي للدعم:",

    download_toast_msg: "جاري تحميل Volex Islam (APK — 20 MB)...",
    download_missing_msg: "لم يتم رفع ملف الـ APK أو ربط رابط التحميل المباشر بعد.",
  },

  en: {
    meta_title: "Volex Islam | Your Daily Companion on the Journey of Faith",
    meta_desc:
      "Volex Islam — Read the Holy Quran and listen to renowned reciters, maintain your daily Adhkar, and track accurate prayer times effortlessly. Download the official Android APK.",
    lang_switch_label: "العربية",
    lang_switch_code: "AR",
    lang_switch_aria: "تغيير اللغة إلى العربية",
    mobile_menu_aria: "Toggle navigation menu",
    wave_toggle_aria: "Toggle recitation visual animation",

    brand_tagline: "Your Daily Faith Companion",
    nav_home: "Home",
    nav_features: "Features",
    nav_about: "About",
    nav_download: "Download",
    nav_cta: "Download App",

    hero_eyebrow: "Official Volex Islam Application",
    hero_heading: "Your Daily Companion on the Journey of Faith",
    hero_description:
      "Read the Holy Quran and listen to renowned reciters, keep up with your daily Adhkar, and follow accurate prayer times effortlessly.",
    hero_btn_download: "Download the App Now",
    hero_btn_features: "Explore Features",
    hero_meta_1: "Official Release for Android",
    hero_meta_2: "Lightweight & Fast (20 MB)",
    hero_meta_3: "Arabic & English Interface",

    widget_next_prayer_label: "Next Prayer",
    widget_next_prayer_name: "Maghrib Prayer",
    widget_surah: "Surah Al-Fatihah",
    widget_reciter: "Soulful Recitation",
    widget_dhikr_phrase: "SubhanAllahi wa bihamdihi",
    widget_dhikr_tap: "Tasbih",

    features_eyebrow: "Volex Islam Features",
    features_heading: "Everything a Muslim Needs in One Place",
    features_subheading:
      "Thoughtfully crafted to unite authentic Islamic spirituality with modern clarity in a serene, effortless daily experience.",

    feat_1_title: "Holy Quran & Renowned Reciters",
    feat_1_desc:
      "Read the Noble Quran in crisp, eye-friendly script and listen to moving recitations by distinguished reciters from across the Islamic world in pure audio quality.",
    feat_2_title: "Morning & Evening Adhkar",
    feat_2_desc:
      "Enrich your day with authentic Morning and Evening Adhkar and supplications, complete with a smart Tasbih counter to build a consistent daily habit.",
    feat_3_title: "Accurate Prayer Times",
    feat_3_desc:
      "Precise calculation for all five daily prayers and sunrise tailored to your geographic location, with a clear countdown to the upcoming prayer.",
    feat_5_title: "Easy-to-Use Interface",
    feat_5_desc:
      "A refined, clutter-free modern interface designed so users of all ages can reach the Quran, Adhkar, and prayer times with a single tap.",
    feat_6_title: "Complete Spiritual Experience",
    feat_6_desc:
      "A harmonious spiritual sanctuary bringing together Quran recitation, remembrance of Allah, and punctual prayer tracking throughout your day.",

    about_eyebrow: "About Volex Islam",
    about_heading: "Making Daily Islamic Worship Easier and More Accessible",
    about_lead:
      "Volex Islam was created as a trusted spiritual companion designed to make daily Islamic worship easier and more accessible—free from distractions and complexity.",
    about_body:
      "Whether you are reading your daily portion of the Holy Quran, listening to heartfelt recitations, keeping up with Morning and Evening Adhkar, or checking accurate prayer times, Volex Islam delivers an integrated experience wrapped in a serene emerald-and-gold Islamic identity.",
    about_pillar_1_title: "Precision & Authenticity",
    about_pillar_1_desc:
      "Carefully verified Quranic text and daily Adhkar paired with dependable prayer time calculations.",
    about_pillar_2_title: "Serene Visual Craftsmanship",
    about_pillar_2_desc:
      "Inspired by timeless Islamic geometry in soothing emerald green and warm gold tones built for comfortable daily reading.",

    download_badge: "Official Direct Release",
    download_heading: "Download Volex Islam Today",
    download_subheading:
      "Begin your daily spiritual journey with the official Android package via fast, direct download.",
    spec_name_label: "Application Name",
    spec_version_label: "Version",
    spec_size_label: "File Size",
    spec_date_label: "Release Date",
    spec_date_value: "27 December 2026",
    spec_platform_label: "Platform",
    spec_format_label: "Format",
    download_btn_text: "Download App Now",
    download_security_note: "Official & Verified APK • Compatible with Android Devices",

    footer_desc:
      "An all-in-one Islamic application uniting the Holy Quran, renowned reciters, daily Morning & Evening Adhkar, and accurate prayer times.",
    footer_quick_links: "Quick Links",
    footer_support_heading: "Support & Legal",
    footer_privacy: "Privacy Policy",
    footer_contact: "Contact Us",
    footer_copyright: "Copyright © 2026 Volex Islam. All rights reserved.",
    footer_crafted: "Thoughtfully crafted to serve Muslims everywhere",

    privacy_title: "Privacy Policy — Volex Islam",
    privacy_p1:
      "Volex Islam deeply respects user privacy and never sells or shares personal data with third parties.",
    privacy_p2:
      "Location access—only when granted by you—is used strictly to compute accurate local prayer times, while app and language preferences are stored locally on your device.",

    contact_title: "Contact Us",
    contact_p1:
      "We welcome your feedback, questions, and suggestions to continually improve the Volex Islam experience.",
    contact_email_label: "Official Support Email:",

    download_toast_msg: "Downloading Volex Islam (APK — 20 MB)...",
    download_missing_msg: "The APK file or direct download link has not been connected yet.",
  },
};

/* --------------------------------------------------------------------------
   Application Initialization
   -------------------------------------------------------------------------- */
let initialized = false;

export function initVolexIslam(): void {
  if (initialized) return;
  initialized = true;

  let currentLang: SupportedLang = getInitialLanguage();

  configureApkDownload();
  applyLanguage(currentLang, false);
  initLanguageSwitcher();
  initHeaderAndNavigation();
  initHeroInteractivePreview();
  initScrollReveal();
  initModals();

  /* --- Helpers --- */

  function getInitialLanguage(): SupportedLang {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang");
    if (urlLang === "ar" || urlLang === "en") {
      return urlLang;
    }
    try {
      const saved = localStorage.getItem("volex_islam_lang");
      if (saved === "ar" || saved === "en") {
        return saved;
      }
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    return VOLEX_CONFIG.defaultLanguage || "ar";
  }

  function configureApkDownload(): void {
    const downloadBtn = document.getElementById("download-apk-btn");
    const toast = document.getElementById("download-toast");
    if (!downloadBtn) return;

    const apkUrl = (VOLEX_CONFIG.apkDownloadUrl || "").trim();
    const apkFile = VOLEX_CONFIG.apkFileName || "Volex-Islam-v1.apk";

    downloadBtn.setAttribute("href", apkUrl);

    const isExternalUrl = /^https?:\/\//i.test(apkUrl) && !apkUrl.includes(window.location.host);
    if (isExternalUrl) {
      downloadBtn.removeAttribute("download");
      downloadBtn.setAttribute("rel", "noopener noreferrer");
    } else {
      downloadBtn.setAttribute("download", apkFile);
    }

    const showToast = (message: string) => {
      if (!toast) return;
      const toastText = toast.querySelector<HTMLElement>("[data-i18n]");
      if (toastText) toastText.textContent = message;
      toast.classList.add("is-visible");
      if (toastTimer !== undefined) {
        window.clearTimeout(toastTimer);
      }
      toastTimer = window.setTimeout(() => {
        toast.classList.remove("is-visible");
      }, 4200);
    };

    let toastTimer: number | undefined;
    downloadBtn.addEventListener("click", async (e) => {
      const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.ar;

      if (!isExternalUrl) {
        e.preventDefault();
        try {
          const res = await fetch(apkUrl, { method: "HEAD" });
          const contentType = (res.headers.get("content-type") || "").toLowerCase();
          if (!res.ok || contentType.includes("text/html")) {
            showToast(dict.download_missing_msg);
            return;
          }
          showToast(dict.download_toast_msg);
          const tempLink = document.createElement("a");
          tempLink.href = apkUrl;
          tempLink.download = apkFile;
          document.body.appendChild(tempLink);
          tempLink.click();
          tempLink.remove();
        } catch {
          showToast(dict.download_missing_msg);
        }
        return;
      }

      showToast(dict.download_toast_msg);
    });
  }

  function applyLanguage(lang: SupportedLang, persist = true): void {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.ar;
    const isRtl = lang === "ar";
    currentLang = lang;

    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", isRtl ? "rtl" : "ltr");

    // Update Document SEO Title & Meta Description
    document.title = dict.meta_title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", dict.meta_desc);
    }

    // Translate all elements marked with data-i18n
    document.querySelectorAll<HTMLElement>("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    // Update Language Switcher Badge & Accessibility Attributes
    const codeBadge = document.getElementById("lang-switcher-code");
    if (codeBadge) codeBadge.textContent = dict.lang_switch_code;

    const langBtn = document.getElementById("lang-switcher-btn");
    if (langBtn) langBtn.setAttribute("aria-label", dict.lang_switch_aria);

    const mobileToggle = document.getElementById("mobile-menu-toggle");
    if (mobileToggle) mobileToggle.setAttribute("aria-label", dict.mobile_menu_aria);

    const waveToggle = document.getElementById("demo-wave-toggle");
    if (waveToggle) {
      waveToggle.setAttribute("aria-label", dict.wave_toggle_aria);
      waveToggle.setAttribute("title", dict.wave_toggle_aria);
    }

    if (persist) {
      try {
        localStorage.setItem("volex_islam_lang", lang);
      } catch {
        // Ignore storage errors
      }
    }
  }

  function initLanguageSwitcher(): void {
    const langBtn = document.getElementById("lang-switcher-btn");
    if (!langBtn) return;

    langBtn.addEventListener("click", () => {
      const nextLang: SupportedLang = currentLang === "ar" ? "en" : "ar";
      applyLanguage(nextLang, true);
    });
  }

  function initHeaderAndNavigation(): void {
    const header = document.getElementById("site-header");
    const mobileBtn = document.getElementById("mobile-menu-toggle");
    const navList = document.getElementById("nav-links");
    const iconOpen = document.getElementById("mobile-icon-open");
    const iconClose = document.getElementById("mobile-icon-close");
    const navAnchors = document.querySelectorAll(".nav-link, .nav-mobile-cta a");

    const onScroll = () => {
      if (!header) return;
      header.classList.toggle("is-scrolled", window.scrollY > 18);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    function setMobileMenu(open: boolean): void {
      if (!navList || !mobileBtn) return;
      navList.classList.toggle("is-open", open);
      mobileBtn.setAttribute("aria-expanded", String(open));
      if (iconOpen) iconOpen.style.display = open ? "none" : "block";
      if (iconClose) iconClose.style.display = open ? "block" : "none";
    }

    if (mobileBtn && navList) {
      mobileBtn.addEventListener("click", () => {
        const isOpen = navList.classList.contains("is-open");
        setMobileMenu(!isOpen);
      });

      navAnchors.forEach((link) => {
        link.addEventListener("click", () => setMobileMenu(false));
      });

      document.addEventListener("click", (e) => {
        const target = e.target as Node | null;
        if (
          target &&
          navList.classList.contains("is-open") &&
          !navList.contains(target) &&
          !mobileBtn.contains(target)
        ) {
          setMobileMenu(false);
        }
      });
    }

    // Highlight active navigation link based on visible section
    const sections = document.querySelectorAll("main section[id]");
    const desktopLinks = document.querySelectorAll(".nav-links .nav-link");

    if ("IntersectionObserver" in window && sections.length > 0) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const activeId = entry.target.getAttribute("id");
              desktopLinks.forEach((link) => {
                link.classList.toggle("is-active", link.getAttribute("href") === `#${activeId}`);
              });
            }
          });
        },
        { rootMargin: "-35% 0px -50% 0px", threshold: 0 }
      );

      sections.forEach((sec) => sectionObserver.observe(sec));
    }
  }

  function initHeroInteractivePreview(): void {
    const waveToggle = document.getElementById("demo-wave-toggle");
    const waveform = document.getElementById("demo-waveform");
    const iconPause = document.getElementById("wave-icon-pause");
    const iconPlay = document.getElementById("wave-icon-play");

    if (waveToggle && waveform) {
      waveToggle.addEventListener("click", () => {
        const playing = waveform.classList.toggle("is-playing");
        if (iconPause) iconPause.style.display = playing ? "block" : "none";
        if (iconPlay) iconPlay.style.display = playing ? "none" : "block";
      });
    }

    const dhikrBtn = document.getElementById("demo-dhikr-btn");
    const dhikrCountEl = document.getElementById("demo-dhikr-count");
    let dhikrCount = 33;

    if (dhikrBtn && dhikrCountEl) {
      dhikrBtn.addEventListener("click", () => {
        dhikrCount = dhikrCount >= 99 ? 1 : dhikrCount + 1;
        dhikrCountEl.textContent = String(dhikrCount);
      });
    }
  }

  function initScrollReveal(): void {
    const revealEls = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  function initModals(): void {
    const privacyBtn = document.getElementById("open-privacy-modal");
    const contactBtn = document.getElementById("open-contact-modal");
    const privacyModal = document.getElementById("privacy-modal");
    const contactModal = document.getElementById("contact-modal");

    function openModal(modal: HTMLElement | null): void {
      if (!modal) return;
      modal.classList.add("is-open");
      document.body.style.overflow = "hidden";
    }

    function closeModal(modal: HTMLElement | null): void {
      if (!modal) return;
      modal.classList.remove("is-open");
      document.body.style.overflow = "";
    }

    if (privacyBtn && privacyModal) {
      privacyBtn.addEventListener("click", () => openModal(privacyModal));
    }
    if (contactBtn && contactModal) {
      contactBtn.addEventListener("click", () => openModal(contactModal));
    }

    document.querySelectorAll<HTMLElement>("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-close-modal");
        if (targetId) {
          closeModal(document.getElementById(targetId));
        }
      });
    });

    [privacyModal, contactModal].forEach((modal) => {
      if (!modal) return;
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal(modal);
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModal(privacyModal);
        closeModal(contactModal);
      }
    });
  }
}
