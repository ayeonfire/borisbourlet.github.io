# Changelog siteBB

## v4.23
Vérification cookies et RGPD sur le site en ligne (navigateur vierge) : aucun cookie ni requête vers Google avant le choix, bandeau affiché, « Accepter » charge GTM-T88DM7QF puis GA4 (G-5CWVTCFDSB) et dépose _ga, « Refuser » efface _ga. Pas de bandeau quand le navigateur envoie Do Not Track ou GPC (cas de certaines fenêtres privées) : comportement voulu.
- Refus en cours de visite : si GTM était déjà chargé (accord donné puis retiré sur la même page), l’état de consentement passe à « refusé » et la page se recharge. Avant, le script Google restait actif jusqu’à la page suivante.
- Consent Mode v2 : au chargement de GTM (donc seulement après « Accepter »), état par défaut envoyé à Google : mesure d’audience accordée, publicité refusée (ad_storage, ad_user_data, ad_personalization). Avant, ces paramètres n’étaient pas transmis (« non définis »).
- Vérifié dans Chromium avec un faux GTM : 0 requête Google avant le choix, 1 après « Accepter », rechargement sans GTM ni cookie après « Refuser », choix gardé sur les autres pages.
- Supprimé : images/slider.jpg (aucune page ne l’utilise ; déjà supprimé en v4.x, revenu dans l’archive).
- Site remis à plat, choix de Boris : les 38 pages de redirection des anciennes adresses (about, bar01…, blog2011…, corian…, experiences_pro, formations, realisations…) sont supprimées. Le site ne compte plus que ses 14 pages. Aucun lien interne, ni le sitemap, ni llms.txt ne pointaient vers elles (vérifié) ; aucun lien interne cassé ; aucune image orpheline.
- Dossier outils/ : désormais publié sur le serveur avec le site (choix de Boris) ; NOTES-DESIGN.md mis à jour.
- Versions du cache : site.js 10.
- Fichiers modifiés : js/site.js, les 14 pages HTML (version du cache), CHANGELOG.md, outils/NOTES-DESIGN.md, outils/empreintes.json. Supprimés : images/slider.jpg et les 38 pages de redirection.

## v4.22
Audit avec claude-seo (AgriciDaniel, v2.7.1) : robot d’exploration, page_checks sur les 14 pages, content_quality, agentic_check, contrôle du JSON-LD. Site servi en local : l’espace de travail ne joint pas Free, et la version en ligne n’est pas encore la v4.21.
Résultat avant corrections : 15 URL explorées, 0 lien cassé, 0 page orpheline, 1 H1 par page ; qualité du contenu 81 à 96/100, aucun remplissage ni tic d’écriture IA ; agents IA : 5 tests réussis sur 5, aucun échec.
- Liens internes vers l’accueil : `index.html` remplacé par `./` (URL canonique). Le robot ne voit plus deux pages d’accueil (titre, description et H1 en double).
- Ordre des titres : H2 masqué (classe `.vh`) avant les cartes H3 d’Actualités et de Projets ; les lecteurs d’écran ne sautent plus de H1 à H3.
- Éco-participation : description raccourcie à 154 caractères (196 avant, tronquée dans Google).
- Mentions légales : image de partage (og:image) ajoutée.
- Chargement des images : `loading="lazy"` retiré de la première image de Compétences et Projets (visible dès l’ouverture, à 1440 et 390 px) et des projets Bateau de croisière et Bibliothèque cintrée (au bord de l’écran). Gardé sur l’accueil et les trois autres projets : la première image y est sous la ligne de flottaison (vérifié dans Chromium), l’alerte de l’outil est un faux positif.
- JSON-LD : `dateModified` et `image` sur les deux études de cas (Article), `dateModified` sur l’accueil (ProfilePage). Pas de `datePublished` : date de première mise en ligne inconnue, à confirmer par Boris.
- llms.txt : une courte description pour chaque lien (9 sur 9).
- Sitemap : pages modifiées datées du 2026-12-12. Versions du cache : site.css +1.
- Liens externes en HTTPS (adresses vérifiées par Boris) : AGEM → https://www.agem.fr/fr/ (Parcours et JSON-LD de l’accueil), ENP → https://www.enp-agencement.com/. Lien « Site de l’entreprise » de la menuiserie Delmas retiré : le site n’existe plus.
- Laissé volontairement : `noindex` sur les mentions légales (voulu, hors sitemap) ; pages projets courtes (127 à 235 mots : à enrichir avec des faits de Boris, rien d’inventé) ; ligne Content-Signal dans robots.txt (choix de Boris sur l’entraînement des IA).
- Vérifié : nouvel audit claude-seo sans les alertes corrigées ; captures des 14 pages identiques à la v4.21 à 1440 et 390 px ; contrastes et console sans erreur.

