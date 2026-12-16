# ACE — page link-in-bio

Page statique **HTML + CSS + JS**, zéro dépendance, zéro build : elle se sert
telle quelle depuis GitHub Pages.

```
09-Link-in-Bio/          ← c'est la racine du futur dépôt GitHub
├── index.html           page principale (métadonnées de partage incluses)
├── css/style.css        charte ACE (miroir de tokens.css)
├── js/script.js         ← TOUT EST ICI : la liste des liens
├── assets/
│   ├── ace-symbol.png            symbole (avatar)
│   ├── ace-logo-offwhite.png     lockup (image de partage)
│   ├── og.png                    image de partage 1200 × 630
│   ├── favicon.png · apple-touch-icon.png
│   └── fonts/*.woff2             Space Grotesk + JetBrains Mono (OFL)
├── og.html              source de assets/og.png
├── .nojekyll            désactive le traitement Jekyll de GitHub Pages
└── README.md            ce fichier
```

---

## 1. Ajouter ou retirer un lien

Un seul endroit : **`js/script.js`, tableau `LINKS`**. Ni HTML ni CSS à toucher.

```js
const LINKS = [
  { label: "Facebook",  handle: "ACE — African Code & Entrepreneurship",
    href: "https://www.facebook.com/profile.php?id=61597680958215", icon: "facebook" },

  // — à venir —
  { label: "Pompa Roho", handle: "Projet ACE", href: "https://…", icon: "code" },
];
```

- `label` : nom affiché · `handle` : la ligne grise en dessous
- `href` : URL complète (`https://…` ou `mailto:…`)
- `icon` : `facebook` · `instagram` · `tiktok` · `mail` · `globe` · `youtube` ·
  `linkedin` · `x` · `code` · `link`
- l'ordre dans le tableau = l'ordre d'affichage
- une URL `https://` s'ouvre dans un nouvel onglet automatiquement,
  un `mailto:` reste dans l'onglet

Liens en place : **Afribook · Pompa Roho · Facebook · TikTok · Instagram · e-mail**.

---

## 2. Mettre en ligne sur GitHub Pages

### Option A — dépôt dédié (recommandée)

Le dossier est déjà autonome : il devient racine de dépôt.

```powershell
cd "C:\Users\User\Desktop\Ace_brand\ACE\Marketing\Digital Identity\09-Link-in-Bio"

git init
git add .
git commit -m "ACE — page link-in-bio"
git branch -M main
git remote add origin https://github.com/VOTRE-UTILISATEUR/ace-link-in-bio.git
git push -u origin main
```

> Si Git réclame votre identité avant le premier commit :
> ```powershell
> git config user.name  "ACE"
> git config user.email "votre.adresse@gmail.com"
> ```
> (valeurs locales à ce dépôt seulement — modifiables à tout moment)

Puis sur GitHub : **Settings → Pages → Build and deployment →
Source: Deploy from a branch → `main` / `(root)` → Save.**

La page est disponible sous ~1 minute à :
`https://VOTRE-UTILISATEUR.github.io/ace-link-in-bio/`

### Option B — publier depuis le dépôt `Ace_brand`

Si vous préférez tout garder dans un seul dépôt :

```powershell
# depuis la racine du dépôt Ace_brand
git init
git add .
git commit -m "Marque ACE"
git remote add origin https://github.com/VOTRE-UTILISATEUR/Ace_brand.git
git push -u origin main
```
puis **Settings → Pages → Deploy from a branch → `main` / `/docs`**,
après avoir copié le contenu de `09-Link-in-Bio/` dans un dossier `docs/`.

⚠️ **Option B : tout le dépôt devient public** — logos, polices, archives et
documents de marque. Si certains fichiers doivent rester privés, utiliser
l'option A.

---

## 3. Après la mise en ligne (obligatoire)

Les réseaux sociaux refusent les chemins relatifs pour l'image de partage.
Dans **`index.html`**, remplacer les deux occurrences de :

```
https://VOTRE-UTILISATEUR.github.io/VOTRE-REPO/assets/og.png
```

par l'URL réelle, puis re-pousser :

```powershell
git add index.html
git commit -m "URL absolue de l'image de partage"
git push
```

Vérifier le rendu : <https://developers.facebook.com/tools/debug/>
(et `https://cards-dev.twitter.com/validator`).

---

## 4. Modifier l'apparence

| Je veux changer… | Fichier |
|---|---|
| un texte de la page | `index.html` |
| la liste des liens | `js/script.js` → `LINKS` |
| une couleur, une police, les écarts | `css/style.css` → `:root` |
| l'image de partage | `og.html` puis régénérer (ci-dessous) |

Régénérer `assets/og.png` après édition de `og.html` :

```powershell
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new `
  --disable-gpu --hide-scrollbars --force-device-scale-factor=1 `
  --window-size=1200,630 --virtual-time-budget=6000 `
  --screenshot="assets\og.png" "og.html"
```

Les valeurs de `:root` sont un **miroir** de `Ace_brand/tokens.css` : si la
charte change, mettre à jour les deux (ce dépôt est indépendant, il ne peut
pas importer le fichier d'origine).

---

## 5. ⚠️ Adresse e-mail à vérifier

L'adresse saisie est :

```
african.code.entrepreunarship@gmail.com
```

orthographiée **`entrepreunarship`** (avec un *u* en trop). Elle est reprise
telle quelle dans `js/script.js` et dans `index.html`. **Vérifiez qu'elle est
bien valide** — si l'orthographe correcte est
`african.code.entrepreneurship@gmail.com`, il faut corriger les deux fichiers
sinon les boutons et le copier-coller enverront vers une adresse inexistante.

---

## 6. Accessibilité et compatibilité

- HTML sémantique, `lang="fr"`, navigation au clavier avec anneau de focus cyan
- `prefers-reduced-motion` respecté (animations désactivées)
- repli `<noscript>` : les 4 liens s'affichent même sans JavaScript
- polices embarquées (aucun appel réseau), fonctionne hors ligne
- `env(safe-area-inset-*)` pour les encoches des téléphones récents
