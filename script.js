(() => {
  "use strict";

  // Dynamic copyright year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Toast helper
  const toast = document.getElementById("toast");
  let toastTimer;
  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  };

  // Clipboard fallback (works on older in-app browsers too)
  const copyLink = async (url) => {
    try {
      await navigator.clipboard.writeText(url);
      return true;
    } catch (_) {
      const input = document.createElement("textarea");
      input.value = url;
      input.setAttribute("readonly", "");
      input.style.cssText = "position:fixed;opacity:0;";
      document.body.appendChild(input);
      input.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch (_) { /* ignore */ }
      input.remove();
      return ok;
    }
  };

  // Share page
  const shareBtn = document.getElementById("shareBtn");
  if (shareBtn) {
    shareBtn.addEventListener("click", async () => {
      const data = {
        title: "Ali Baba Distribution – Librairie",
        text: "Ali Baba Distribution – Librairie, Cité Ibn Khaldoun, Tunis",
        url: window.location.href
      };

      if (navigator.share) {
        try {
          await navigator.share(data);
          return;
        } catch (err) {
          if (err && err.name === "AbortError") return; // user cancelled
        }
      }

      const ok = await copyLink(data.url);
      showToast(ok ? "Lien copié" : "Copie impossible, copiez le lien manuellement");
    });
  }

  // Save contact (vCard)
  const saveBtn = document.getElementById("saveBtn");
  if (saveBtn) {
    saveBtn.addEventListener("click", () => {
      const vcard = [
        "BEGIN:VCARD",
        "VERSION:3.0",
        "FN:Ali Baba Distribution",
        "ORG:Ali Baba Distribution",
        "TITLE:Librairie",
        "TEL;TYPE=WORK,VOICE:+21625787546",
        "EMAIL;TYPE=WORK:libnesrine@gmail.com",
        "ADR;TYPE=WORK:;;1\\, Rue 9590 – Cité Ibn Khaldoun;Tunis;;;Tunisie",
        "URL:https://www.instagram.com/libalibaba5/",
        "END:VCARD"
      ].join("\r\n");

      try {
        const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "ali-baba-distribution.vcf";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 2000);
        showToast("Fiche de contact téléchargée");
      } catch (_) {
        showToast("Téléchargement impossible sur ce navigateur");
      }
    });
  }
})();
