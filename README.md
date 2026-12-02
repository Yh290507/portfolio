# Portfolio de Jean-Horeb Sihouli

Portfolio personnel de Jean-Horeb Sihouli (YH), étudiant en Licence 2 génie logiciel à l’Institut Ivoirien de Technologie (IIT), à Grand-Bassam, en Côte d’Ivoire.

## Contenu du site

Le site est une seule page qui se parcourt en défilant, avec cinq rubriques : Accueil, À propos, Projets, CV et Contact. Il existe en français et en anglais (bouton `EN` / `FR` dans la navigation).

- **Accueil** : présentation et panneau en direct (heure de Grand-Bassam, météo, dernière écoute Spotify, choix d’ambiance).
- **À propos** : bio, formation à l’IIT et ce que je fais.
- **Projets** : trois projets, chacun avec une démo interactive qui utilise des données d’exemple (comparateur de prix, simulation d’un emprunt dans BiblioIIT, formats d’export de l’Amazon Web Scraper), une fenêtre d’architecture et le lien vers le dépôt GitHub.
- **CV** : bande défilante des technologies (sa vitesse suit le défilement de la page), langues, façon de travailler, téléchargement du PDF et liste des dépôts GitHub récupérée en direct avec l’API publique de GitHub.
- **Contact** : coordonnées et formulaire révélé à la demande, qui prépare un courriel dans l’application de messagerie du visiteur. Le formulaire n’envoie pas de données à un serveur.

## Projets présentés

- **Comparateur de prix multi-enseignes** : application Python en MVC qui compare les offres de plusieurs commerces à Abidjan et exporte les résultats.
- **BiblioIIT** : application de gestion de bibliothèque, organisée autour des services, des règles métier et d’une base SQLite.
- **Amazon Web Scraper** : projet Python utilisant Selenium pour l’extraction, le nettoyage et l’export de données produit en CSV, JSON et Excel.

## Technologies et outils

Les icônes de technologies sont fournies par [Devicon](https://devicon.dev/).

- **Langages et web :** Python, C, C#, Java, JavaScript, SQL, HTML5 et CSS3.
- **Données et outils :** SQL Server, SQLite, MySQL, Tailwind CSS, Git, GitHub et Visual Studio Code.
- **Méthodes :** MVC, Service-Repository et tests avec Pytest.

Le site est écrit en HTML, CSS et JavaScript, avec **Three.js** (sculpture 3D interactive du monogramme `YH` en obsidienne avec particules et impulsion au clic), **GSAP + ScrollTrigger** (ouverture masquée du titre, tracé des filets au scroll, volets `clip-path`, déclaration illuminée mot par mot, galerie horizontale épinglée avec parallaxe et décodage de métriques) et **Lenis** (défilement inertiel synchronisé). Les polices (`Cormorant Garamond`, `IBM Plex Sans`, `JetBrains Mono`) viennent de Google Fonts. Il inclut aussi un aperçu PDF intégré du CV en modale, une palette clavier discrète `Ctrl + K` / `⌘ + K`, le switch `FR / EN` et le panneau « Fais-en le tien ». Le portfolio est statique et prêt pour GitHub Pages.
## Vidéo explicative du portfolio

[Voir la vidéo de présentation et d’explication du portfolio](https://www.loom.com/share/935c01332efd401e9c461b861e5672fb).

## Structure du dépôt

```text
.
├── index.html
├── README.md
└── assets/
    ├── css/
    │   └── style.css
    ├── docs/
    │   └── cv.pdf
    └── js/
        └── script.js
```

## Lancer le portfolio en local

Ouvrez `index.html` dans un navigateur. Pour charger les ressources et prévisualiser le PDF dans des conditions proches d’un site hébergé, lancez un serveur local, par exemple avec l’extension **Live Server** de Visual Studio Code.

Pour actualiser le CV, remplacez `assets/docs/cv.pdf` en conservant ce nom de fichier. Le bouton de la rubrique **CV** télécharge ce PDF ; l’aperçu présenté directement sur le site est une composition numérique intégrée à la page.

## Publier sur GitHub Pages

### Envoyer les changements d’un dépôt déjà relié à GitHub

Depuis le dossier du projet, vérifiez le dépôt distant, puis envoyez vos modifications :

```bash
git status
git add .
git commit -m "Mettre à jour le portfolio"
git push origin main
```

Si `git status` indique qu’il n’y a rien à valider, aucun nouveau commit n’est nécessaire. Si GitHub demande une authentification, connectez-vous avec GitHub CLI ou configurez une clé SSH.

### Publier le projet pour la première fois

1. Créez un dépôt sur GitHub. Pour obtenir l’adresse `https://<utilisateur>.github.io`, nommez-le `<utilisateur>.github.io`. Pour un dépôt nommé autrement, l’adresse contiendra aussi le nom du dépôt. Pour cette méthode, créez le dépôt sans ajouter de README, de licence ou de `.gitignore` depuis GitHub.
2. Dans le terminal, placez-vous à la racine du projet, là où se trouve `index.html`. Initialisez Git uniquement si ce dossier n’est pas déjà un dépôt, puis ajoutez le dépôt distant :

   ```bash
   git init -b main
   git add .
   git commit -m "Créer le portfolio personnel"
   git remote add origin https://github.com/<utilisateur>/<nom-du-depot>.git
   git push -u origin main
   ```

   Si Git est déjà initialisé, ne relancez pas `git init`. Vérifiez le remote avec `git remote -v`. S’il n’existe pas encore, ajoutez-le avec `git remote add origin https://github.com/<utilisateur>/<nom-du-depot>.git`. Si un remote `origin` pointe vers la mauvaise adresse, corrigez-le avec `git remote set-url origin https://github.com/<utilisateur>/<nom-du-depot>.git`. Ensuite, envoyez la branche avec `git push -u origin main`.

### Activer et vérifier GitHub Pages

1. Dans le dépôt GitHub, ouvrez **Settings → Pages**.
2. Dans **Build and deployment**, choisissez **Deploy from a branch**.
3. Sélectionnez la branche `main` et le dossier `/ (root)`, puis enregistrez. Le fichier `index.html` doit rester à la racine du dépôt.
4. Attendez la fin du déploiement dans l’onglet **Actions** ou dans **Settings → Pages**, puis ouvrez le lien publié. Vérifiez les rubriques, les liens, le CV et l’affichage sur ordinateur et téléphone.

Pour ce dépôt, l’adresse GitHub Pages est généralement `https://yh290507.github.io/portfolio/` une fois Pages activé. Après chaque mise à jour, répétez `git add .`, `git commit -m "Votre message"` et `git push origin main` ; Pages republiera la branche.

## Contact

**Jean-Horeb Sihouli**

- E-mail : [yogne.sihouli@iit.ci](mailto:yogne.sihouli@iit.ci)
- GitHub : [github.com/Yh290507](https://github.com/Yh290507)
- Localisation : Abidjan / Grand-Bassam, Côte d’Ivoire
