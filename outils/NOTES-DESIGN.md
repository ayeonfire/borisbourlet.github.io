# Notes de design – site de Boris Bourlet (siteBB)

À donner à Claude au début de chaque nouvelle conversation, avec l'archive du site.
Dernière mise à jour : 15 décembre 2026, site en **v4.23** (cookies : Consent Mode v2, refus en cours de visite).

> Le dossier `outils/` (ce fichier, `verifier_site.py`, `empreintes.json`) est dans l'archive et publié sur le serveur avec le reste du site, par choix de Boris. Il ne contient aucun mot de passe ni donnée personnelle : n'y en mets jamais.

## 1. Le site en deux lignes

Portfolio de Boris Bourlet, technicien développement produit et ERP chez AGEM (groupe CMAI, Cherré, 72).
HTML/CSS/JS statique, sans réseau ni dépendance, hébergé sur pages-perso.free.fr, CSP stricte, 14 pages.
Audience, objectif précis et ton : **à compléter par toi** (je ne les ai pas inventés).

## 2. Décisions prises (à respecter sans redemander)

| Sujet | Décision |
|---|---|
| Étiquettes au-dessus des titres (`.kick`, `.eyebrow`) | **Conservées** : la puce cuivre fait partie de l'identité |
| Numéros 01 à 04 des piliers | **Conservés** : ils représentent les étapes de production |
| Halos lumineux | **Aimés**. Gardés, mais la lumière tombe vers le bas (décalage + flou doux), jamais un halo centré ; la pulsation anime un anneau (opacité/échelle), pas une ombre |
| Séparateur de milliers | Espace insécable (`&nbsp;`) dans le texte ; « 20 000 » commandes par an (choix de Boris, v4.21) |
| Bandeau « AGEM en chiffres » | Gardé. Idée d'amélioration restée ouverte : y mêler une phrase de contexte |
| Indice de défilement du menu mobile | Fondu à gauche et à droite + page courante ramenée à l'écran + une invitation par session |
| CSS mort | Retiré en v4.12 (`.hero`, `.banner`, `.feature`, `.about`, etc.) |
| Contenu et chiffres | Jamais modifiés sans demande (ce sont des faits) |
| Anciennes adresses | Les 38 pages de redirection (bar01, corian03, blog2011…) ont été supprimées en v4.23 : le site repart propre, avec ses 14 pages seulement. Les anciennes adresses renvoient une erreur 404. Ne pas recréer de pages de redirection |
| Bandeau cookies, paysage téléphone | Compact sur une ligne sous 520 px de haut (home.css). En-tête collé : fond à 97 % |
| Mobile | Tout :hover vit dans @media (hover:hover) and (pointer:fine) ; tout élément cliquable a un retour :active. À tester sur un vrai téléphone : survol collant, zones sûres en paysage, clavier |
| CV | Source = le PowerPoint de Boris (garder le fichier à côté du site). Adresse affichée : http://bourletboris.free.fr/ (choix de Boris). Le PDF du site est exporté de ce PowerPoint |
| Pulsation de la dernière puce (frise) | 71 battements par minute (0,845 s), **continue** (choix de Boris en v4.14, dérogation assumée à la règle WCAG 2.2.2 du lot 7 ; prefers-reduced-motion la coupe) |
| Frise de l’accueil | 5 étapes : l’étape ENP-FBT est scindée en 2003–2005 (BMA) et 2005–2007 (DMA). Sur parcours.html, une seule carte ENP-FBT avec deux lignes datées |

## 3. Palette et rôles (v4.21 : 60 % crème, 30 % bleu nuit, 10 % laiton)

Les noms des variables CSS sont restés ceux de l’ancienne palette, pour ne pas toucher au reste du code.

| Couleur | Valeur | Variable | Rôle |
|---|---|---|---|
| Bleu nuit | `#172D4D` | `--teal-profond` | Bandes, en-tête plein, pied de page, 1re carte, `theme-color` |
| Bleu secondaire | `#335A8C` | `--teal` | 2e carte, accent froid, étiquettes |
| Bleu clair | `#DCE2EA` | `--brume` | 3e pilier |
| Crème | `#F4F1EA` | `--menthe` | Fond de page, texte sur fond bleu |
| Laiton clair | `#E6CF9F` | `--soleil` | Mise en avant (4e pilier, « −50 % »), bande Contact de l’accueil, texte sur bleu |
| **Laiton** | `#B58A45` | `--cuivre` | **Action uniquement** : boutons, focus, puces, tracé du plan |
| Encre | `#0F1F36` | `--encre` | Texte principal |
| Filets | `#DDD6C8` | `--trait` | Traits fins |
| Gris | `#4A586C` | `--mut` | Texte secondaire |

