// Bouton clair / sombre et bouton pour copier l'adresse.
document.getElementById("theme").addEventListener("click", () => {
  const theme = document.documentElement.dataset.theme === "sombre" ? "clair" : "sombre";
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem("theme", theme); } catch { /* le choix ne sera pas gardé */ }
  dispatchEvent(new Event("theme"));
});
document.getElementById("copier").addEventListener("click", async ev => {
  const b = ev.currentTarget, texte = b.textContent;
  try { await navigator.clipboard.writeText("sonia.larab@outlook.fr"); b.textContent = b.dataset.fait; setTimeout(() => { b.textContent = texte; }, 1600); } catch { location.href = "mailto:sonia.larab@outlook.fr"; }
});
