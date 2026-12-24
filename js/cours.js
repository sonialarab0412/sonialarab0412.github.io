// Recherche BM25 dans les 51 passages de cours : la même que recherche.py, réécrite pour le navigateur.
const VIDES = new Set("a au aux avec c ce ces cet cette comment d dans de des du elle en est et eu il ils j je l la le les leur lui m ma mais me mes mon n ne nos nous on ont ou par pas peut plus pour pourquoi qu quand que quel quelle quelles quels qui quoi s sa se ses si son sont sur t ta te tes ton tu un une vos vous y faire fait sert".split(" "));
const mots = t => (t.toLowerCase().normalize("NFD").replace(/\p{Mn}/gu, "").match(/[a-z0-9]+/g) || []).filter(m => !VIDES.has(m)).map(m => m.length > 3 ? m.replace(/(es|s|x|e)$/, "") : m);
const DOCS = PASSAGES.map(([, titre, texte]) => { const n = new Map(); mots(titre + " " + texte).forEach(m => n.set(m, (n.get(m) || 0) + 1)); return n; });
const TAILLES = DOCS.map(d => [...d.values()].reduce((a, b) => a + b, 0)), MOYENNE = TAILLES.reduce((a, b) => a + b, 0) / DOCS.length;

function classer(question) {
  const q = mots(question), idf = m => { const df = DOCS.filter(d => d.has(m)).length; return Math.log(1 + (DOCS.length - df + .5) / (df + .5)); };
  const scores = DOCS.map((d, i) => q.reduce((s, m) => s + (d.has(m) ? idf(m) * d.get(m) * 2.5 / (d.get(m) + 1.5 * (.25 + .75 * TAILLES[i] / MOYENNE)) : 0), 0));
  return scores.map((s, i) => [s, i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]);
}

if (typeof document !== "undefined") {
  const sortie = document.getElementById("reponse"), champ = document.getElementById("question");
  const el = (nom, texte, classe) => { const n = document.createElement(nom); if (texte) n.textContent = texte; if (classe) n.className = classe; return n; };
  const nom = f => f.replace(".md", "").replaceAll("_", " ").replace("donnees", "données").replace("genie", "génie").replace("probabilites", "probabilités").replace("reseaux", "réseaux").replace("systemes", "systèmes").replace(/^./, l => l.toUpperCase());
  function chercher(q) {
    const rang = classer(q), cherches = new Set(mots(q));
    if (!rang[0][0]) return sortie.replaceChildren(el("p", sortie.dataset.rien, "suite"));
    const [source, titre, texte] = PASSAGES[rang[0][1]], bloc = el("div", "", "trouve"), p = el("p");
    bloc.append(el("div", nom(source) + ", " + titre, "mono"), p);
    texte.split(/([\p{L}\p{N}]+)/u).forEach(m => p.append(cherches.size && mots(m).some(x => cherches.has(x)) ? el("mark", m) : m));
    const autres = rang.slice(1, 3).filter(r => r[0]).map(r => PASSAGES[r[1]][1]);
    if (autres.length) bloc.append(el("p", sortie.dataset.suite + " " + autres.join(", "), "suite"));
    sortie.replaceChildren(bloc);
  }
  document.getElementById("cours").addEventListener("submit", ev => { ev.preventDefault(); chercher(champ.value); });
  document.querySelectorAll(".idees button").forEach(b => b.addEventListener("click", () => { champ.value = b.textContent; chercher(b.textContent); }));
  chercher(champ.value);
}
