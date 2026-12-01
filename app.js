(() => {
  "use strict";
  const COPY = {
    en: {
      navHome: "Home", navApps: "Apps", navStats: "Downloads", navAbout: "About",
      navBenefits: "Benefits", navFaq: "FAQ",
      landingTitleA: "Android apps built for your phone,", landingTitleB: "not against it",
      landingLede: "Magen is a suite of four open source Android apps by Magen Gillan in Sudan. Play local video and music, download media, and manage wallpapers, with Arabic and English support.",
      landingProof: "Open source on GitHub, with live download counts on this page",
      taglineReveal: "Good tools stay out of your way and let your phone feel like yours again",
      benefitsEyebrow: "WHY MAGEN", benefitsTitle: "Built around your device", benefitsIntro: "Four focused apps, one shared promise. Your files stay on your phone and every tool does one job well.",
      benefit1Title: "Your files stay yours", benefit1Body: "Player, Audio and Wallpaper work with media stored on your phone, without uploading your library to a server.",
      benefit2Title: "Arabic and English, properly", benefit2Body: "Full Arabic support with right to left layout where it matters, not a translated afterthought.",
      benefit3Title: "Open source you can check", benefit3Body: "Every app lives on GitHub. Read the code, follow releases, and download builds from the source.",
      benefit4Title: "One job per app", benefit4Body: "Video, downloads, music and wallpapers each get a focused app, so nothing feels bloated or confusing.",
      howEyebrow: "GETTING STARTED", howTitle: "Start in three steps", howIntro: "No account and no store listing to wait for. The latest build for each app is on GitHub Releases.",
      step1Title: "Pick your app", step1Body: "Choose Player, Download, Audio or Wallpaper based on the job in front of you.",
      step2Title: "Download the latest version", step2Body: "Use the download button on the app card. It reads the latest public release from GitHub.",
      step3Title: "Start with your own library", step3Body: "Open the app and point it at the video, music or images already on your phone.",
      faqEyebrow: "QUESTIONS", faqTitle: "Questions, answered plainly",
      faq1Q: "Are the Magen apps free", faq1A: "Yes. All four apps are open source and the latest version of each one is published on GitHub Releases.",
      faq2Q: "Where do I download the latest version", faq2A: "Use the download button on each app card. It opens the latest public release on GitHub and picks the matching install file.",
      faq3Q: "Do the apps upload my files", faq3A: "The apps work with media and images stored on your phone. Magen Player plays local files without remote streaming, and Magen Wallpaper builds albums from your own folders without uploading your images.",
      faq4Q: "Do the apps support Arabic", faq4A: "Yes. The site and the apps support Arabic and English, and Magen Audio includes full Arabic and right to left support.",
      faq5Q: "Do the apps work without internet", faq5A: "Apps that work with your local library, such as Player, Audio and Wallpaper, are built for files on your device. Download needs internet to fetch media from supported sites.",
      faq6Q: "How do I follow new releases", faq6A: "Watch the app repository on GitHub or check the releases section on this page, which reads the latest public release for each app.",
      heroEyebrow: "INDEPENDENT MAKER · ANDROID STUDIO", scrollCue: "SCROLL TO EXPLORE",
      appsEyebrow: "TOOLS FOR YOUR PHONE", appsTitle: "Meet the Magen apps.",
      appsIntro: "Each one has a clear job: play your media, bring a download within reach, keep music organized, or make your favorite wallpapers feel alive.",
      statsEyebrow: "GITHUB RELEASE METRICS", statsTitle: "Downloads, straight from GitHub.", statsIntro: "An all-release count of APK file downloads across the four public repositories.",
      statsTotalLabel: "TOTAL APK DOWNLOADS", statsSummaryDetail: "Combined across all four apps", statsSourceLabel: "GITHUB RELEASE APK COUNTS", statsChecking: "CHECKING GITHUB…", statsLive: "LIVE FROM GITHUB", statsSaved: "SHOWING SAVED COUNTS", statsPartial: "PARTIAL GITHUB DATA", statsUnavailable: "GITHUB DATA UNAVAILABLE",
      statsDownloadLabel: "APK file downloads", statsNoData: "Download counts are temporarily unavailable.", statsOpenRepo: "View repository", statsFootnote: "Counts sum GitHub's download_count for every APK file attached to public releases. Separate APK variants have separate counters. These are file downloads, not unique people, app installs or active users. Values are cached in this browser for 30 minutes to stay within GitHub's public API limits.",
      liveRelease: "LATEST PUBLIC RELEASES", releaseChecking: "CHECKING GITHUB…", releaseLive: "LIVE FROM GITHUB", releaseFallback: "SHOWING SAVED RELEASE INFO", releaseSaved: "SAVED IN THIS BROWSER",
      downloadLatest: "Download latest version", sourceCode: "Source", details: "Details", allReleases: "All releases", appNumber: "APP",
      detailHighlights: "WHAT IT DOES WELL", screenshotsPendingLong: "The supplied visual is shown here as part of this app's identity.", mediaLabel: "APP VISUAL", techLabel: "BUILT WITH",
      aboutEyebrow: "A NOTE FROM THE MAKER", aboutTitle: "Technology should feel useful, calm, and a little bit delightful.",
      aboutBody: "Magen is an independent collection of Android projects built around a simple idea: thoughtful software can make everyday things easier without getting in the way. Alisha is the friendly face that connects them.",
      moreOnGithub: "More of the work on GitHub", makerLabel: "THE PERSON BEHIND MAGEN", closingEyebrow: "BUILT IN THE OPEN",
      closingTitle: "Find your next favorite tool.", closingBody: "All four apps are open source. Explore the code, read what’s new, or download the latest release.",
      browseApps: "Browse all apps", footerNote: "Made with intention. Shared in the open.",
      languageSwitch: "عربي", languageAria: "Switch to Arabic", themeLight: "Switch to light theme", themeDark: "Switch to dark theme",
      menuOpen: "Open navigation", menuClose: "Close navigation", closeDetails: "Close details", downloadAlt: "Download latest version",
      apiUnavailable: "Live release info is temporarily unavailable. Showing the latest saved links."
    },
    ar: {
      navHome: "الرئيسية", navApps: "التطبيقات", navStats: "التنزيلات", navAbout: "عن Magen",
      navBenefits: "المزايا", navFaq: "الأسئلة",
      landingTitleA: "تطبيقات أندرويد مبنية لهاتفك،", landingTitleB: "لا ضده",
      landingLede: "Magen مجموعة من أربعة تطبيقات أندرويد مفتوحة المصدر من Magen Gillan في السودان. شغّل الفيديو والموسيقى المحلية، ونزّل الوسائط، وأدر خلفياتك، بدعم للعربية والإنجليزية.",
      landingProof: "مفتوحة المصدر على GitHub، مع أعداد تنزيل حية في هذه الصفحة",
      taglineReveal: "الأدوات الجيدة لا تقف في طريقك وتجعل هاتفك يعود ملكًا لك من جديد",
      benefitsEyebrow: "لماذا Magen", benefitsTitle: "مبنية حول جهازك", benefitsIntro: "أربعة تطبيقات مركزة ووعد واحد مشترك. ملفاتك تبقى على هاتفك وكل أداة تؤدي مهمة واحدة بإتقان.",
      benefit1Title: "ملفاتك تبقى لك", benefit1Body: "تعمل تطبيقات Player وAudio وWallpaper مع الوسائط المخزنة على هاتفك، دون رفع مكتبتك إلى أي خادم.",
      benefit2Title: "العربية والإنجليزية كما ينبغي", benefit2Body: "دعم كامل للعربية مع اتجاه من اليمين إلى اليسار حيث يهم الأمر، وليس ترجمة لاحقة.",
      benefit3Title: "مفتوحة المصدر ويمكنك التحقق", benefit3Body: "كل تطبيق موجود على GitHub. اقرأ الشيفرة، وتابع الإصدارات، ونزّل النسخ من المصدر.",
      benefit4Title: "مهمة واحدة لكل تطبيق", benefit4Body: "لكل من الفيديو والتنزيل والموسيقى والخلفيات تطبيق مركز، فلا شيء يبدو مزدحمًا أو مربكًا.",
      howEyebrow: "البدء", howTitle: "ابدأ في ثلاث خطوات", howIntro: "لا حساب ولا انتظار لقائمة متجر. أحدث نسخة لكل تطبيق موجودة في GitHub Releases.",
      step1Title: "اختر تطبيقك", step1Body: "اختر Player أو Download أو Audio أو Wallpaper حسب المهمة أمامك.",
      step2Title: "نزّل أحدث إصدار", step2Body: "استخدم زر التنزيل في بطاقة التطبيق. يقرأ أحدث إصدار عام من GitHub.",
      step3Title: "ابدأ بمكتبتك الخاصة", step3Body: "افتح التطبيق ووجّهه إلى الفيديو أو الموسيقى أو الصور الموجودة أصلًا على هاتفك.",
      faqEyebrow: "أسئلة", faqTitle: "أسئلة بإجابات واضحة",
      faq1Q: "هل تطبيقات Magen مجانية", faq1A: "نعم. التطبيقات الأربعة مفتوحة المصدر وأحدث إصدار لكل منها منشور في GitHub Releases.",
      faq2Q: "من أين أنزّل أحدث إصدار", faq2A: "استخدم زر التنزيل في بطاقة كل تطبيق. يفتح أحدث إصدار عام على GitHub ويختار ملف التثبيت المناسب.",
      faq3Q: "هل ترفع التطبيقات ملفاتي", faq3A: "تعمل التطبيقات مع الوسائط والصور المخزنة على هاتفك. يشغّل Magen Player الملفات المحلية دون بث خارجي، ويبني Magen Wallpaper الألبومات من مجلداتك دون رفع صورك.",
      faq4Q: "هل تدعم التطبيقات العربية", faq4A: "نعم. يدعم الموقع والتطبيقات العربية والإنجليزية، ويتضمن Magen Audio دعمًا كاملًا للعربية واتجاه الكتابة من اليمين إلى اليسار.",
      faq5Q: "هل تعمل التطبيقات دون إنترنت", faq5A: "التطبيقات التي تعمل مع مكتبتك المحلية مثل Player وAudio وWallpaper مبنية لملفات جهازك. أما Download فيحتاج إلى الإنترنت لجلب الوسائط من المواقع المدعومة.",
      faq6Q: "كيف أتابع الإصدارات الجديدة", faq6A: "تابع مستودع التطبيق على GitHub أو راجع قسم الإصدارات في هذه الصفحة، فهو يقرأ أحدث إصدار عام لكل تطبيق.",
      heroEyebrow: "صانع مستقل · تطبيقات أندرويد", scrollCue: "تابع لاكتشاف المزيد",
      appsEyebrow: "أدوات لهاتفك", appsTitle: "تعرّف إلى تطبيقات Magen.",
      appsIntro: "لكل تطبيق مهمة واضحة: تشغيل وسائطك، وتنزيل ما تحتاجه، وتنظيم موسيقاك، أو جعل خلفياتك المفضلة أكثر حيوية.",
      statsEyebrow: "إحصاءات إصدارات GitHub", statsTitle: "التنزيلات من GitHub مباشرة.", statsIntro: "مجموع تنزيلات ملفات APK عبر الإصدارات العامة للمستودعات الأربعة.",
      statsTotalLabel: "إجمالي تنزيلات ملفات APK", statsSummaryDetail: "مجموع التطبيقات الأربعة", statsSourceLabel: "عدادات ملفات APK في GitHub Releases", statsChecking: "جارٍ التحقق من GitHub…", statsLive: "مباشر من GitHub", statsSaved: "عرض أعداد محفوظة", statsPartial: "بيانات GitHub جزئية", statsUnavailable: "بيانات GitHub غير متاحة",
      statsDownloadLabel: "تنزيلات ملفات APK", statsNoData: "تعذر جلب عدادات التنزيل مؤقتًا.", statsOpenRepo: "فتح المستودع", statsFootnote: "تجمع الأرقام download_count الذي يعرضه GitHub لكل ملفات APK المرفقة بالإصدارات العامة. لكل ملف أو نسخة بديلة عداد مستقل. هذه تنزيلات للملفات وليست عدد الأشخاص أو التثبيتات أو المستخدمين النشطين. تحفظ القيم في هذا المتصفح 30 دقيقة لمراعاة حدود واجهة GitHub العامة.",
      liveRelease: "أحدث الإصدارات العامة", releaseChecking: "جارٍ التحقق من GitHub…", releaseLive: "مباشر من GitHub", releaseFallback: "عرض بيانات الإصدار المحفوظة", releaseSaved: "محفوظة في هذا المتصفح",
      downloadLatest: "تنزيل أحدث إصدار", sourceCode: "المصدر", details: "التفاصيل", allReleases: "كل الإصدارات", appNumber: "تطبيق",
      detailHighlights: "أبرز ما يقدمه", screenshotsPendingLong: "تظهر الصورة المرفقة هنا كجزء من هوية هذا التطبيق.", mediaLabel: "صورة التطبيق", techLabel: "مبني باستخدام",
      aboutEyebrow: "ملاحظة من المطوّر", aboutTitle: "ينبغي أن تكون التقنية مفيدة وهادئة، وفيها لمسة من المتعة.",
      aboutBody: "Magen مجموعة مستقلة من مشاريع أندرويد تقوم على فكرة بسيطة: يمكن للبرمجيات المدروسة أن تسهّل تفاصيل يومك دون أن تقف في طريقك. وأليشا هي الوجه الودود الذي يجمع هذه التطبيقات.",
      moreOnGithub: "شاهد المزيد من العمل على GitHub", makerLabel: "الشخص وراء MAGEN", closingEyebrow: "مفتوح المصدر",
      closingTitle: "اكتشف أداتك التالية.", closingBody: "التطبيقات الأربعة مفتوحة المصدر. تصفح الشيفرة، واكتشف الجديد، أو نزّل أحدث إصدار.",
      browseApps: "تصفح التطبيقات", footerNote: "صُنع بعناية، ومتاح للجميع.",
      languageSwitch: "EN", languageAria: "Switch to English", themeLight: "التبديل إلى المظهر الفاتح", themeDark: "التبديل إلى المظهر الداكن",
      menuOpen: "فتح قائمة التنقل", menuClose: "إغلاق قائمة التنقل", closeDetails: "إغلاق التفاصيل", downloadAlt: "تنزيل أحدث إصدار",
      apiUnavailable: "تعذر جلب بيانات الإصدار مؤقتًا. تظهر روابط أحدث إصدار محفوظة."
    }
  };
  const CACHE_KEY = "magen-atlas-github-v2";
  const CACHE_TTL = 30 * 60 * 1000;
  const state = { lang: "en", theme: "dark", releases: {}, downloadStats: {}, dialogId: null, releaseFailures: null, releaseCacheHits: 0 };
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const t = (key) => COPY[state.lang][key] || COPY.en[key] || key;
  const appList = Array.isArray(window.MAGEN_APPS) ? window.MAGEN_APPS : [];
  try { localStorage.removeItem("magen-atlas-github-v1"); } catch { /* ignore unavailable storage */ }
  const savedCache = (() => { try { return JSON.parse(localStorage.getItem(CACHE_KEY) || "{}"); } catch { return {}; } })();

  function secureHttpsUrl(value, fallback) {
    try { const parsed = new URL(value); return parsed.protocol === "https:" ? parsed.href : fallback; }
    catch { return fallback; }
  }
  function readAppCache(appId, key) {
    const cached = savedCache[appId]?.[key];
    return cached && Date.now() - cached.savedAt < CACHE_TTL ? cached.value : null;
  }
  function readAnyAppCache(appId, key) { return savedCache[appId]?.[key]?.value || null; }
  function setAppCache(appId, key, value) {
    savedCache[appId] ||= {};
    savedCache[appId][key] = { savedAt: Date.now(), value };
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(savedCache)); } catch { /* private browsing may disable storage */ }
  }
  function fallbackRelease(app) {
    return { tag_name: app.versionFallback, html_url: app.releaseFallback, published_at: "", asset: { name: app.downloadNameFallback, browser_download_url: app.apkFallback } };
  }
  function currentRelease(app) { return state.releases[app.id] || readAppCache(app.id, "release") || fallbackRelease(app); }
  function renderApps() {
    const grid = $("#appsGrid");
    if (!grid) return;
    grid.innerHTML = appList.map((app, index) => {
      const rel = currentRelease(app);
      const apk = rel.asset?.browser_download_url || app.apkFallback;
      const file = rel.asset?.name || app.downloadNameFallback;
      const tags = app.features[state.lang].slice(0, 2).map((feature) => `<span class="feature-chip">${esc(feature)}</span>`).join("");
      return `<article class="app-card reveal" style="--app-accent:${esc(app.accent)}" data-app-id="${esc(app.id)}">
        <div class="app-card-art">
          <span class="app-index">${t("appNumber")} / 0${index + 1}</span>
          <div class="app-icon-stage app-media-stage"><img class="app-media-hero" src="${esc(app.mediaPath)}" alt="${esc(app.mediaAlt[state.lang])}" loading="lazy"><span class="app-preview-note">${esc(t("mediaLabel"))}</span></div>
        </div>
        <div class="app-card-body">
          <div class="app-meta-line"><span class="app-category">${esc(app.category[state.lang])}</span><span class="app-version">${esc(rel.tag_name || app.versionFallback)}</span></div>
          <h3>${esc(app.name)}</h3>
          <p class="app-description">${esc(app.description[state.lang])}</p>
          <div class="app-features">${tags}</div>
          <div class="app-card-actions">
            <a class="download-button" href="${esc(secureHttpsUrl(apk, app.apkFallback))}" target="_blank" rel="noreferrer" aria-label="${esc(t("downloadAlt"))} — ${esc(app.name)}">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v11m0 0 4-4m-4 4-4-4M5 17v3h14v-3"/></svg><span>${esc(t("downloadLatest"))}</span>
            </a>
            <a class="source-button" href="https://github.com/magen-gillan/${encodeURIComponent(app.repo)}" target="_blank" rel="noreferrer">${esc(t("sourceCode"))} <span aria-hidden="true">↗</span></a>
            <button class="details-button" type="button" data-open-app="${esc(app.id)}">${esc(t("details"))} <span aria-hidden="true">＋</span></button>
            <span class="release-file">${esc(file)}</span>
          </div>
        </div>
      </article>`;
    }).join("");
    observeReveals(grid);
  }

  function formatCount(value) {
    return new Intl.NumberFormat(state.lang === "ar" ? "ar" : "en").format(Math.max(0, Number(value) || 0));
  }
  function renderDownloadStats() {
    const grid = $("#downloadStatsGrid");
    if (!grid) return;
    const records = appList.map((app) => state.downloadStats[app.id]);
    const complete = records.length > 0 && records.every((item) => Number.isFinite(item?.totalDownloads));
    const total = $("#downloadStatsTotal");
    if (total) total.textContent = complete ? formatCount(records.reduce((sum, item) => sum + item.totalDownloads, 0)) : "—";
    const status = $("#downloadStatsStatus");
    if (status) {
      const sources = records.map((item) => item?.source || "loading");
      const key = sources.every((source) => source === "live") ? "statsLive"
        : sources.some((source) => source === "loading") ? "statsChecking"
        : sources.some((source) => source === "live") ? "statsPartial"
        : sources.some((source) => source === "saved") ? "statsSaved" : "statsUnavailable";
      status.textContent = t(key);
      status.classList.toggle("is-live", key === "statsLive");
      status.classList.toggle("is-fallback", key === "statsSaved" || key === "statsPartial");
    }
    grid.innerHTML = appList.map((app, index) => {
      const stats = state.downloadStats[app.id] || { source: "loading" };
      const hasCount = Number.isFinite(stats.totalDownloads);
      const statusText = stats.source === "live" ? t("statsLive") : stats.source === "saved" ? t("statsSaved") : stats.source === "error" ? t("statsUnavailable") : t("statsChecking");
      const statusClass = stats.source === "live" ? "is-live" : stats.source === "saved" || stats.source === "error" ? "is-fallback" : "";
      const meta = hasCount
        ? (state.lang === "ar" ? `${formatCount(stats.apkAssetCount)} ملف APK · ${formatCount(stats.releaseCount)} إصدار عام` : `${formatCount(stats.apkAssetCount)} APK assets · ${formatCount(stats.releaseCount)} public releases`)
        : t(stats.source === "error" ? "statsNoData" : "statsChecking");
      const repoUrl = `https://github.com/magen-gillan/${encodeURIComponent(app.repo)}`;
      return `<article class="download-stat-card reveal" style="--app-accent:${esc(app.accent)}">
        <div class="download-stat-top"><span class="mono-label">${t("appNumber")} / 0${index + 1}</span><span class="download-stat-source ${statusClass}">${esc(statusText)}</span></div>
        <h3>${esc(app.name)}</h3>
        <div class="download-stat-value" aria-label="${esc(hasCount ? formatCount(stats.totalDownloads) : t("statsNoData"))}">${esc(hasCount ? formatCount(stats.totalDownloads) : "—")}</div>
        <p class="download-stat-label">${esc(t("statsDownloadLabel"))}</p>
        <div class="download-stat-meta">${esc(meta)}</div>
        <a class="download-stat-repo" href="${esc(repoUrl)}" target="_blank" rel="noreferrer">${esc(t("statsOpenRepo"))} <span aria-hidden="true">↗</span></a>
      </article>`;
    }).join("");
    observeReveals(grid);
  }

  function renderDialog(app) {
    const rel = currentRelease(app);
    const features = app.features[state.lang].map((item) => `<li>${esc(item)}</li>`).join("");
    const content = $("#dialogContent");
    content.innerHTML = `<span class="dialog-topline">${esc(app.category[state.lang])} · ${esc(rel.tag_name || app.versionFallback)}</span>
      <h2 class="dialog-title" id="dialogTitle">${esc(app.name)}</h2>
      <p class="dialog-description">${esc(app.description[state.lang])}</p>
      <div class="dialog-columns"><div><span class="dialog-features-title">${esc(t("detailHighlights"))}</span><ul class="dialog-feature-list">${features}</ul></div>
        <div class="dialog-media"><img src="${esc(app.mediaPath)}" alt="${esc(app.mediaAlt[state.lang])}"><span>${esc(t("screenshotsPendingLong"))}</span></div></div>
      <div class="dialog-stack">${esc(t("techLabel"))} · ${esc(app.stack)}</div>
      <div class="dialog-actions"><a class="download-button" href="${esc(secureHttpsUrl(rel.asset?.browser_download_url || app.apkFallback, app.apkFallback))}" target="_blank" rel="noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v11m0 0 4-4m-4 4-4-4M5 17v3h14v-3"/></svg>${esc(t("downloadLatest"))}</a><a class="source-button" href="https://github.com/magen-gillan/${encodeURIComponent(app.repo)}" target="_blank" rel="noreferrer">${esc(t("sourceCode"))} ↗</a><a class="source-button" href="${esc(secureHttpsUrl(rel.html_url, app.releaseFallback))}" target="_blank" rel="noreferrer">${esc(t("allReleases"))} ↗</a></div>`;
  }

  function openDetails(appId) {
    const app = appList.find((item) => item.id === appId);
    if (!app) return;
    state.dialogId = appId;
    renderDialog(app);
    const dialog = $("#appDialog");
    if (!dialog.open) dialog.showModal();
  }

  async function fetchJson(url) {
    const response = await fetch(url, { headers: { Accept: "application/vnd.github+json" }, mode: "cors" });
    if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
    return response.json();
  }
  function selectApk(assets) {
    const apks = (assets || []).filter((asset) => /\.apk$/i.test(asset.name || "") && !/\.sha256$/i.test(asset.name || ""));
    return apks.find((asset) => /arm64-v8a/i.test(asset.name) && !/^latest\.apk$/i.test(asset.name))
      || apks.find((asset) => /arm64/i.test(asset.name) && !/^latest\.apk$/i.test(asset.name))
      || apks.find((asset) => /^latest\.apk$/i.test(asset.name))
      || apks[0] || null;
  }
  async function fetchAllReleases(app) {
    const releases = [];
    for (let page = 1; page <= 10; page += 1) {
      const batch = await fetchJson(`https://api.github.com/repos/magen-gillan/${encodeURIComponent(app.repo)}/releases?per_page=100&page=${page}`);
      if (!Array.isArray(batch)) throw new Error(`Unexpected releases response for ${app.repo}`);
      releases.push(...batch);
      if (batch.length < 100) return releases;
    }
  }
  async function loadRepositoryData(app) {
    const freshRelease = readAppCache(app.id, "release");
    const freshStats = readAppCache(app.id, "downloads");
    const savedRelease = freshRelease || readAnyAppCache(app.id, "release");
    const savedStats = freshStats || readAnyAppCache(app.id, "downloads");
    if (savedRelease) state.releases[app.id] = savedRelease;
    state.downloadStats[app.id] = savedStats ? { ...savedStats, source: "saved" } : { source: "loading" };
    renderApps();
    renderDownloadStats();
    if (freshRelease && freshStats) { state.releaseCacheHits += 1; return; }
    try {
      const releases = await fetchAllReleases(app);
      const published = releases.filter((release) => !release.draft);
      // Download stats are computed independently: a release without an APK
      // must not discard counts that are perfectly calculable.
      let totalDownloads = 0;
      let apkAssetCount = 0;
      for (const release of published) {
        for (const releaseAsset of release.assets || []) {
          if (/\.apk$/i.test(releaseAsset.name || "")) {
            apkAssetCount += 1;
            const count = Number(releaseAsset.download_count);
            if (Number.isFinite(count) && count > 0) totalDownloads += count;
          }
        }
      }
      const statsData = { totalDownloads, apkAssetCount, releaseCount: published.length };
      state.downloadStats[app.id] = { ...statsData, source: "live" };
      setAppCache(app.id, "downloads", statsData);
      const latest = published.find((release) => !release.prerelease) || published[0];
      const asset = latest && selectApk(latest.assets);
      if (latest && asset) {
        const releaseData = {
          tag_name: latest.tag_name || app.versionFallback,
          html_url: latest.html_url || app.releaseFallback,
          published_at: latest.published_at || "",
          asset: { name: asset.name, browser_download_url: asset.browser_download_url }
        };
        state.releases[app.id] = releaseData;
        setAppCache(app.id, "release", releaseData);
      }
      renderApps();
      renderDownloadStats();
      if (state.dialogId === app.id) renderDialog(app);
    } catch (error) {
      if (!state.downloadStats[app.id] || state.downloadStats[app.id].source === "loading") state.downloadStats[app.id] = { source: "error" };
      renderDownloadStats();
      throw error;
    }
  }
  function paintReleaseStatus() {
    const status = $("#releaseStatus");
    if (!status || state.releaseFailures === null) return;
    const key = state.releaseFailures > 0 ? "releaseFallback"
      : appList.length > 0 && state.releaseCacheHits >= appList.length ? "releaseSaved"
      : "releaseLive";
    status.textContent = t(key);
    status.classList.toggle("is-live", key === "releaseLive");
    status.classList.toggle("is-fallback", key !== "releaseLive");
    status.title = state.releaseFailures ? t("apiUnavailable") : "";
  }
  async function loadGitHubData() {
    const results = await Promise.allSettled(appList.map((app) => loadRepositoryData(app)));
    state.releaseFailures = results.filter((item) => item.status === "rejected").length;
    paintReleaseStatus();
  }

  function applyLanguage(lang, persist = true) {
    state.lang = lang === "ar" ? "ar" : "en";
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
    $$("[data-i18n]").forEach((node) => {
      const value = t(node.dataset.i18n);
      if (value) node.textContent = value;
    });
    paintReleaseStatus();
    const languageButton = $("#languageToggle");
    if (languageButton) { languageButton.innerHTML = `${esc(t("languageSwitch"))} <span aria-hidden="true">↗</span>`; languageButton.setAttribute("aria-label", t("languageAria")); }
    const themeButton = $("#modeToggle");
    if (themeButton) { themeButton.setAttribute("aria-label", state.theme === "dark" ? t("themeLight") : t("themeDark")); themeButton.title = themeButton.getAttribute("aria-label"); }
    const menu = $("#menuToggle");
    if (menu) menu.setAttribute("aria-label", menu.getAttribute("aria-expanded") === "true" ? t("menuClose") : t("menuOpen"));
    const close = $("#dialogClose");
    if (close) close.setAttribute("aria-label", t("closeDetails"));
    document.title = state.lang === "ar" ? "Magen Gillan — تطبيقات أندرويد مستقلة" : "Magen Gillan — Independent Android Apps";
    const desc = $("meta[name='description']");
    if (desc) desc.content = state.lang === "ar" ? "Magen Gillan — تطبيقات أندرويد مفيدة بعناية. تعرّف إلى أليشا وتطبيقات Magen Player وDownload وAudio وWallpaper." : "Magen Gillan — independent Android apps, thoughtfully built. Meet Alisha and explore Magen Player, Download, Audio and Wallpaper.";
    renderApps();
    renderDownloadStats();
    if (state.dialogId) { const app = appList.find((item) => item.id === state.dialogId); if (app) renderDialog(app); }
    initTagline();
    if (persist) { try { localStorage.setItem("magen-lang", state.lang); } catch { /* ignore unavailable storage */ } }
  }

  let taglineObserver = null;
  function initTagline() {
    const el = $("[data-tagline]");
    if (!el) return;
    if (taglineObserver) { taglineObserver.disconnect(); taglineObserver = null; }
    const words = el.textContent.trim().split(/\s+/).filter(Boolean);
    el.innerHTML = words.map((w) => `<span class="tagline-word">${esc(w)}</span>`).join(" ");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) { el.classList.add("is-complete"); return; }
    const observer = new IntersectionObserver((entries, instance) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        el.querySelectorAll(".tagline-word").forEach((word, i) => { setTimeout(() => word.classList.add("is-active"), i * 60); });
        instance.unobserve(entry.target);
      });
    }, { threshold: .35 });
    taglineObserver = observer;
    observer.observe(el);
  }
  function applyTheme(theme, persist = true) {
    state.theme = theme === "light" ? "light" : "dark";
    document.body.classList.toggle("light", state.theme === "light");
    document.documentElement.style.colorScheme = state.theme;
    const button = $("#modeToggle");
    if (button) { button.setAttribute("aria-label", state.theme === "dark" ? t("themeLight") : t("themeDark")); button.title = button.getAttribute("aria-label"); }
    if (persist) { try { localStorage.setItem("magen-theme", state.theme); } catch { /* ignore unavailable storage */ } }
  }
  let revealObserver = null;
  function observeReveals(root = document) {
    const items = $$(".reveal:not([data-observed])", root);
    if (!items.length) return;
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach((item) => item.classList.add("is-visible")); return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver((entries, instance) => {
        entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); instance.unobserve(entry.target); } });
      }, { threshold: .08, rootMargin: "0px 0px -28px 0px" });
    }
    items.forEach((item, index) => { item.dataset.observed = "true"; item.style.transitionDelay = `${Math.min(index % 2, 1) * 80}ms`; revealObserver.observe(item); });
  }
  function initDepthField() {
    const stage = $("#depthFieldReact");
    if (!stage) return;
    // Vanilla rebuild of the original DepthField: a continuously rotating
    // depth cloud — 36 planes of the six site images on circular orbits,
    // counterclockwise, with scale/opacity driven by each plane's depth.
    const images = [
      "assets/magen-logo.svg",
      "public/assets/alisha-poster.webp",
      "public/assets/magen-audio.jpg",
      "public/assets/magen-download.jpg",
      "public/assets/magen-player.jpg",
      "public/assets/magen-wallpaper.jpg"
    ];
    const COUNT = 36;
    const ROTATION_SPEED = 11; // degrees per second, as in the original
    stage.innerHTML = "";
    let seed = 1234567;
    const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
    const planes = [];
    for (let i = 0; i < COUNT; i += 1) {
      const img = document.createElement("img");
      img.className = "depth-plane";
      img.src = images[i % images.length];
      img.alt = "";
      img.decoding = "async";
      if (i >= images.length) img.loading = "lazy";
      stage.appendChild(img);
      const orbit = rand();
      planes.push({
        el: img,
        angle: rand() * Math.PI * 2,
        radius: 0.16 + orbit * 0.38,
        depth: rand(),
        wobble: rand() * Math.PI * 2
      });
    }
    const sizePlanes = () => {
      const R = Math.min(stage.clientWidth, stage.clientHeight) || 300;
      planes.forEach((plane) => {
        plane.el.style.width = `${Math.max(26, R * 0.17 * (0.55 + plane.depth * 0.75)).toFixed(1)}px`;
      });
    };
    const layout = (rotation, time) => {
      const w = stage.clientWidth, h = stage.clientHeight;
      if (!w || !h) return;
      const cx = w / 2, cy = h / 2, R = Math.min(w, h);
      for (const plane of planes) {
        const a = plane.angle + rotation * (0.5 + plane.depth * 0.5);
        const drift = Math.sin(time / 2400 + plane.wobble) * 4;
        const x = cx + Math.cos(a) * plane.radius * R * 1.08;
        const y = cy + Math.sin(a) * plane.radius * R * 0.84 + drift;
        const scale = 0.6 + plane.depth * 0.65;
        plane.el.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${scale.toFixed(3)})`;
        plane.el.style.opacity = (0.3 + plane.depth * 0.7).toFixed(2);
        plane.el.style.zIndex = String(10 + Math.round(plane.depth * 60 + Math.sin(a) * 8));
      }
    };
    sizePlanes();
    window.addEventListener("resize", sizePlanes);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { layout(0.7, 0); return; }
    let rotation = 0, last = performance.now(), raf = null, running = false, onScreen = true;
    const frame = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      rotation -= dt * ROTATION_SPEED * Math.PI / 180; // counterclockwise
      layout(rotation, now);
      raf = running ? requestAnimationFrame(frame) : null;
    };
    const start = () => { if (running) return; running = true; last = performance.now(); raf = requestAnimationFrame(frame); };
    const stop = () => { running = false; if (raf) cancelAnimationFrame(raf); raf = null; };
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        onScreen = entries[0].isIntersecting;
        if (onScreen && !document.hidden) start(); else stop();
      }, { threshold: 0.05 }).observe(stage);
    } else start();
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stop(); else if (onScreen) start();
    });
  }
  function detectBrowserLanguage() {
    const languages = [navigator.language, ...(Array.isArray(navigator.languages) ? navigator.languages : [])].filter(Boolean);
    const preferred = languages.find((language) => /^(ar|en)(?:[-_]|$)/i.test(language));
    return preferred && /^ar(?:[-_]|$)/i.test(preferred) ? "ar" : "en";
  }
  function initialLanguage() {
    const early = window.MAGEN_INITIAL_LANGUAGE;
    if (early === "ar" || early === "en") return early;
    try {
      const saved = localStorage.getItem("magen-lang");
      if (saved === "ar" || saved === "en") return saved;
    } catch { /* browser storage may be unavailable */ }
    return detectBrowserLanguage();
  }

  function init() {
    document.documentElement.classList.add("has-motion");
    state.lang = initialLanguage();
    try { state.theme = localStorage.getItem("magen-theme") || "dark"; } catch { state.theme = "dark"; }
    applyTheme(state.theme, false);
    applyLanguage(state.lang, false);
    renderApps();
    renderDownloadStats();
    observeReveals();
    initDepthField();
    $("#yearNow").textContent = String(new Date().getFullYear());
    $("#languageToggle").addEventListener("click", () => applyLanguage(state.lang === "en" ? "ar" : "en"));
    $("#modeToggle").addEventListener("click", () => applyTheme(state.theme === "dark" ? "light" : "dark"));
    $("#menuToggle").addEventListener("click", (event) => {
      const button = event.currentTarget;
      const open = button.getAttribute("aria-expanded") !== "true";
      button.setAttribute("aria-expanded", String(open));
      button.setAttribute("aria-label", open ? t("menuClose") : t("menuOpen"));
      $("#primaryNav").classList.toggle("is-open", open);
    });
    $$("#primaryNav a").forEach((link) => link.addEventListener("click", () => {
      $("#primaryNav").classList.remove("is-open");
      $("#menuToggle").setAttribute("aria-expanded", "false");
      $("#menuToggle").setAttribute("aria-label", t("menuOpen"));
    }));
    $("#appsGrid").addEventListener("click", (event) => {
      const button = event.target.closest("[data-open-app]");
      if (button) openDetails(button.dataset.openApp);
    });
    $("#dialogClose").addEventListener("click", () => $("#appDialog").close());
    $("#appDialog").addEventListener("click", (event) => { if (event.target === event.currentTarget) event.currentTarget.close(); });
    loadGitHubData();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true }); else init();
})();
