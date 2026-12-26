(function () {
  var STORAGE_KEY = "page-width";
  var WIDE = "wide";
  var NARROW = "narrow";

  function isPostPage() {
    return !!document.querySelector("article.page.single");
  }

  function readStored() {
    try {
      return localStorage.getItem(STORAGE_KEY) === WIDE ? WIDE : NARROW;
    } catch (e) {
      return NARROW;
    }
  }

  function isWide() {
    return document.documentElement.getAttribute("data-page-width") === WIDE;
  }

  function apply(mode) {
    if (mode === WIDE) {
      document.documentElement.setAttribute("data-page-width", WIDE);
    } else {
      document.documentElement.removeAttribute("data-page-width");
    }
    try {
      localStorage.setItem(STORAGE_KEY, mode === WIDE ? WIDE : NARROW);
    } catch (e) {}
    syncButtons();
    syncToc();
  }

  function labelFor(wide) {
    return wide ? "窄屏" : "宽屏";
  }

  function titleFor(wide) {
    return wide ? "切换到窄页面" : "切换到宽页面";
  }

  function syncButtons() {
    var wide = isWide();
    document.querySelectorAll(".page-width-switch").forEach(function (btn) {
      btn.textContent = labelFor(wide);
      btn.setAttribute("title", titleFor(wide));
      btn.setAttribute("aria-label", titleFor(wide));
      btn.setAttribute("aria-pressed", wide ? "true" : "false");
    });
  }

  function syncToc() {
    var tocStatic = document.getElementById("toc-static");
    if (!tocStatic) return;
    if (isWide()) {
      tocStatic.setAttribute("data-kept", "true");
    } else if (tocStatic.getAttribute("data-kept-original") !== "true") {
      tocStatic.setAttribute("data-kept", "");
    }
  }

  function makeButton(extraClass) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "menu-item page-width-switch" + (extraClass ? " " + extraClass : "");
    btn.addEventListener("click", function () {
      apply(isWide() ? NARROW : WIDE);
    });
    return btn;
  }

  function insertButtons() {
    if (!isPostPage()) return;
    if (document.querySelector(".page-width-switch")) {
      syncButtons();
      return;
    }

    var desktopTheme = document.querySelector("#header-desktop .theme-switch, #header-desktop .theme-select");
    if (desktopTheme && desktopTheme.parentNode) {
      desktopTheme.parentNode.insertBefore(makeButton(""), desktopTheme);
    }

    var mobileTheme = document.querySelector("#header-mobile .theme-switch, #header-mobile .theme-select");
    if (mobileTheme && mobileTheme.parentNode) {
      mobileTheme.parentNode.insertBefore(makeButton("tw:w-full"), mobileTheme);
    }

    syncButtons();
  }

  var tocStatic = document.getElementById("toc-static");
  if (tocStatic) {
    tocStatic.setAttribute(
      "data-kept-original",
      tocStatic.getAttribute("data-kept") === "true" ? "true" : "false"
    );
  }

  apply(readStored());
  insertButtons();
})();
