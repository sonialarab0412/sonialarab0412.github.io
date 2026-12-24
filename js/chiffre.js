// Démo de la page d'accueil : on dessine, le réseau lit. Le calcul est dans reseau.js.
{
  const ecran = document.getElementById("dessin"), e = ecran.getContext("2d"), schema = document.getElementById("schema"), dit = document.getElementById("lu");
  const brouillon = Object.assign(document.createElement("canvas"), { width: 280, height: 280 });
  const c = brouillon.getContext("2d", { willReadFrequently: true });
  const exemples = EXEMPLES.map(t => Float32Array.from(atob(t), x => x.charCodeAt(0) / 255)), [couche1, couche2] = NEURONES;
  let montre = exemples[3], suivant = 5, neuf = true, avant = null, attente = false;

  // Le schéma : 14 et 10 neurones choisis dans les deux couches cachées, puis les 10 réponses possibles.
  const svg = (nom, a, dans = schema) => { const n = document.createElementNS("http://www.w3.org/2000/svg", nom); for (const k in a) n.setAttribute(k, a[k]); return dans.appendChild(n); };
  const y = (k, n, pas) => 170 + (k - (n - 1) / 2) * pas, X = [0, 84, 214, 344];
  const entree = couche1.map((_, i) => svg("line", { x1: X[0], y1: y(i, 14, 9), x2: X[1], y2: y(i, 14, 23) }));
  const milieu = couche1.map((_, i) => couche2.map((_, j) => svg("line", { x1: X[1], y1: y(i, 14, 23), x2: X[2], y2: y(j, 10, 30) })));
  const fin = couche2.map((_, i) => EXEMPLES.map((_, j) => svg("line", { x1: X[2], y1: y(i, 10, 30), x2: X[3], y2: y(j, 10, 32) })));
  const ronds1 = couche1.map((_, i) => svg("circle", { cx: X[1], cy: y(i, 14, 23), r: 3 }));
  const ronds2 = couche2.map((_, i) => svg("circle", { cx: X[2], cy: y(i, 10, 30), r: 3 }));
  const sorties = EXEMPLES.map((_, j) => {
    const g = svg("g", { class: "sortie" }), Y = y(j, 10, 32);
    svg("circle", { cx: X[3], cy: Y, r: 4.5 }, g);
    svg("text", { x: X[3] + 16, y: Y + 5 }, g).textContent = j;
    return { g, barre: svg("rect", { x: X[3] + 36, y: Y - 3, width: 0, height: 6, rx: 1 }, g), Y };
  });

  function lire(image) {
    const [, a1, a2, p] = predire(image), W1 = COUCHES[1].W, W2 = COUCHES[2].W, mieux = p.indexOf(Math.max(...p)), vide = !image.some(v => v);
    const m1 = Math.max(...couche1.map(i => a1[i]), 1e-6), m2 = Math.max(...couche2.map(i => a2[i]), 1e-6);
    const f1 = couche1.map(i => couche2.map(j => Math.abs(a1[i] * W1[i * 64 + j]))), f2 = couche2.map(i => p.map((_, j) => a2[i] * W2[i * 10 + j]));
    const g1 = Math.max(...f1.flat(), 1e-6), g2 = Math.max(...f2.flat().map(Math.abs), 1e-6);
    couche1.forEach((n, i) => {
      entree[i].style.opacity = vide ? .08 : .08 + .35 * a1[n] / m1;
      ronds1[i].style.r = (2.5 + (vide ? 0 : 3 * a1[n] / m1)) + "px";
      couche2.forEach((_, j) => milieu[i][j].style.opacity = vide ? .05 : .03 + .5 * f1[i][j] / g1);
    });
    couche2.forEach((n, i) => {
      ronds2[i].style.r = (2.5 + (vide ? 0 : 3 * a2[n] / m2)) + "px";
      p.forEach((_, j) => {
        const oui = !vide && j === mieux && f2[i][j] > 0;
        fin[i][j].classList.toggle("gagnant", oui);
        fin[i][j].style.opacity = vide ? .05 : oui ? .25 + .75 * f2[i][j] / g2 : .03 + .2 * Math.abs(f2[i][j]) / g2;
      });
    });
    sorties.forEach(({ g, barre }, j) => {
      g.classList.toggle("oui", !vide && j === mieux);
      barre.style.width = (vide ? 0 : 70 * p[j]) + "px";
    });
    dit.textContent = vide ? "" : dit.dataset.phrase.replace("#", mieux).replace("%%", Math.round(p[mieux] * 100));
  }

  // On affiche le dessin comme le réseau le voit : 28 x 28 pixels.
  function peindre() {
    const t = ecran.width / 28;
    e.clearRect(0, 0, ecran.width, ecran.height);
    e.fillStyle = getComputedStyle(ecran).color;
    montre.forEach((v, i) => { if (v > .06) { e.globalAlpha = Math.min(v, 1); e.fillRect((i % 28) * t + 1, Math.floor(i / 28) * t + 1, t - 2, t - 2); } });
    e.globalAlpha = 1;
  }
  function reduire() {
    const a = c.getImageData(0, 0, 280, 280).data, r = new Float32Array(784);
    for (let y = 0; y < 280; y += 2) for (let x = 0; x < 280; x += 2) r[(y / 10 | 0) * 28 + (x / 10 | 0)] += a[(y * 280 + x) * 4 + 3] / 6375;
    return r;
  }
  function trait(ev) {
    const r = ecran.getBoundingClientRect(), p = [(ev.clientX - r.left) * 280 / r.width, (ev.clientY - r.top) * 280 / r.height];
    c.lineWidth = 22; c.lineCap = c.lineJoin = "round";
    c.beginPath(); c.moveTo(...(avant || p)); c.lineTo(...p); c.stroke();
    avant = p;
    if (!attente) { attente = true; requestAnimationFrame(() => { attente = false; montre = reduire(); peindre(); lire(preparer(c)); }); }
  }
  const vider = () => { c.clearRect(0, 0, 280, 280); montre = new Float32Array(784); peindre(); lire(montre); };

  ecran.addEventListener("pointerdown", ev => { if (neuf) { vider(); neuf = false; } ecran.setPointerCapture(ev.pointerId); avant = null; trait(ev); });
  ecran.addEventListener("pointermove", ev => { if (ev.buttons && avant) trait(ev); });
  ecran.addEventListener("pointerup", () => { avant = null; });
  document.getElementById("effacer").addEventListener("click", () => { neuf = false; vider(); });
  document.getElementById("exemple").addEventListener("click", () => { neuf = true; montre = exemples[suivant]; suivant = (suivant + 7) % 10; peindre(); lire(montre); });
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", peindre);
  peindre(); lire(montre);
}
