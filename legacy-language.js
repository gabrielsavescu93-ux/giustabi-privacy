(() => {
  const languagePages = new Set(["ro", "en", "fr", "es", "it", "de", "pl"]);

  function openLanguagePage() {
    const language = window.location.hash.slice(1).toLowerCase();
    if (languagePages.has(language)) {
      window.location.replace(new URL("./" + language + "/", window.location.href).href);
    }
  }

  window.addEventListener("hashchange", openLanguagePage);
  openLanguagePage();
})();