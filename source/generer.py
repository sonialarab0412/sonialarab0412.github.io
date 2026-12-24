"""Fabrique index.html (français) et en/index.html (anglais) à partir de source/page.html.

Dans page.html, chaque texte est écrit [[français||anglais]]. Après une modification : python source/generer.py
"""
import hashlib
import re
from pathlib import Path

ICI = Path(__file__).parent
SITE = ICI.parent

# Nombre de candidatures et de places, France entière (données ouvertes du ministère)
ANNEES, CANDIDATURES, PLACES = [2024, 2025, 2026], [121053, 160997, 204913], [6150, 6136, 6368]


def courbe():
    x = [14, 150, 286]
    y = lambda v, base: 226 - (100 * v / base - 100) * 2.6
    traces = ""
    for classe, valeurs, mot in (("c", CANDIDATURES, "[[candidatures||applications]]"), ("p", PLACES, "[[places||places]]")):
        pts = [(a, y(v, valeurs[0])) for a, v in zip(x, valeurs)]
        plus, fin = round(100 * valeurs[-1] / valeurs[0] - 100), pts[-1][1]
        traces += f'<path class="{classe}" d="M' + " L".join(f"{a} {b:.1f}" for a, b in pts) + '"/>'
        traces += f'<text class="fort{" bleu" if classe == "c" else ""}" x="300" y="{fin + 2:.1f}">[[+{plus} %||+{plus}%]]</text><text x="300" y="{fin + 19:.1f}">{mot}</text>'
    annees = "".join(f'<text x="{a}" y="276" text-anchor="{"start" if a == 14 else "middle"}">{n}</text>' for a, n in zip(x, ANNEES))
    return f'<svg class="courbe" viewBox="0 0 410 284" role="img" aria-label="[[De 2024 à 2026, les candidatures passent de 121 053 à 204 913 et les places de 6 150 à 6 368||From 2024 to 2026, applications went from 121,053 to 204,913 and places from 6,150 to 6,368]]"><line class="axe" x1="14" x2="286" y1="252" y2="252"/>{traces}{annees}</svg>'


# (langue, niveau européen, explication)
LANGUES = [
    ("[[Kabyle||Kabyle]]", "C2", "[[Maîtrise||Mastery]]"), ("[[Arabe||Arabic]]", "C2", "[[Maîtrise||Mastery]]"),
    ("[[Français||French]]", "C1", "[[Courant||Fluent]]"), ("[[Anglais||English]]", "C1", "[[Courant||Fluent]]"), ("[[Turc||Turkish]]", "B1", "[[Intermédiaire||Intermediate]]"),
]
# (titre, organisme, date, lien du certificat)
CERTIFICATS = [
    ("AI Foundations", "OpenAI", "[[décembre 2026||December 2026]]", "https://oaiacademy.credential.net/62ce2f90-4806-407e-99fd-e03856a6733d"),
    ("HTML5 et CSS3 : La Formation Complète", "Udemy", "[[juillet 2024||July 2024]]", "https://www.udemy.com/certificate/UC-462244a8-190e-4d2f-910f-4992d0303ba1/"),
    ("Website Creation: Start learning from the beginning", "Udemy", "[[juillet 2024||July 2024]]", "https://www.udemy.com/certificate/UC-02b5b556-ed9b-459d-b772-28ed370ae01d/"),
    ("Programming with Python", "BrainerX", "[[juin 2024||June 2024]]", "@@certificats/brainerx-python.pdf"),
    ("Computer science basics", "BrainerX", "[[septembre 2023||September 2023]]", "@@certificats/brainerx-informatique.pdf"),
]
NIVEAUX = ["A1", "A2", "B1", "B2", "C1", "C2"]


def langues():
    barre = lambda niveau: "".join(f'<i{" class=oui" if NIVEAUX.index(n) <= NIVEAUX.index(niveau) else ""}></i>' for n in NIVEAUX)
    return "".join(f'<li><h3>{nom}</h3><div class="barre" aria-hidden="true">{barre(n)}</div><p><b>{n}</b> {mot}</p></li>' for nom, n, mot in LANGUES)


def certificats():
    return "".join(
        f'<li><div><h3>{titre}</h3><p class="gris">{qui}</p></div><span class="mono">{date}</span><a href="{lien}">[[Voir le certificat||View certificate]]</a></li>'
        for titre, qui, date, lien in CERTIFICATS)


page = (ICI / "page.html").read_text(encoding="utf-8")
for marque, fichier in (("RATES", "rates.html"), ("RESTAURANT", "restaurant.html")):
    f = ICI / fichier
    page = page.replace(f"<!--{marque}-->", f.read_text(encoding="utf-8").strip() if f.exists() else "")
logo = (SITE / "images/logo.svg").read_text(encoding="utf-8").strip().replace('xmlns="http://www.w3.org/2000/svg" ', 'width="30" height="30" aria-hidden="true" ').replace("#111", "var(--encre)").replace("#fff", "var(--fond)")
page = page.replace("<!--LOGO-->", logo).replace("<!--COURBE-->", courbe()).replace("<!--LANGUES-->", langues()).replace("<!--CERTIFICATS-->", certificats())
page = page.replace("<!--GRILLE-->", re.sub(r"<style>.*?</style>", "", (SITE / "images/mots-croises.svg").read_text(encoding="utf-8")).replace("<svg", '<svg class="grille"', 1))


def version(m):
    """Ajoute l'empreinte du fichier à son adresse : le navigateur recharge ce qui a changé."""
    return f'{m[1]}?v={hashlib.md5((SITE / m[1][2:]).read_bytes()).hexdigest()[:8]}"'


page = re.sub(r'(@@(?:style\.css|js/[\w-]+\.js|images/[\w-]+\.\w+))(?:\?v=\w+)?"', version, page)

for langue, racine, sortie in ((1, "", "index.html"), (2, "../", "en/index.html")):
    # Apostrophes courbes, et espaces insécables devant la ponctuation française
    texte = re.sub(r"\[\[(.*?)\|\|(.*?)\]\]", lambda m: re.sub(r" ([%:;?!])", "\u00a0\\1", m[langue].replace("'", "’")), page, flags=re.S)
    texte = texte.replace("@@", racine).replace('href=""', 'href="./"')
    (SITE / sortie).parent.mkdir(exist_ok=True)
    (SITE / sortie).write_text(texte, encoding="utf-8")
print("index.html et en/index.html sont à jour")
