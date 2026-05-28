# MUTAB — Site vitrine

Site web une page de la **Mutuelle des Artistes Bamena (MUTAB)**.
Statique (HTML/CSS/JS, sans framework), pensé pour le **faible débit**, l'**accessibilité**
et un **déploiement gratuit** immédiat.

> Slogan : *« Unis pour la culture, le soutien et l'excellence artistique. »*

---

## 1. Arborescence

```
mutab/
├── index.html              ← la page (structure + contenu)
├── assets/
│   ├── css/style.css        ← tout le style (palette, mise en page, animations)
│   ├── js/main.js           ← interactions (menu, scroll, formulaire WhatsApp)
│   └── img/
│       ├── logo-mark.svg        ← le logo seul, traits FONCÉS (pour fonds clairs)
│       ├── logo-mark-light.svg  ← le logo seul, traits CRÈME (pour fonds sombres)
│       ├── logo-horizontal.svg  ← logo + nom (pour documents/impression)
│       ├── favicon.svg          ← icône onglet / application
│       ├── apple-touch-icon.png ← icône iOS (180px)
│       ├── icon-192.png / icon-512.png ← icônes PWA
│       ├── og-image.png         ← image de partage réseaux sociaux (1200×630)
│       ├── og-image.svg         ← source de l'image de partage
│       └── kente.svg            ← frise décorative (losanges)
├── site.webmanifest        ← métadonnées application (PWA)
├── robots.txt              ← référencement
├── netlify.toml            ← config de déploiement Netlify (cache + sécurité)
└── mutab-logo.jpg          ← ANCIEN logo (référence ; non utilisé par le site)
```

---

## 2. Lancer en local

Aucune installation. Dans le dossier du projet :

```bash
python3 -m http.server 4173
```

Puis ouvrir <http://localhost:4173>. (ou `npx serve` si vous préférez Node.)

---

## 3. Personnaliser (les seules choses à changer)

| Quoi | Où | Comment |
|------|----|---------|
| **Numéro WhatsApp** | `assets/js/main.js` | Variable `CONFIG.whatsapp`. Format international **sans `+` ni espaces** : ex. `2376XXXXXXXX`. |
| **Téléphone affiché** | `index.html` (section `#contact`) | Texte du lien + attribut `href="tel:+237..."`. |
| **E-mail** | `index.html` (section `#contact`) | `href="mailto:..."`. |
| **Localisation** | `index.html` (section `#contact`) | Texte de la carte « Localisation ». |
| **Textes / sections** | `index.html` | Modifier directement le contenu entre les balises. |
| **Couleurs** | `assets/css/style.css` | Bloc `:root { --gold / --red / --green / --ink / --cream ... }`. |
| **Image de partage** | voir §5 | Regénérer `og-image.png` après modification. |

Le formulaire d'adhésion **n'envoie rien à un serveur** : il ouvre WhatsApp avec un
message pré-rempli. Aucune donnée n'est stockée → aucun back-end requis.

---

> **Le logo** est un masque africain épuré : trois plumes (rouge, or, vert) au-dessus
> d'un visage en traits (nez = prolongement de la plume centrale, yeux en amande, bouche),
> **sans fond**. Deux variantes de couleur pour les traits : `logo-mark.svg` (foncé,
> fonds clairs) et `logo-mark-light.svg` (crème, fonds sombres — utilisée dans le pied
> de page). Les fichiers SVG sont organisés en groupes nommés (`plumes`, `visage`,
> `details`) pour une édition rapide dans Adobe Illustrator.

## 4. La palette (extraite de l'ancien logo)

```
Encre   #1F1B16   texte, masque
Or      #C8911C   accents          (variante claire #D9A53A)
Rouge   #9A2B22   boutons, titres de section
Vert    #1E6B3A   accents
Crème   #FBF7EF   fond de page
Sable   #F4EADA   fond de sections alternées
```

---

## 5. Regénérer les images du logo (macOS)

Les SVG sont la source. Les PNG (icônes, image de partage) en sont dérivés via
**Quick Look** (`qlmanage`, intégré à macOS) + **Pillow** (`pip3 install pillow`).

```bash
# Icône 512 / 192 / Apple (depuis favicon.svg)
qlmanage -t -s 512 -o /tmp/ql assets/img/favicon.svg
python3 - <<'PY'
from PIL import Image
im = Image.open('/tmp/ql/favicon.svg.png').convert('RGBA')
im.resize((512,512)).save('assets/img/icon-512.png')
im.resize((192,192)).save('assets/img/icon-192.png')
im.resize((180,180)).convert('RGB').save('assets/img/apple-touch-icon.png')
PY

# Image de partage 1200×630 (depuis og-image.svg)
qlmanage -t -s 1200 -o /tmp/ql assets/img/og-image.svg
python3 - <<'PY'
from PIL import Image
im = Image.open('/tmp/ql/og-image.svg.png').convert('RGB')
w,h = im.size; th = round(w*630/1200); top = (h-th)//2
im.crop((0,top,w,top+th)).save('assets/img/og-image.png')
PY
```

(Sous Windows/Linux, utiliser plutôt `rsvg-convert`, Inkscape ou un éditeur en ligne.)

---

## 6. Déployer gratuitement

### Option A — Netlify par glisser-déposer (le plus rapide)
1. Aller sur <https://app.netlify.com/drop>.
2. Glisser le **dossier `mutab/`** dans la zone.
3. Le site est en ligne en quelques secondes (URL `*.netlify.app`).
   `netlify.toml` applique automatiquement le cache et les en-têtes de sécurité.

### Option B — Cloudflare Pages / Netlify via Git
1. Pousser le dossier sur GitHub.
2. Connecter le dépôt ; **build command : aucune**, **dossier publié : `/` (racine)**.

### Option C — GitHub Pages
1. Créer un dépôt, y pousser les fichiers.
2. *Settings → Pages → Deploy from a branch → `main` / `root`*.
3. URL : `https://<utilisateur>.github.io/<dépôt>/`.

Pour un nom de domaine personnalisé (ex. `mutab.org`), l'ajouter ensuite dans les
réglages de l'hébergeur — gratuit chez les trois.

---

## 7. Bonnes pratiques intégrées

- **Accessibilité** : HTML sémantique, lien d'évitement, navigation au clavier,
  `aria-*`, contrastes conformes, focus visibles, respect de `prefers-reduced-motion`.
- **Performance** : ~40 Ko au premier chargement (≈15 Ko compressé), aucune dépendance,
  police de titre chargée avec `display=swap`, texte en police système.
- **Responsive** : mobile-first, menu hamburger accessible.
- **SEO / partage** : `<title>`, description, Open Graph, manifeste, `theme-color`.