Contrastes : encre/crème 14,7:1 ; crème/bleu nuit 12,3:1 ; crème/bleu secondaire 6,2:1 ; laiton clair/bleu nuit 9,1:1 ; encre/laiton (bouton) 5,3:1. Bleu nuit/bleu secondaire 1,96:1.
Règles : le laiton n’est **jamais** un texte (2,8:1 sur crème, 4,4:1 sur bleu nuit). Sur la bande Contact (laiton clair), le bouton principal est bleu nuit.
Répartition mesurée (photos exclues) : accueil 47 % crème, 44 % bleu, 9 % laiton ; pages intérieures environ 85 / 12 / 3. Si tu changes une valeur, change-la **partout** (HTML pour `theme-color`, `home.css`, `pages.css`, les `rgba(23,45,77,…)`).

## 4. Mouvement

- Tempos : entrée 150 ms, sortie 120 ms, appui 90 ms, courbe `cubic-bezier(.2,.8,.2,1)` (variables `--m-in`, `--m-out`, `--m-press`, `--m-ease` dans `motion.css`).
- Survol **pour pointeur fin seulement** : bouton +1 px, appui −1 px à l'échelle .985, carte liée +2 px, photo 1,03, flèche +3 px.
- Une carte sans lien ne se soulève pas (sinon elle promet un clic qui n'existe pas).
- On n'anime que transform, opacité et échelle. `prefers-reduced-motion` coupe tout.
- Les flèches « → » sont dans `<span class="ar" aria-hidden="true">` précédé d'une espace insécable.

## 5. Les skills utilisés

- **Impeccable** (`impeccable-main.zip`) : audit, finition, critique. Son moteur télécharge un binaire depuis GitHub : il ne tourne
  **pas** sans réseau. Je suis donc ses playbooks à la main, avec des mesures dans un vrai navigateur. Pas de `PRODUCT.md` ni
  `DESIGN.md` dans le site (voir § 8).
- **Taste-skill** (`taste-skill-main.zip`) : appliqué seulement pour la couche de survol et le menu. C'est un skill de construction
  de sites neufs ; plusieurs de ses règles **contredisent tes choix** et ne sont donc pas appliquées : pas de halo lumineux, pas
  d'apparition au défilement, pas de glissement de la barre du menu.
  Le site garde ses apparitions au défilement (`data-r`) et la barre de menu qui glisse (v4.10).

## 5 bis. Skills ajoutés au lot 10

- **security-audit** (Cloudflare) : revue côté client. Rien de grave. Risque résiduel connu : tout compte qui a accès au conteneur GTM peut ajouter des balises ; la CSP bloque les scripts écrits dans la page, mais pas ceux servis par googletagmanager.com. Garder le conteneur GTM avec un seul administrateur.
- **Modern Web Guidance** : `legacy-scan` tourne maintenant (réseau disponible) : 3 résultats, dont 1 retenu (CSS sombre mort).
- **humanizer** : à repasser sur tout nouveau texte (tirets, « pas X mais Y », triades, mots creux).
- **ponytail** : plus petite modification qui règle le problème ; supprimer plutôt qu'ajouter.
- **taste-skill** : mêmes réserves qu'au § 5. **21st-dev** : non utilisable (React + compte).

## 5 ter. Audit SEO (claude-seo, lot 12)

- Lancer sur le site servi en local : `python3 -m http.server 8765`, puis `CLAUDE_SEO_LOCAL_TARGETS=127.0.0.1:8765 claude-seo run crawl_site.py http://127.0.0.1:8765/` (l’outil refuse les adresses locales sans cette variable). `page_checks.py --file page.html --base-url URL_EN_LIGNE` pour chaque page.
- Faux positifs connus : `noindex` des mentions légales (voulu), `first-image-lazy-loaded` sur l’accueil et 3 projets (image sous la ligne de flottaison), `thin-content` sur Contact.
- Liens vers l’accueil : toujours `./`, jamais `index.html`.

## 6. Historique des lots (détail dans `CHANGELOG.md`)

1. **Contrastes** : cartes jaune et cuivre (opacités retirées), barres du plan à 28 px, frise du parcours lisible.
2. **Halos, CSS mort, menu mobile** (fondu à droite).
3. **Critique (F1 à F7)** : chiffres clés insécables, boutons de Contact espacés, flèches liées, Compétences par familles,
   lien CV dans le hero, bandeau cookies et en-tête mobile compacts.
4. **Palette, mouvement, lisibilité** : cuivre réservé à l'action, teal distinct, menu mobile deux côtés, survol aligné,
   mesure de lecture de 72 caractères.

5. **Images, bords, mobile** : WebP avec repli JPG, photos sur Compétences, bords alignés, pause du hero hors écran,
   barre mobile CV / M'écrire.
6. **Règles de l'image (20 règles)**, photos Compétences échangées, visages floutés, plan retiré du projet concessions.

## 7. Idées restantes (non faites)

- Phrase de contexte dans le bandeau de chiffres de l'accueil.
- Titre de la page Contact moins grand (deux boutons seulement).
- Le plan du hero est générique : ne jamais le montrer comme plan réel d'un projet (retiré de la page concessions automobiles).
- Photos d'atelier : flouter tout visage reconnaissable avant publication.

## 7 ter. Hauteurs fixes (exigence de Boris : « absolument identiques »)

- Bandeau bois des 13 pages hors accueil : `--ph-h` = 27,5 rem, soit 440 px (≤ 760 px : 25 rem = 400 px), défini dans `css/pages.css`. Ne jamais
  remettre de hauteur dépendant du titre.
- Bandeaux de cartes projets, photo ou texte : `--band-h` = 16 rem (256 px) (cartes de `projets.html`, `.pcard .ph` et carte vedette de l'accueil).
- Toute nouvelle page ou carte doit réutiliser ces deux variables, puis être mesurée aux largeurs 320, 390, 820, 1024, 1440 et 1920.

## 7 quater. Modern Web Guidance (skill Chrome, lot 7)

- Le moteur `npx modern-web-guidance` a besoin du réseau : hors ligne, les guides (`skills/modern-web-guidance/guides/*.md`) se lisent
  directement comme des fichiers. `legacy-scan` n'a pas pu tourner.
- Appliqué : texte en rem, `text-scale`, hauteurs en rem, animations finies, `text-wrap`, `@view-transition`, préchargement du hero en WebP.
- Non appliqué par choix : speculation rules (script inline + CSP plus permissive, refusés par `outils/verifier_site.py`) ;
  dark mode (site volontairement clair) ; remplacement des apparitions au défilement par `animation-timeline: view()`.
- Limite connue : à 200 % de taille de texte sur un écran de 320 à 390 px, un titre long peut passer sous l'en-tête, car la hauteur
  du bandeau est volontairement identique partout.
- Règle : ne jamais remettre un `<link rel="preload">` vers un JPG quand le CSS charge le WebP.

## 7 quinquies. Contenu et droits (lot 8)

- Liens vers d'autres sites : autorisés et déjà utilisés (`target="_blank" rel="noopener noreferrer"`). Les vérifier avant publication.
- Photos d'autres sites (Écart, Hubert Weinzierl, Martin Szekely…) : **ne pas les reprendre** sans autorisation écrite (leurs pages portent
  « tous droits réservés »). Le CSP du site bloque d'ailleurs les images distantes. Préférer un lien, ou des photos personnelles.
- Documents internes d'entreprise (ex. procédure éco-participation) : ne publier que le principe général, jamais les noms de collègues,
  chemins de fichiers, listes de diffusion ni les informations d'autres sociétés. Faire valider par l'entreprise si besoin.
- Point résolu (v4.16) : le meuble réalisé chez Hubert Weinzierl est la « table SL » de Martin Szekely (2003, Corian, nid d’abeille aluminium, acier inox), pas la « table Blanche » (2007). Lien retenu : la page du designer martinszekely.com (officielle, stable), plutôt qu’une fiche de galerie commerciale.
- Nombre de codes d'éco-participation possibles (données de Boris) : 2020 : 36 353 ; 2024 : 72 134 ; 2025 : 75 436 ; 2026 : 122 546 ; 2027 : 119 853.

## 7 bis. Règles ajoutées au lot 4

- Images : toujours un JPG + un WebP ; dans le HTML `<picture><source type="image/webp">` + `<img>` avec `width`/`height` ; dans le CSS
  `image-set(url(x.webp) type("image/webp"), url(x.jpg) type("image/jpeg"))` après la déclaration JPG. `picture{display:contents}` et
  `picture>source{display:none}` sont obligatoires (sinon les `<source>` occupent des cases de grille).
- Bords : `.wrap.narrow` fait 1180 px comme l'en-tête et ses enfants 800 px, donc tout part du bord gauche du logo.
- Cookies : Google Analytics (via Google Tag Manager) exige le consentement ; le bandeau actuel charge GTM seulement après « Accepter »,
  met « Refuser » au même niveau, purge les cookies `_ga`, respecte « Do Not Track » et GPC, redemande tous les 6 mois, envoie le Consent Mode v2 (publicité refusée) et recharge la page si l’accord est retiré en cours de visite. À conserver.

## 8. Méthode de vérification (à refaire après chaque lot)

1. Servir le site : `python3 -m http.server 8765` dans le dossier (le serveur doit tourner dans la même commande que les tests).
2. Playwright (Chromium) : captures à 1440 et 390 px, contraste calculé sur les textes, cibles tactiles ≥ 24 px,
   `scrollWidth <= innerWidth`, aucune erreur console.
3. Fausses alertes connues : le texte « Tracé » (fondu transitoire) et les chiffres sur dégradé (fond non lisible par le script).
4. Après modification : relancer `verifier_site.py generer` sur une copie **sans le dossier .git** (`git archive HEAD | tar -x -C /tmp/export`), mettre à jour `CHANGELOG.md`, incrémenter les
   `?v=` des CSS/JS dans les 14 pages, puis zipper sous `siteBB_v4_XX.zip`.

## 9. Pour la prochaine conversation

Colle ceci : « Voici `NOTES-DESIGN.md` et l'archive du site. Respecte les décisions du § 2. Je voudrais : … »
Pour retrouver le mode d'emploi complet d'Impeccable, remets aussi `impeccable-main.zip`.

## 10. Les 20 règles de l'image (à respecter pour toute nouvelle page)

| # | Règle | Statut sur le site |
|---|---|---|
| 1 | Paragraphes à gauche | Appliqué (aucun paragraphe centré ou justifié) |
| 2 | Texte = ½ du bouton | Environ 0,4 (texte 16 à 19 px, bouton 41 à 48 px). Pas plus, pour garder des boutons de 44 px minimum au doigt |
| 3 | Texte courant en regular | Déjà le cas (Barlow 400). Le 300 est réservé aux grands titres et aux chiffres |
| 4 | Gris teintés de bleu | Appliqué : ombres et neutres dans la teinte teal (`rgba(15,47,44,…)`) ; aucun gris pur |
| 5 | « Supprimer » à l'écart | Sans objet (aucune action destructive) |
| 6 | Titres : interligne serré | Appliqué (1,15) |
| 7 | Plusieurs petites ombres | Appliqué : `--shadow` en 3 couches légères |
| 8 | Labels en casse de phrase | Appliqué (étiquettes conservées, sans majuscules). Seul le texte du plan SVG reste en majuscules (convention de dessin) |
| 9 | Texte teinté sur couleur | Appliqué : menthe ou encre, jamais de blanc ou noir purs |
| 10 | Alignés sur la baseline | Appliqué aux fiches (`.spec`) et expériences (`.job`) |
| 11 | Label au-dessus du champ | Sans objet (aucun formulaire) |
| 12 | Même teinte (hue) | Appliqué : ombres, neutres et voiles de photo en teal. Réversible : les voiles photo étaient bruns (`rgba(20,14,9,…)`) |
| 13 | Padding : côtés > haut | Appliqué aux boutons et cartes |
| 14 | Un bouton qui dit l'action | Appliqué (« Voir mon profil LinkedIn », « Télécharger le CV »…) |
| 15 | Plus d'espace au-dessus | Appliqué aux titres de cartes ; les titres de section l'avaient déjà |
| 16 | Dark mode adouci | Sans objet : le site est volontairement en mode clair uniquement |
| 17 | Chiffres à droite | Pas de tableau de chiffres ; chasse fixe (`tabular-nums`) sur les chiffres |
| 18 | Espace selon le plus petit | Partiel : les nouvelles règles utilisent des multiples de 4 px ; le reste n'a pas été refondu |
| 19 | Un CTA par état vide | Sans objet (aucun état vide) |
| 20 | Un CTA bien plus gros | Appliqué : principal 19 px (cuivre) contre 16 px pour le secondaire, et deux fois plus large dans la barre mobile |