## v4.21
Nouvelle palette 60/30/10, choisie par Boris : crème #F4F1EA (fonds, 60 %), bleu nuit #172D4D (en-tête, bandes, pied de page, texte, 30 %), laiton #B58A45 (boutons, puces, tracés, 10 %).
- Correspondance des rôles : teal profond → #172D4D ; teal → #335A8C (1,96:1 contre le bleu nuit, plus distinct que l’ancien 1,84:1) ; menthe → #F4F1EA ; brume → #DCE2EA ; soleil → #E6CF9F (laiton clair) ; cuivre → #B58A45 ; encre → #0F1F36 ; filets → #DDD6C8 ; gris → #4A586C ; ombres et voiles photo teintés bleu nuit.
- Accueil : bande Contact en laiton clair, texte et bouton principal en bleu nuit (un bouton laiton sur laiton clair se distinguerait mal).
- Contrastes : encre/crème 14,7:1 ; crème/bleu nuit 12,3:1 ; encre/laiton (bouton) 5,3:1 ; laiton clair/bleu nuit 9,1:1. Le laiton n’est jamais un texte sur fond clair (2,8:1) ni sur bleu nuit (4,4:1).
- Répartition mesurée sur les captures (photos exclues) : accueil 47 % crème, 44 % bleu, 9 % laiton ; pages intérieures environ 85 % crème, 12 % bleu, 3 % laiton.
- Noms de variables CSS conservés (--teal-profond, --menthe, --cuivre…) pour ne pas toucher au reste du code.
- Étude de cas ERP : nouvelle section « Contrôles des commandes par requêtes SQL » (ancre #controles-sql), rédigée en phrases courtes (ASD-STE100) à partir du profil LinkedIn : façades de plus de 22 mm, portes coulissantes trop hautes, charnière sans ressort et Tip-On, prix à 0 €, pièces particulières repérées dès l’optimisation. Une ligne ajoutée aux résultats.
- Projets : la démarche qualité cite les requêtes SQL, avec un lien vers la section.
- llms.txt : paragraphe sur les contrôles SQL.
- Nombres : espace insécable comme séparateur de milliers partout dans le texte des pages et dans llms.txt (20 000, 12 000, 4 000, 1 600, 100 000). Le chiffre « 20 000+ commandes par an » est conservé (LinkedIn en dit 22 000 dans une rubrique : Boris retient 20 000).
- Ancres : h2[id] avec scroll-margin-top de 7 rem, le titre visé n’est plus caché sous l’en-tête fixe (vérifié à 1440 et 390 px).
- Sitemap : accueil, compétences, projets, parcours et étude de cas ERP datés du 2026-12-12.
- Versions du cache : home.css, motion.css +1 ; pages.css +2.

## v4.20
Revue avec les skills security-audit (Cloudflare), Modern Web Guidance (legacy-scan, enfin lancé en ligne), humanizer et ponytail. Mesuré dans Chromium sur les 14 pages, à 1440 et 390 px, en mode clair et sombre : aucun débordement, aucune erreur console ; seule la page Mentions légales change à l’écran.
- Image de partage : og-boris-bourlet.jpg déplacée dans images/, où l’attendent les balises og:image et twitter:image de 9 pages. Avant, un lien partagé sur LinkedIn ou une messagerie s’affichait sans image.
- Confidentialité : le signal Global Privacy Control (navigator.globalPrivacyControl) est traité comme « Ne pas me suivre » : pas de bandeau, aucun traceur. Phrase ajoutée dans les mentions légales.
- CSS mort retiré (site.css) : trois blocs @media (prefers-color-scheme: dark) sans effet, car home.css impose le mode clair. Vérifié : captures identiques en clair et en sombre avant et après.
- Non retenu après vérification : soulignement du menu (indicateur de page active, faux positif du scan), sibling-index() (pas encore disponible partout), changements de texte (humanizer ne relève aucun tic d’écriture IA à corriger), 21st-dev (composants React avec compte 21st.dev, hors sujet pour un site statique).
- Versions du cache : site.css 11, site.js 9.
- Fichiers modifiés : css/site.css, js/site.js, mentions-legales.html, les 14 pages HTML (versions), images/og-boris-bourlet.jpg (déplacé), CHANGELOG.md, outils/NOTES-DESIGN.md, outils/empreintes.json.

## v4.19
- Bandeau de cookies en paysage sur téléphone (écran de moins de 520 px de haut) : texte et boutons sur une seule ligne, environ 17 % de la hauteur au lieu d’environ 40 %, le titre de l’accueil reste lisible. Aucun changement en portrait ni sur ordinateur.
- En-tête collé après défilement : fond à 97 % d’opacité au lieu de 92 % (mobile et bureau, règle commune), les gros chiffres ne transparaissent plus derrière le menu.
- Redirections : les 38 fichiers .html qui renvoient vers les 13 pages actuelles sont conservés, ils sont les seuls à faire fonctionner les anciennes adresses (l’hébergeur ne permet pas de redirection serveur). Pas de suppression sans vérification : voir outils/NOTES-DESIGN.md.
- Version du cache : home.css 28.
- Fichiers modifiés : css/home.css, les 14 pages HTML (version du cache), CHANGELOG.md, outils/NOTES-DESIGN.md, outils/empreintes.json.

## v4.18
Mobile, d’après le skill mobile-native (dépôt emilkowalski/skills). Mesuré en émulation iPhone 13 : aucun débordement horizontal, décalage de mise en page (CLS) à 0 sur les 14 pages, avant et après.
- Survol collant : les 91 règles :hover des quatre feuilles de style sont maintenant dans @media (hover:hover) and (pointer:fine) (site, home, pages, motion). Sur téléphone, un bouton ou une carte ne reste plus « survolé » après un tap ; sur ordinateur, rien ne change (vérifié).
- Retour au toucher : les liens sans bouton passent à 70 % d’opacité pendant l’appui, les cartes (.pcard, .card) rétrécissent de 1,5 % (propriété scale, sans conflit avec l’apparition au défilement), les boutons gardent leur :active.
- Base tactile (site.css) : surbrillance grise du tap supprimée (-webkit-tap-highlight-color), touch-action: manipulation sur liens et boutons (pas de délai de double-tap), pas de sélection de texte ni de menu de pression longue sur les boutons, -webkit-text-size-adjust: 100 % (pas d’agrandissement du texte en paysage).
- Zones sûres : viewport-fit=cover sur les 14 pages ; .wrap, bandeau cookies et barre mobile (.mbar) se décalent avec env(safe-area-inset-*) ; l’en-tête ajoute l’inset du haut. Utile en paysage sur un iPhone à encoche.
- Zones de tap : liens du menu 45 px de haut (41 avant) sur écrans tactiles ; marque, « Détails » et fil d’Ariane avec zone de tap élargie sans changer la mise en page.
- Non appliqué, volontairement : theme-color unique (le site reste clair même en mode sombre, home.css redéfinit les couleurs), overscroll-behavior (site fait de documents : le tirer-pour-actualiser reste utile), champs 16 px et inputmode (aucun champ de saisie sur le site), 100dvh (le hero utilise déjà 100svh), interactive-widget.
- Versions du cache : site.css 10, home.css 27, pages.css 22, motion.css 3.
- Fichiers modifiés : css/site.css, css/home.css, css/pages.css, css/motion.css, les 14 pages HTML (viewport et versions), CHANGELOG.md, outils/NOTES-DESIGN.md, outils/empreintes.json.

## v4.17
- CV : refait à partir du PowerPoint de Boris (20261204 CV WEB), puis exporté en PDF pour download/CV Boris BOURLET.pdf ; il remplace la version HTML de la v4.16. L’adresse affichée et le lien restent http://bourletboris.free.fr/ (plus simple à reproduire) ; le QR code d’origine est conservé.
- CV, mises à jour : parenthèse de « La Ferté-Bernard (72) », « Fédération Nationale des Compagnons du Tour de France », « Conduite de projet et Lean Durable® » à l’École CUBIK (anciennement POP), commandes de sous-traitance (miroiterie, chaudronnerie) en 2007–2019 et 2003–2007, architectes (Olivier Lempereur, Liaigre), « Lean, A3 » dans les outils ; les blocs du bas sont resserrés pour tenir sur une page.
- llms.txt : Lean, Power BI et conduite de projet ; formations récentes ; pages Contact et CV (PDF) ajoutées.
- Fichiers modifiés : llms.txt, download/CV Boris BOURLET.pdf, CHANGELOG.md, outils/NOTES-DESIGN.md, outils/empreintes.json.

## v4.16
- CV (download/CV Boris BOURLET.pdf) refait : le fichier PowerPoint d’origine n’étant pas disponible, la page est reconstruite en HTML puis convertie en PDF, avec les mêmes images (bandeau, portrait, QR code). Mises à jour : « Fédération Nationale des Compagnons du Tour de France », « École CUBIK (anciennement POP) », « Conduite de projet et Lean Durable® », commandes de sous-traitance (miroiterie, chaudronnerie), architectes (Olivier Lempereur, Liaigre), ligne « Méthodes » (Lean, projet A3, conduite de projet). Corrigé : parenthèse manquante dans « La Ferté-Bernard (72) » ; adresse affichée passée à bourletboris.pages-perso.free.fr ; liens cliquables (le PDF précédent n’en avait aucun). À vérifier : le QR code est l’ancien, réutilisé tel quel.
- Parcours : la « Table blanche » devient la « Table SL » de Martin Szekely (2003 ; Corian, nid d’abeilles aluminium, acier inox), lien martinszekely.com/table-sl ; description et og:description : Power BI, Lean, conduite de projet.
- Compétences : « Formation à la conduite de projet et au Lean (2023), dont le projet A3 » ; « Lean » et « A3 » dans les outils.
- Sitemap : compétences datées du 2026-12-07. outils/empreintes.json régénéré.
- Fichiers modifiés : download/CV Boris BOURLET.pdf, parcours.html, competences.html, sitemap.xml, CHANGELOG.md, outils/NOTES-DESIGN.md, outils/empreintes.json.

## v4.15
- Parcours : « A3 » retiré des fondamentaux du Lean (déjà détaillé dans la ligne Projet A3) ; « Lean » et « A3 » ajoutés aux outils (« Obeya » volontairement absent : peu pratiqué).
- Accueil : « Fédération Nationale des Compagnons du Tour de France » dans la frise et les données structurées, comme sur Parcours.
- Fichiers modifiés : index.html, parcours.html, CHANGELOG.md, outils/NOTES-DESIGN.md, outils/empreintes.json.

## v4.14
- Accueil, frise : la pulsation de l’étape « Depuis 2019 » devient continue (71 battements par minute, sans limite). Choix de Boris : il remplace la limite de 5 battements de la v4.13 (WCAG 2.2.2) ; prefers-reduced-motion coupe toujours l’animation.
- Accueil et Parcours : « Commandes de sous-traitance (miroiterie, chaudronnerie) » pour 2005–2007 et ajoutée pour 2007–2019.
- Parcours : conduite de projet (Fondamentaux du Lean : A3, Obeya, X matrix) ; lien de la table ronde de Jean-Michel Frank porté sur « Table ronde ».
- Éco-participation : phrase « multiplié par 3,4 (+ 237 %) » supprimée.
- Version du cache : home.css 26 (accueil seulement, seule page qui change). Sitemap : accueil, parcours et éco-participation datés du 2026-12-07.
- Fichiers modifiés : index.html, parcours.html, eco-participation-rep-ameublement.html, css/home.css, sitemap.xml, CHANGELOG.md, outils/NOTES-DESIGN.md, outils/empreintes.json.

## v4.13
- Accueil, frise du parcours : la dernière puce pulse à 71 battements par minute (période 60/71 = 0,845 s). L’anneau est animé 5 fois (environ 4,2 s) : la règle « animations finies » du lot 7 (WCAG 2.2.2, pas plus de 5 s) est conservée (css/home.css).
- Accueil, frise : « Chinon (37), Fontenay-sous-Bois (94) » ; l’étape 2003–2007 est scindée en deux : 2003–2005 Ébéniste (BMA) et 2005–2007 Technicien bureau d’études (DMA) ; virgule à la place de « | » entre l’entreprise et le diplôme.
- Parcours : liens vers Olivier Lempereur et Liaigre ; description d’ENP-FBT mise à jour (mélaminé, massif et placage) avec deux lignes datées 2003–2005 et 2005–2007 (carte unique conservée) ; « | » remplacé par une virgule dans les titres d’expériences (AGEM, ENP-FBT, Hubert Weinzierl, Nicolas Delmas).
- Parcours, formations : « Fédération Nationale des Compagnons du Tour de France » ; « Conduite de projet et Lean Durable® » à l’École CUBIK (anciennement POP), avec lien, et le contenu du support (Lean, projet A3, Obeya, rôles, communication, changement) ; Power BI chez Partenaire Formation, avec lien, et le contenu du support (Power Query, modèle en étoile, DAX, visuels, filtres).
- Étude de cas éco-participation : chiffre clé « × 3,4 » et ligne « Hors périmètre » supprimés ; les chiffres clés passent à trois cartes (modificateur .kpi-3, css/pages.css).
- Versions du cache : home.css 25, pages.css 21. Sitemap : accueil daté du 2026-12-06. outils/empreintes.json régénéré.
- Fichiers modifiés : index.html, parcours.html, eco-participation-rep-ameublement.html, css/home.css, css/pages.css, les 14 pages HTML (version du cache), sitemap.xml, CHANGELOG.md, outils/NOTES-DESIGN.md, outils/empreintes.json.

## v4.12
- Contrastes (audit Impeccable) : sur les cartes jaune et cuivre de l’accueil, le numéro et le texte n’ont plus d’opacité réduite (3,9:1 et 4,4:1 passent au-dessus de 4,5:1) ; même correction pour la légende des chiffres clés de l’étude de cas ERP (css/home.css, css/pages.css).
- Plan du hero : les cinq barres d’étape passent de 22 à 28 px de haut (cible tactile WCAG 2.5.8 d’au moins 24 px).
- Frise du parcours : les étapes pas encore atteintes restent lisibles (opacité 0,7 au lieu de 0,45).
- Halos lumineux (frise du parcours, flux ERP, puce « dernière étape ») : la lumière tombe maintenant vers le bas (décalage et flou doux) au lieu d’un halo centré ; la pulsation de la dernière étape anime un anneau (opacité et échelle) au lieu d’une ombre, plus léger pour le navigateur.
- Menu mobile : fondu à droite tant que des liens restent à faire défiler (js/site.js, css/home.css).
- CSS mort retiré de css/site.css (.hero, .hero-band, .strip, .banner, .feature, .about, .facts) et .stage-tint de home.css ; images/slider.jpg supprimée (plus utilisée).
- Versions du cache : site.css 6, home.css 12, pages.css 6, site.js 5 ; outils/empreintes.json régénéré.
- Fichiers modifiés : css/site.css, css/home.css, css/pages.css, js/site.js, les 14 pages HTML (version du cache), CHANGELOG.md, outils/empreintes.json. Supprimé : images/slider.jpg.
- Critique complet (F1 à F7) :
  - Chiffres clés de l’étude de cas : « 12 000+ » et « 20 000+ » ne se coupent plus (espace insécable, une seule ligne, taille ajustée).
  - Contact : écart de 12 px entre « M’écrire » et « Profil LinkedIn ».
  - Flèches « → » liées au dernier mot du lien (plus de flèche seule à la ligne), sur toutes les pages.
  - Compétences : cartes regroupées en trois familles, une couleur par famille (Produit et fabrication, ERP et données, Cadre et qualité) ; le cuivre reste la couleur de l’action.
  - Accueil : lien « Télécharger le CV (PDF) » à côté des boutons du hero.
  - Mobile : bandeau cookies plus compact (164 à 136 px) et sous-titre de l’en-tête masqué.
  - Versions du cache : home.css 13, pages.css 7.
- Lot 3 (palette, mouvement, lisibilité) :
  - Palette : le cuivre ne sert plus qu’aux actions (boutons, focus), aux puces et au tracé du plan ; il quitte les cartes (piliers de l’accueil, chiffres clés, compétences). Piliers : teal profond, teal, brume (#cfeae5), jaune. Chiffres clés : teal profond, avec le « −50 % » en jaune.
  - Teal profond #18534f devient #134843 et teal #226d68 devient #25736c : contraste entre les deux de 1,45:1 à environ 1,85:1, texte menthe toujours au-dessus de 4,5:1.
  - Menu mobile : fondu à gauche et à droite selon la position, page courante ramenée à l’écran, une invitation (léger va-et-vient) par session, aucune sous prefers-reduced-motion.
  - Survol aligné sur taste-skill : bouton +1 px et appui −1 px à l’échelle .985, carte liée +2 px, photo 1,03, flèche +3 px ; uniquement pour un pointeur fin ; les cartes sans lien ne se soulèvent plus.
  - Actualités et pages de texte : mesure de lecture limitée à 72 caractères.
  - Versions du cache : home.css 14, pages.css 9, site.css 7, site.js 6, motion.css 2.
- Lot 4 (images, bords, mobile) :
  - Images en WebP avec repli JPG (balise <picture> et image-set dans le CSS) : hero 449 → 291 Ko, hero mobile 180 → 109 Ko, vignettes de projets environ 45 % plus légères. Les JPG restent pour les anciens navigateurs et l’image de partage.
  - Compétences : la carte « Concevoir » devient large avec deux vraies photos (établi avec plans, banque d’accueil en atelier) ; images/competences/ ajouté.
  - Bords cohérents : sur Contact, Parcours, Actualités et les études de cas, le texte part du même bord gauche que le logo (colonne de 800 px conservée, plus de centrage).
  - Hero : l’animation de fond et le flou du plan se mettent en pause hors écran et quand l’onglet est caché.
  - Mobile : barre d’accès rapide « CV (PDF) » et « M’écrire », visible une fois le haut de page passé, masquée sur Contact et pendant le bandeau cookies.
  - Projet « module d’accueil cintré pour concessions automobiles » : plan technique fixe (tracé, cotes, coupe A–A) sous la fiche. À confirmer : ce plan est celui de l’accueil, pas forcément le plan réel du projet.
  - Correctif : home.js ne traite plus un plan fixe comme le plan animé de l’accueil.
  - Versions du cache incrémentées (home.css, pages.css, site.js, home.js).
- Lot 5 (règles de design de l’image, 20 règles) :
  - Photo de la banque d’accueil : trois visages floutés (originale conservée hors du site).
  - Compétences : la banque d’accueil illustre « Concevoir », l’établi avec plans illustre « Développer des produits » ; « Chiffrer et planifier » en pleine largeur.
  - Plan fixe retiré de la page du projet concessions automobiles (il ne correspondait pas au projet).
  - Étiquettes en casse de phrase (plus de majuscules ni d’espacement de lettres) : kickers, tags de cartes, fiche projet, dates des actualités, légende du plan.
  - Titres à interligne serré (1,15) ; espace au-dessus des titres de cartes supérieur à l’espace en dessous.
  - Ombres multiples et teintées de la palette (3 couches légères) ; gris et blancs neutres remplacés par les teintes de la palette ; survols en menthe plutôt qu’en blanc pur ; voiles sur la photo en teal très sombre au lieu de brun.
  - Boutons : texte environ 0,4 fois la hauteur, marges latérales supérieures aux marges verticales, bouton principal nettement plus gros que le secondaire (19 px contre 16 px), 44 px de hauteur minimale sur écran tactile.
  - Libellés qui disent l’action : « Voir mon profil LinkedIn », « Télécharger le CV ».
  - Padding des cartes : côtés supérieurs au haut ; alignement sur la ligne de base (fiches et expériences) ; chiffres à chasse fixe.
  - Logo mobile : zone cliquable portée à 34 px.
- Lot 6 (hauteurs identiques) :
  - Bandeau « bois » : même hauteur sur les 13 pages hors accueil (les 38 autres fichiers .html ne sont que des redirections vers elles ; 440 px en bureau, 400 px en mobile), quelle que soit la longueur du titre ; variable --ph-h dans css/pages.css. Le texte est calé en bas du bandeau.
  - Bandeaux des cartes projets (photo ou texte) : 256 px partout, page Projets et accueil ; variable --band-h. La carte vedette de l’accueil (étude de cas ERP) fait aussi 256 px en deux colonnes ; en une colonne, son panneau de flux fait déjà 256 px.
  - Vérifié à 9 largeurs d’écran (320 à 1920 px, repris à 200 % de taille de texte ensuite) : une seule hauteur par largeur, titres jamais sous l’en-tête.
- Lot 7 (Modern Web Guidance, guides lus en local, le moteur npx étant hors ligne) :
  - Correctif : le préchargement du hero pointait encore vers les JPG alors que le CSS charge les WebP (hero téléchargé en double) ; il charge maintenant uniquement le WebP, avec fetchpriority élevée, sur l’accueil et sur les 13 pages réelles.
  - Texte en rem : la taille de base (18 px, 17 px et 16 px en mobile) passe en rem pour suivre la taille de texte choisie par le visiteur ; ajout de <meta name="text-scale"> pour suivre l’échelle de texte du système.
  - Hauteurs fixes en rem : bandeaux bois (27,5 rem, 25 rem en mobile) et bandeaux de cartes (16 rem) grandissent avec le texte tout en restant identiques d’une page à l’autre.
  - Animations finies (WCAG 2.2.2, pas de mouvement automatique de plus de 5 s sans pause) : le zoom lent du hero dure 4,8 s une seule fois, la pulsation de la frise et le défilement du flux ERP s’arrêtent après 2 cycles.
  - text-wrap : titres équilibrés (balance), paragraphes sans mot seul en fin (pretty).
  - Transition douce entre pages (@view-transition), en-tête stable, désactivée sous prefers-reduced-motion ; aucun effet sur Firefox.
  - Titre des pages mobiles à 1,9 rem sous 400 px de large pour ne pas passer sous l’en-tête.
  - Non appliqué volontairement : règles de préchargement (speculation rules), car elles exigent un script dans la page et une CSP plus permissive (le vérificateur d’intégrité les refuserait).
- Lot 8 (contenu : éco-participation et parcours) :
  - Étude de cas éco-participation complétée à partir de la procédure interne : produits concernés (REP Ameublement, REP PMCB, exclusions), méthodes de calcul par famille de produits, calcul dans l’ERP, gestion d’un changement de barème, contrôles et déclaration trimestrielle, prime IMR, « Qui fait quoi » par fonction.
  - Graphique du nombre de codes d’éco-participation possibles (36 353 en 2020, 72 134 en 2024, 75 436 en 2025, 122 546 en 2026, 119 853 en 2027) : SVG statique accessible, sans style en ligne ; indicateurs et descriptions mis à jour.
  - Volontairement absents de la page : noms des collègues, chemins de fichiers internes, liste de diffusion, détails propres à l’autre société du groupe.
  - Parcours : ENP-FBT (agencement pour cabinets d’architectes), Hubert Weinzierl (rééditions de meubles de designers, avec liens vers les fiches Transat Eileen Gray, table ronde Jean-Michel Frank, chaise Cork et table blanche) et Nicolas Delmas reformulés ; liens vérifiés avant publication.
  - Mobile : la barre d’accès rapide tient sur une ligne (bouton « Télécharger le CV » à largeur naturelle).
  - Sitemap : dates de modification des deux pages mises à jour.

## v4.11
- Corrections : « PCMB » devient « PMCB » (acronyme officiel de la filière REP produits et matériaux de construction du secteur du bâtiment) sur toutes les pages.
- Power BI : formation de 21 h (2026) et tableaux de bord pour la direction du site et le marketing, sur Compétences, Parcours et l’accueil ; « Power BI (formation) » devient « Power BI ».
- Retraits : « 600 000 pièces bois par an » (remplacé par 180 utilisateurs au quotidien), « tables de plusieurs millions de lignes », projet « Documentation de l’ERP » (180 pages).
- Séparateur « · » remplacé par « | » (en-tête, pied de page, étiquettes, parcours) ou par des virgules et points-virgules (listes de matériaux, salons, employeur et lieu).
- Accueil : ligne « Technicien développement produit » plus grande (css/home.css, version du cache passée à 10).
- Fichiers modifiés : les 14 pages qui chargent home.css, css/home.css, sitemap.xml, CHANGELOG.md, outils/empreintes.json.

## v4.10
- Chiffres AGEM : plus de 20 000 commandes par an (au lieu de 22 000+), plus de 300 clients actifs dont un réseau de 80 magasins franchisés, plus de 12 000 articles, plus de 4 000 matériaux. Mis à jour sur l’accueil, Projets et l’étude de cas ERP.
- Groupe CMAI : une phrase dans « Ce que j’apporte » (leader français de l’aménagement intérieur sur mesure et de la menuiserie intérieure, plus de 1 600 salariés, 12 sites dont quatre en France, 200 M€ de chiffre d’affaires, 60 % France, 30 % Espagne, 10 % export). Pas de gros chiffres : le site reste centré sur Boris. Ajouté aussi aux données structurées et à llms.txt.
- Mouvements (css/motion.css, js/motion.js) : sorties d’ease-out, 30 ms entre éléments successifs, appui des boutons à 0,97, sorties 20 % plus courtes que les entrées, panneau cookies à 0,95 qui entre et sort depuis son déclencheur, impulsion de réussite sur « M’écrire », trait de navigation partagé d’une page à l’autre (étiré de 12 %, trajet en arc, ease in-out), apparitions avec un peu de poids (flou léger), nom d’étape du plan en fondu croisé. Aucun ressort ni rebond. prefers-reduced-motion respecté.
- Relecture des textes (humanizer) : phrases plus directes, répétitions et tournures « pas X mais Y » retirées, anciens chiffres (« environ 12 000 », « d’plus de ») corrigés, description du groupe CMAI alignée sur l’accueil et le parcours, « 25 ans » partout.
- Sécurité : audit source (voir SECURITY-AUDIT.md hors du dossier en ligne). CV PDF téléchargeable remplacé (il affichait encore 22 000+ commandes). Lecture du stockage de session validée dans motion.js.
- SEO : titres de 60 caractères au plus et metas de 160 au plus sur toutes les pages, fil d’Ariane en données structurées sur toutes les pages intérieures, pages de redirection en noindex, image du hero préchargée, sitemap daté du 2026-12-01.
- Fichiers modifiés : toutes les pages HTML, css/home.css, js/site.js, js/home.js, llms.txt, sitemap.xml, outils/empreintes.json. Nouveaux : css/motion.css, js/motion.js.

## v4.09
- Sécurité (inspirée de l’attaque Optimizely du 16 novembre 2026, rapport Report URI) : la politique CSP de toutes les pages est resserrée (frames, workers, manifest interdits ; attributs d’évènement de script interdits) ; toujours aucun `unsafe-inline`, `unsafe-eval` ni `strict-dynamic`, et seul Google Tag Manager reste autorisé en script externe, après consentement.
- js/site.js : garde anti-clickjacking (la page se masque et tente de sortir du cadre si un autre site l’affiche dans une iframe) ; le chargement de Google Tag Manager précise sa politique de referrer.
- Nouveau, à garder sur ton ordinateur (ne pas mettre en ligne) : outils/verifier_site.py et outils/empreintes.json, qui comparent le site en ligne avec ta copie de référence (empreintes SHA-256) et signalent tout script, iframe ou formulaire inattendu.
- Fichiers modifiés : toutes les pages HTML (CSP et version du cache), js/site.js, outils/, CHANGELOG.md.

## v4.08
- Nouvelle photo du bois en haute définition (images/bois-hero.jpg et bois-hero-m.jpg pour mobile, remplace slider.jpg dans le CSS) ; le voile n’est plus teinté vert mais sombre et neutre, limité côté texte ; la bande 2001/2007/2019 passe en teal uni sous la photo.
- Accueil, frise : « Technicien bureau d’études » · « AGEM · groupe CMAI ».
- Page Parcours : suppression de la ligne « Évolution interne : poste proposé après le départ d’un collègue, accepté en 2019 ».
- Fichiers modifiés : css/home.css, css/pages.css, index.html, parcours.html, pages HTML (version du cache), images/bois-hero*.jpg, CHANGELOG.md.

## v4.07
- Boutons, cartes et puces cuivre en aplat (plus de dégradé ni d’effet de volume) ; la dernière puce de la frise reste lumineuse, en cuivre clair uni.
- Fichiers modifiés : css/home.css, css/pages.css, pages HTML (version du cache), CHANGELOG.md.

## v4.06
- Toutes les pages intérieures refaites dans la charte teal/menthe/jaune/cuivre : compétences, projets, parcours, actualités, contact, mentions légales, étude de cas ERP, éco-participation et les cinq fiches projet (contenus inchangés). Nouveau css/pages.css.
- Bandeau de titre : le bois reste visible (couleurs naturelles), voile sombre limité côté texte ; même principe sur l’accueil, avec le plan sur un calque translucide.
- Liens : couleur de survol vérifiée sur toutes les pages (plus de lien vert sur vert dans l’en-tête et le pied de page).
- Plan du hero : les cinq barres sont cliquables pour choisir l’étape (le nom de l’étape s’affiche) ; sans clic, le plan avance seul.
- Cuivre plus métallique (dégradé) pour les boutons, puces et cartes ; dernière puce de la frise en cuivre incandescent.
- CV : nouveau PDF pour le site (sans téléphone ni e-mail) dans download/. Les deux CV PowerPoint sont livrés à part.
- Fichiers modifiés : index.html et toutes les pages ci-dessus, css/home.css, css/pages.css, js/home.js, download/CV Boris BOURLET.pdf, CHANGELOG.md.

## v4.05
- Accueil : nouvelle palette teal profond #18534f, teal #226d68, menthe #ecf8f6, jaune #feeaa1, cuivre #d6955b (texte courant : teal très foncé #0f2f2c, dérivé).
- Hero teal avec photo du bois teintée teal ; plan en jaune ; un seul bouton principal (cuivre).
- Compétences en quatre cartes unies (une couleur de la palette chacune) ; chiffres avec une barre de couleur ; parcours et contact sur bandes sombres empilées aux angles arrondis.
- Frise du parcours : puces cuivre, dernière puce jaune lumineuse qui pulse.
- Fichiers modifiés : index.html, css/home.css, CHANGELOG.md.

## v4.04
- Accueil : nouvelle palette, volontairement éloignée de celle du logo Quadro : fond encre, accent bleu pervenche, touche lilas (années, dernier poste, coupe A–A). La photo du bois est teintée indigo.
- Fichiers modifiés : index.html, css/home.css, CHANGELOG.md (polices et JS inchangés).

## v4.03
- Accueil : nouvelle identité inspirée de la charte Quadro (sans la reprendre) : fond ardoise, accent céladon, safran en touche, titres en Barlow Light (police auto-hébergée proche de l’Interstate de la charte), cartes et portrait aux angles arrondis « arche ».
- Photo du bois du hero passée en nuances de gris teintées ardoise (le marron disparaît, la texture reste).
- Plan 2D du hero refait : une banque cintrée avec retour droit. Les rayons R 1 800 et R 1 200 partent maintenant du vrai centre de l’arc ; cotes, axes, angle 90°, coupe A–A et cartouche s’ajoutent par étapes (les deux dernières au scroll). Compteur d’étapes sous le plan.
- Titre du hero animé mot à mot ; frise du parcours : nœuds arrondis, dernier poste en safran, alignement corrigé sur mobile ; « Depuis 2019 » à la place de « 2019 – aujourd’hui ».
- Polices : fonts/ ne contient plus que Barlow (supprimer fraunces-* et inter-* de la v4.02 si elles sont encore en ligne).
- Fichiers modifiés : index.html, css/home.css, js/home.js, fonts/, CHANGELOG.md. Autres pages inchangées.

## v4.02
- Accueil refaite (index.html) : thème sombre cuivre/bois, titres en Fraunces et texte en Inter, auto-hébergées (fonts/, licence OFL), donc sans Google Fonts ni requête externe.
- Hero animé : titre qui se lève ligne par ligne, plan technique d’un panneau cintré qui se dessine à l’ouverture, parallaxe de la photo et lueur qui suit le pointeur.
- Nouvelle section « En chiffres » avec compteurs animés ; compétences en cartes à lueur ; projet ERP mis en avant ; frise du parcours qui se trace au scroll.
- Textes de l’accueil resserrés (relecture humanizer), faits et chiffres inchangés.
- Nouveaux fichiers : css/home.css, js/home.js (chargés uniquement par l’accueil). site.css, site.js et les autres pages ne changent pas. CSP inchangée, prefers-reduced-motion respecté.

## v4.01
- Nouvelle page Actualités (actualites.html) : évolutions de l’offre d’aménagement AGEM (pieds, bandes LED, lits relevables LR9 et LR10 et chêne massif lamellé-collé abouté), en novembre et octobre 2026. Aucun fournisseur, prix ni calendrier à venir cités.
- Navigation : lien « Actualités » ajouté entre Projets et Parcours sur toutes les pages principales.
- Sitemap et llms.txt : page Actualités ajoutée.

## v3.12
- CV téléchargeable (download/CV Boris BOURLET.pdf) : nouvelle version V6 « web » (bandeau bois, couleurs du site, portrait, chiffres clés, parcours et formations restructurés, QR code vers le site, liens cliquables), sans e-mail ni téléphone, conformément à la politique de confidentialité du site.
- Liens externes et PDF : ouverture dans un nouvel onglet (target="_blank" + rel noopener) ; petite flèche ↗ sur les liens texte, dont le texte alternatif « (nouvel onglet) » n'est lu que par les lecteurs d'écran, jamais affiché (css/site.css, version ?v=5 dans les pages modifiées).
- Parcours : méthode de développement produit (analyse des solutions concurrentes, prototypage, validation technique, essais de résistance, documentation), tarification des produits complexes, environ 180 collaborateurs utilisateurs des données (dont 30 au service client), détail du bureau d'études 2007–2019 (devis, nomenclatures, dossiers de pose).
- Compétences : « Développer des produits » et « Chiffrer et planifier » alignés sur le parcours.
- Projets : encart « Ma méthode » en tête de « Produits développés chez AGEM ».
- Accueil : phrase de synthèse « transformer les besoins métier en données, règles et paramétrages exploitables, du chiffrage à la fabrication ».
- Mesure d'audience : identifiant du conteneur Google Tag Manager remplacé par GTM-T88DM7QF dans js/site.js (chargement toujours soumis au consentement) ; js/site.js?v=2 dans les pages pour forcer le rafraîchissement.
- Partage : image d'aperçu 1200×630 (images/og-boris-bourlet.jpg) pour l'accueil, Compétences, Contact, Parcours, Projets, Étude de cas et Éco-participation (aperçu des liens sur LinkedIn et autres réseaux).
- CV : le QR code porte un paramètre de suivi (utm_source=cv, utm_medium=qr, utm_campaign=papier ou web) pour mesurer les visites dans Google Analytics.
- Google Search Console : balise de vérification (google-site-verification) ajoutée dans le <head> de l'accueil.
- Sitemap : dates de modification mises à jour (accueil, compétences, projets, parcours).

## v3.11
- Page Projets : titre « Projets » (au lieu de « Projets de conception »), nouvelles sections « Produits développés chez AGEM » et « Veille en salons professionnels ».
- Compétences : bloc « Développer des produits » raccourci, détails déplacés dans Projets.
- Parcours : lien du site de l'entreprise sur l'expérience AGEM 2007–2019 ; liens vers le lycée du Pays d'Aunis, l'IFA de Fougères et les Compagnons du Tour de France.

## v3.10
- Non-conformités : « −50 % de non-conformités (2021–2026) » partout.
- Éco-participation : « 11 chiffres » retiré (carte et chiffres clés), remplacé par « Chaque année : mise à jour du barème ».
- Compétences : produits développés (lits relevables, tables escamotables, pied de socle, porte à cadre).
- Gamme cuisine : composition de la gamme (517 meubles, 423 « sans poignée », 34 vides).

## v3.9
- CMAI présenté comme « leader européen » (et non plus « leader français ») dans le parcours.

## v3.8
- Lien vers le site officiel du groupe CMAI (accueil, parcours, étude de cas ERP).

## v3.7
- Adresse du site : passage à https://bourletboris.pages-perso.free.fr (balises canoniques, sitemap, robots.txt, llms.txt, données structurées) ; les visiteurs de l'ancienne adresse http sont redirigés.
- Contexte employeur : groupe CMAI, réseau Quadro (Meilleure Marque 2026 en agencement d'intérieur) sur l'accueil, le parcours et l'étude de cas ERP.
- Liens vers les sites officiels de Quadro, EcoMaison, Kesseböhmer (Conero) et Domus Line (sans suivi, sans référent).

## v3.6
- Mesure d'audience : Google Tag Manager chargé uniquement après accord (bandeau Accepter / Refuser de même poids, choix mémorisé 6 mois, bouton « Gérer mes cookies » en pied de page, respect de « Ne pas me suivre »). Mentions légales mises à jour.
- Hébergeur corrigé : Free SAS, 16 rue de la Ville l'Évêque, 75008 Paris.
- SEO : titre et description de l'accueil, données structurées (WebSite, ProfilePage), sitemap avec dates, llms.txt, balise robots, redirections des anciennes adresses du site vers les nouvelles pages.
- Compétences : apports concrets des salons (configurateurs, gamme Conero de Kessebohmer, éclairage Domus Line, tendances).

## v3.5
- RGPD : page « Mentions légales et confidentialité » (aucune donnée collectée, aucun cookie, aucun contenu tiers), lien dans le pied de page de chaque page.
- Sécurité et confidentialité : politique de sécurité du contenu (aucune ressource externe autorisée), pas d'envoi du site d'origine aux liens externes, métadonnées supprimées de toutes les images (15 contenaient une position GPS).
- Portrait ajouté sur l'accueil (recadré, sans métadonnées).
- Chiffres : « plus de 50 % de non-conformités en moins » (2021–2026), 12 000 articles et 4 000 matériaux confirmés.
- Gamme cuisine détaillée (ouverture début 2025) ; évolution interne de 2019 ajoutée au parcours ; salons professionnels cités dans Compétences ; texte de la page Contact simplifié.

## v3.4
- Accueil : la bande de repères (2001 / 2007 / 2019) est superposée à l'image bois de l'en-tête, qui n'est plus dupliquée.
- AGEM présenté comme un industriel de l'aménagement intérieur (réseau d'environ 80 magasins spécialisés et clients diffus), et non plus comme un simple agenceur. La marque du réseau n'est pas citée, en attente de l'accord d'AGEM.
- Nouvelle étude de cas : éco-participation (REP Ameublement, REP PCMB).
- Projets : filtres (Tous / ERP et données / Conception) et section « Autres projets menés chez AGEM » (démarche qualité, gamme cuisine, Biblio'Tech, digitalisation des commandes, documentation de l'ERP).
- Compétences : blocs Réglementation et RSE, Qualité et projets ; calcul des PRI ajouté au bloc ERP.
- Parcours : références éco-participation et projets ; formations Power BI (2026) et conduite de projet (2023).
- Sitemap mis à jour ; aucun lien cassé.
