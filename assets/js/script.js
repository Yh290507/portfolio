document.addEventListener('DOMContentLoaded', () => {
  const html = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  // -------------------------------------------------------
  // 1. Dictionnaire bilingue FR / EN
  // -------------------------------------------------------
  const i18n = {
    fr: {
      'nav.home': 'Accueil',
      'nav.about': 'À propos',
      'nav.projects': 'Projets',
      'nav.cv': 'CV',
      'nav.contact': 'Contact',
      'nav.menuLabel': 'Navigation',
      'hero.avail': 'Disponible pour un stage, Grand-Bassam',
      'hero.title': '<span class="mask-line"><span class="title-line">Je transforme</span></span><span class="mask-line"><span class="title-line">les données en</span></span><span class="mask-line"><span id="hero-zoom-line" class="title-line title-soft"><span id="hero-zoom-o">o</span>utils utiles.</span></span>',
      'hero.tileHour': 'HEURE',
      'footer.backTop': 'Retour en haut ↑',
      'hero.desc': "Jean-Horeb Sihouli, étudiant en génie logiciel à l'Institut Ivoirien de Technologie. Applications Python, collecte de données et interfaces web.",
      'hero.ctaProjects': 'Explorer les projets',
      'hero.ctaCv': 'Télécharger le CV',
      'hero.scrollCue': 'Faire défiler',
      'live.music': 'Dernière écoute',
      'about.manifesto': "Chaque projet part d'un problème réel. Je découpe le besoin, je structure la logique en couches testables, puis je façonne une interface qui donne envie de s'en servir.",
      'tl.heading': 'Mon évolution',
      'tl.sub': "De mes premières lignes en L1 jusqu'au génie logiciel en L2, et le cap sur 2027.",
      'tl.s1Date': '2024 — 2025 · IIT GRAND-BASSAM',
      'tl.s1Title': 'De la base à la logique',
      'tl.s1Badge': 'Licence 1',
      'tl.s1Desc': "Découverte des fondations de la programmation en C, Python et Java, accompagnée des bases du développement web en HTML, CSS et d'une première approche de JavaScript.",
      'tl.s2Date': '2025 · TRANSITION L1 → L2',
      'tl.s2Title': 'Structurer sa méthode',
      'tl.s2Badge': 'Évolution',
      'tl.s2Desc': "Après les premières bases, place à la rigueur : apprendre à organiser sa réflexion, structurer son code proprement et passer progressivement des exercices guidés à une vraie autonomie technique.",
      'tl.s3Date': '2025 — 2026 · EN COURS',
      'tl.s3Title': 'Monter en puissance en génie logiciel',
      'tl.s3Badge': 'Licence 2',
      'tl.s3Desc': "Entrée en L2 avec l'approfondissement de Python et la découverte de frameworks dont Django, l'algorithmique avancée avec la notation Big O, l'architecture logicielle et la conception de ce portfolio.",
      'tl.s4Date': 'CAP SUR 2027 · PROCHAINE ÉTAPE',
      'tl.s4Title': 'Stage, travail en équipe et approfondissement',
      'tl.s4Badge': 'Objectif',
      'tl.s4Desc': "Intégrer une équipe technique en stage pour préparer l'entrée en milieu professionnel, confronter mes méthodes au terrain et continuer à approfondir mes compétences en développement.",
      'about.title': 'À propos',
      'about.bio': "Je suis étudiant en deuxième année de génie logiciel à l'IIT, à Grand-Bassam. Je travaille surtout sur des outils Python orientés données, des architectures propres (MVC, service et dépôt) et des sites web sur mesure.",
      'about.where': "Grand-Bassam, Côte d'Ivoire",
      'about.eduTitle': 'Formation',
      'about.l2Date': '2025 à 2026',
      'about.l2Title': 'Licence 2, génie logiciel et informatique',
      'about.l2Desc': 'Conception logicielle (MVC, Clean Architecture), persistance SQL (SQLite, SQL Server, MySQL), tests unitaires, algorithmique.',
      'about.l1Title': 'Licence 1, tronc commun informatique',
      'about.l1Desc': 'Algorithmique en C et Python, structures de données, architecture des machines, bases du web et initiation à Flutter.',
      'about.doTitle': 'Ce que je construis',
      'about.s1Title': 'Interfaces web',
      'about.s1Desc': 'Pages responsives en HTML, CSS et JavaScript, pensées autant pour le geste tactile que pour le grand écran.',
      'about.s2Title': 'Architecture logicielle',
      'about.s2Desc': 'Code découpé par responsabilités (MVC, service et dépôt) et couvert par des tests Pytest.',
      'about.s3Title': 'Données et automatisation',
      'about.s3Desc': "Scripts Python d'extraction, nettoyage et export (CSV, JSON, Excel), connectés à SQLite ou SQL Server.",
      'about.s4Title': "Design d'interaction",
      'about.s4Desc': 'Transformer un outil technique en expérience claire, réactive et mémorable.',
      'projects.title': 'Projets choisis',
      'projects.hint': 'Défile pour traverser les trois démos',
      'projects.swipe': 'Glisse ↔',
      'projects.arch': 'Architecture',
      'projects.repo': 'Code sur GitHub',
      'proj.comp.meta': 'Python, architecture MVC, 2026',
      'proj.comp.title': 'Comparateur de prix',
      'proj.comp.desc': "Analyse comparative entre Marché Lagune, Baobab Shop et Comptoir Ivoire. Indexation par dictionnaire en O(H + Q), détection automatique des écarts de 10 % ou plus et export des rapports.",
      'proj.comp.kpi': 'Complexité de recherche',
      'proj.comp.kpi2': "Seuil d'anomalie",
      'proj.biblio.meta': 'Python, Service-Repository, SQLite',
      'proj.biblio.title': 'BiblioIIT',
      'proj.biblio.desc': "Système de gestion de bibliothèque universitaire conçu pour l'IIT autour d'un fonds de littérature africaine. Interface console, règles de prêt et persistance SQLite strictement découplées.",
      'proj.biblio.kpi': 'Suite Pytest automatisée',
      'proj.biblio.kpi2': 'Persistance relationnelle',
      'proj.amazon.meta': 'Python, Selenium, pipeline ETL',
      'proj.amazon.title': 'Amazon Web Scraper',
      'proj.amazon.desc': "Robot d'extraction automatisée qui parcourt les fiches produit Amazon, nettoie les prix, notes et avis clients, puis structure le jeu de données en CSV, JSON ou Excel.",
      'proj.amazon.kpi': 'CSV, JSON et Excel',
      'proj.amazon.kpi2': 'Collecte automatisée',
      'demo.note': "Données d'illustration pour tester la logique en direct.",
      'demo.pick': 'Choisis un article',
      'demo.cheapest': 'Le moins cher :',
      'demo.gap': 'Écart entre enseignes :',
      'demo.flagged': 'Au-dessus de 10 %, ce produit est signalé dans le rapport.',
      'demo.notFlagged': 'Sous le seuil de 10 %, rien à signaler.',
      'demo.scenario': 'Scénario',
      'demo.sc1': 'Emprunter un livre',
      'demo.sc2': 'Rendre un livre en retard',
      'demo.tests': 'Le dépôt inclut 19 tests unitaires.',
      'demo.format': 'Format de sortie',
      'demo.table': 'Tableau',
      'cv.title': 'Curriculum Vitae',
      'cv.sub': 'Formation, langues, stack technique et activité réelle sur GitHub.',
      'cv.langTitle': 'Langues',
      'cv.fr': 'Français',
      'cv.frLevel': 'Langue maternelle',
      'cv.en': 'Anglais',
      'cv.enLevel': 'Technique et professionnel, B1 à B2',
      'cv.workTitle': 'Méthode',
      'cv.w1Title': 'Collaboration',
      'cv.w1': 'Workflow Git et GitHub, code lisible et revu en équipe.',
      'cv.w2Title': 'Qualité logicielle',
      'cv.w2': 'Tests automatisés avec Pytest et architecture en couches.',
      'cv.docTitle': 'CV complet',
      'cv.docDesc': 'Institut Ivoirien de Technologie, Licence 2 génie logiciel, Grand-Bassam.',
      'cv.quickPreview': 'Aperçu rapide du CV',
      'cv.download': 'Télécharger le PDF',
      'cv.preview': 'Ouvrir dans un onglet',
      'pdf.title': 'Curriculum Vitae — Jean-Horeb Sihouli',
      'cmd.placeholder': 'Rechercher une section, un projet ou une action...',
      'gh.title': 'Activité GitHub récente',
      'gh.link': '@Yh290507 sur GitHub',
      'gh.updated': 'Mis à jour le',
      'gh.langs': 'Langages, en nombre de dépôts',
      'contact.title': 'Parlons de votre projet',
      'contact.sub': "Une idée d'application, un besoin en données ou une offre de stage ? Écrivez-moi directement.",
      'contact.writeTo': "M'écrire à",
      'contact.followMe': 'Me suivre',
      'contact.copy': 'Copier',
      'contact.copied': 'Copié',
      'contact.toggleOpen': 'Ouvrir le formulaire',
      'contact.toggleClose': 'Fermer le formulaire',
      'contact.pName': 'Votre nom',
      'contact.pEmail': 'Votre e-mail',
      'contact.pMsg': 'Détails du projet, contexte, ce dont vous avez besoin',
      'contact.optType0': 'Type de projet',
      'contact.optType1': 'Stage technique',
      'contact.optType2': 'Application web ou portfolio',
      'contact.optType3': 'Script Python, données ou scraping',
      'contact.optType4': 'Autre demande',
      'contact.optTime0': 'Délai souhaité',
      'contact.optTime1': 'Dès que possible',
      'contact.optTime2': 'Dans 1 à 2 mois',
      'contact.optTime3': 'Flexible',
      'contact.send': 'Envoyer',
      'contact.sent': "Votre messagerie va s'ouvrir avec le message prérempli.",
      'modal.tree': 'Arborescence',
      'modal.points': 'Points techniques',
      'modal.close': 'Fermer',
      'custom.title': 'Fais-en le tien',
      'custom.bg': 'Fond',
      'custom.finish': 'Finition des surfaces',
      'custom.frosted': 'Verre dépoli',
      'custom.flat': 'Plat',
      'custom.radius': 'Arrondi',
      'custom.grain': 'Grain',
      'custom.reset': 'Réinitialiser'
    },
    en: {
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.projects': 'Projects',
      'nav.cv': 'Resume',
      'nav.contact': 'Contact',
      'nav.menuLabel': 'Navigation',
      'hero.avail': 'Open to an internship, Grand-Bassam',
      'hero.title': '<span class="mask-line"><span class="title-line">Turning raw</span></span><span class="mask-line"><span class="title-line">data into</span></span><span class="mask-line"><span id="hero-zoom-line" class="title-line title-soft">useful t<span id="hero-zoom-o">o</span>ols.</span></span>',
      'hero.tileHour': 'HOUR',
      'footer.backTop': 'Back to top ↑',
      'hero.desc': 'Jean-Horeb Sihouli, software engineering student at Institut Ivoirien de Technologie. Python applications, data collection and web interfaces.',
      'hero.ctaProjects': 'Explore projects',
      'hero.ctaCv': 'Download resume',
      'hero.scrollCue': 'Scroll to explore',
      'live.music': 'Last played',
      'about.manifesto': 'Every project starts from a real problem. I break down the need, structure the logic into testable layers, and shape an interface people enjoy using.',
      'tl.heading': 'My progression',
      'tl.sub': 'From my first fundamentals in Year 1 to software engineering in Year 2, looking ahead to 2027.',
      'tl.s1Date': '2024 — 2025 · IIT GRAND-BASSAM',
      'tl.s1Title': 'From basics to logic',
      'tl.s1Badge': 'Year 1',
      'tl.s1Desc': 'Learning programming fundamentals in C, Python and Java, alongside web development basics in HTML, CSS and an introduction to JavaScript.',
      'tl.s2Date': '2025 · YEAR 1 → YEAR 2',
      'tl.s2Title': 'Structuring my approach',
      'tl.s2Badge': 'Growth',
      'tl.s2Desc': 'Building on those first foundations with discipline: learning to structure my thinking, write cleaner code and move steadily from guided coursework to real technical autonomy.',
      'tl.s3Date': '2025 — 2026 · IN PROGRESS',
      'tl.s3Title': 'Leveling up in software engineering',
      'tl.s3Badge': 'Year 2',
      'tl.s3Desc': 'Stepping into Year 2 by going deeper into Python and frameworks including Django, tackling advanced algorithms with Big O notation, software architecture and designing this portfolio.',
      'tl.s4Date': 'HEADING TO 2027 · NEXT STEP',
      'tl.s4Title': 'Internship, teamwork and deeper mastery',
      'tl.s4Badge': 'Goal',
      'tl.s4Desc': 'Joining an engineering team for an internship to prepare for professional practice, test my methods on real products and keep deepening my development skills.',
      'about.title': 'About',
      'about.bio': 'I am a second-year software engineering student at IIT in Grand-Bassam. I build data-oriented Python tools, clean architectures (MVC, service and repository) and bespoke web interfaces.',
      'about.where': "Grand-Bassam, Côte d'Ivoire",
      'about.eduTitle': 'Education',
      'about.l2Date': '2025 to 2026',
      'about.l2Title': 'Bachelor year 2, software engineering and CS',
      'about.l2Desc': 'Software design (MVC, Clean Architecture), SQL persistence (SQLite, SQL Server, MySQL), unit testing, algorithms.',
      'about.l1Title': 'Bachelor year 1, computer science core',
      'about.l1Desc': 'Algorithms in C and Python, data structures, computer architecture, web fundamentals and Flutter basics.',
      'about.doTitle': 'What I build',
      'about.s1Title': 'Web interfaces',
      'about.s1Desc': 'Responsive pages in HTML, CSS and JavaScript, crafted equally for touch gestures and large screens.',
      'about.s2Title': 'Software architecture',
      'about.s2Desc': 'Code separated by responsibility (MVC, service and repository) and backed by Pytest suites.',
      'about.s3Title': 'Data and automation',
      'about.s3Desc': 'Python scripts for extraction, cleaning and export (CSV, JSON, Excel), wired to SQLite or SQL Server.',
      'about.s4Title': 'Interaction design',
      'about.s4Desc': 'Turning a technical tool into a clear, responsive and memorable experience.',
      'projects.title': 'Selected projects',
      'projects.hint': 'Scroll to glide across the three demos',
      'projects.swipe': 'Swipe ↔',
      'projects.arch': 'Architecture',
      'projects.repo': 'Code on GitHub',
      'proj.comp.meta': 'Python, MVC architecture, 2026',
      'proj.comp.title': 'Price comparator',
      'proj.comp.desc': 'Comparative analysis across Marché Lagune, Baobab Shop and Comptoir Ivoire. Dictionary indexing in O(H + Q), automatic detection of gaps of 10% or more and structured report export.',
      'proj.comp.kpi': 'Lookup complexity',
      'proj.comp.kpi2': 'Anomaly threshold',
      'proj.biblio.meta': 'Python, Service-Repository, SQLite',
      'proj.biblio.title': 'BiblioIIT',
      'proj.biblio.desc': 'University library management system built for IIT around an African literature catalog. Console interface, lending rules and SQLite persistence cleanly decoupled.',
      'proj.biblio.kpi': 'Automated Pytest suite',
      'proj.biblio.kpi2': 'Relational persistence',
      'proj.amazon.meta': 'Python, Selenium, ETL pipeline',
      'proj.amazon.title': 'Amazon Web Scraper',
      'proj.amazon.desc': 'Automated extraction bot that browses Amazon product pages, cleans prices, ratings and customer reviews, and exports structured datasets to CSV, JSON or Excel.',
      'proj.amazon.kpi': 'CSV, JSON and Excel',
      'proj.amazon.kpi2': 'Automated collection',
      'demo.note': 'Illustrative sample data to test the logic live.',
      'demo.pick': 'Pick an item',
      'demo.cheapest': 'Cheapest:',
      'demo.gap': 'Gap between stores:',
      'demo.flagged': 'Above 10%, this item is flagged in the report.',
      'demo.notFlagged': 'Below the 10% threshold, nothing to flag.',
      'demo.scenario': 'Scenario',
      'demo.sc1': 'Borrow a book',
      'demo.sc2': 'Return a book late',
      'demo.tests': 'The repository includes 19 unit tests.',
      'demo.format': 'Output format',
      'demo.table': 'Table',
      'cv.title': 'Curriculum Vitae',
      'cv.sub': 'Education, languages, tech stack and live GitHub activity.',
      'cv.langTitle': 'Languages',
      'cv.fr': 'French',
      'cv.frLevel': 'Native speaker',
      'cv.en': 'English',
      'cv.enLevel': 'Technical and professional, B1 to B2',
      'cv.workTitle': 'Approach',
      'cv.w1Title': 'Collaboration',
      'cv.w1': 'Git and GitHub workflow, readable and peer-reviewed code.',
      'cv.w2Title': 'Software quality',
      'cv.w2': 'Automated Pytest testing and layered architecture.',
      'cv.docTitle': 'Full resume',
      'cv.docDesc': 'Institut Ivoirien de Technologie, Year 2 software engineering, Grand-Bassam.',
      'cv.quickPreview': 'Quick PDF preview',
      'cv.download': 'Download PDF',
      'cv.preview': 'Open in a new tab',
      'pdf.title': 'Curriculum Vitae — Jean-Horeb Sihouli',
      'cmd.placeholder': 'Search a section, project or action...',
      'gh.title': 'Recent GitHub activity',
      'gh.link': '@Yh290507 on GitHub',
      'gh.updated': 'Updated',
      'gh.langs': 'Languages, by repository count',
      'contact.title': "Let's talk about your project",
      'contact.sub': 'An app idea, a data need or an internship offer? Write to me directly.',
      'contact.writeTo': 'Write to me at',
      'contact.followMe': 'Follow me',
      'contact.copy': 'Copy',
      'contact.copied': 'Copied',
      'contact.toggleOpen': 'Open the form',
      'contact.toggleClose': 'Close the form',
      'contact.pName': 'Your name',
      'contact.pEmail': 'Your e-mail',
      'contact.pMsg': 'Project details, context, what you need',
      'contact.optType0': 'Project type',
      'contact.optType1': 'Technical internship',
      'contact.optType2': 'Web app or portfolio',
      'contact.optType3': 'Python script, data or scraping',
      'contact.optType4': 'Other inquiry',
      'contact.optTime0': 'Desired timeline',
      'contact.optTime1': 'As soon as possible',
      'contact.optTime2': 'In 1 to 2 months',
      'contact.optTime3': 'Flexible',
      'contact.send': 'Send',
      'contact.sent': 'Your mail client will open with the pre-filled message.',
      'modal.tree': 'File tree',
      'modal.points': 'Technical highlights',
      'modal.close': 'Close',
      'custom.title': 'Make it yours',
      'custom.bg': 'Background',
      'custom.finish': 'Surface finish',
      'custom.frosted': 'Frosted',
      'custom.flat': 'Flat',
      'custom.radius': 'Corner radius',
      'custom.grain': 'Grain',
      'custom.reset': 'Reset'
    }
  };

  let currentLang = 'fr';
  try {
    const savedLang = localStorage.getItem('yh-lang');
    if (savedLang === 'fr' || savedLang === 'en') currentLang = savedLang;
  } catch {}
  const t = key => i18n[currentLang][key] ?? key;

  // -------------------------------------------------------
  // 2. Données d'architecture pour la modale
  // -------------------------------------------------------
  const projectsMeta = {
    comparateur: {
      repoUrl: 'https://github.com/Yh290507/Analyse_comparative_Yh',
      tree: [
        'src/models/        Objets métier',
        'src/services/      Comparaison et panier',
        'src/repositories/  Lecture CSV, JSON et Excel',
        'output/            Rapports exportés'
      ],
      fr: {
        title: 'Comparateur de prix multi-enseignes',
        subtitle: 'Python, Pandas, architecture MVC',
        desc: "Application Python en MVC qui compare les prix de trois enseignes à Abidjan : Marché Lagune, Baobab Shop et Comptoir Ivoire. L'indexation par dictionnaire maintient la recherche en O(H + Q).",
        points: [
          'Indexation par dictionnaire, complexité O(H + Q).',
          'Détection automatique des anomalies de prix (≥ 10 %).',
          'Exports tabulaires automatisés en CSV et Excel.'
        ]
      },
      en: {
        title: 'Multi-store price comparator',
        subtitle: 'Python, Pandas, MVC architecture',
        desc: 'Python MVC application comparing prices across three stores in Abidjan: Marché Lagune, Baobab Shop and Comptoir Ivoire. Dictionary indexing keeps lookups at O(H + Q).',
        points: [
          'Dictionary indexing with O(H + Q) lookup complexity.',
          'Automatic price anomaly detection (≥ 10%).',
          'Automated tabular exports in CSV and Excel.'
        ]
      }
    },
    biblio: {
      repoUrl: 'https://github.com/Yh290507/yh_biblioIIT',
      tree: [
        'console.py         Interface terminal',
        'service.py         Cas d\'usage',
        'regles.py          Règles métier',
        'depot_sqlite.py    Persistance SQLite'
      ],
      fr: {
        title: 'BiblioIIT, bibliothèque universitaire',
        subtitle: 'Python, Service-Repository, SQLite',
        desc: "Application de gestion de bibliothèque universitaire pour l'IIT. L'interface console, les règles de prêt et l'accès SQLite sont strictement découplés et vérifiés par 19 tests.",
        points: [
          'Architecture découplée Service-Repository.',
          'Règles de prêt et gestion des retards isolées dans regles.py.',
          'Suite de 19 tests unitaires Pytest.'
        ]
      },
      en: {
        title: 'BiblioIIT, university library',
        subtitle: 'Python, Service-Repository, SQLite',
        desc: 'University library management app for IIT. Console interface, lending rules and SQLite data access are cleanly decoupled and covered by 19 tests.',
        points: [
          'Decoupled Service-Repository architecture.',
          'Lending rules and overdue handling isolated in regles.py.',
          'Suite of 19 automated Pytest unit tests.'
        ]
      }
    },
    amazon: {
      repoUrl: 'https://github.com/Yh290507/YH_amazon_scraper',
      tree: [
        'scraper.py         Navigation et extraction (Selenium)',
        'parser.py          Lecture des pages HTML',
        'data_cleaner.py    Nettoyage et normalisation',
        'output/            Exports CSV, JSON et Excel'
      ],
      fr: {
        title: 'Amazon Web Scraper',
        subtitle: 'Python, Selenium, ETL',
        desc: 'Script Python avec Selenium qui parcourt des pages produit Amazon, extrait titres, prix, notes et avis clients, normalise les données et exporte en CSV, JSON et Excel.',
        points: [
          'Navigation et extraction automatisées via Selenium.',
          'Pipeline de nettoyage et normalisation des valeurs.',
          'Exports multi-formats : CSV, JSON et Excel.'
        ]
      },
      en: {
        title: 'Amazon Web Scraper',
        subtitle: 'Python, Selenium, ETL',
        desc: 'Python script powered by Selenium that walks Amazon product pages, extracts titles, prices, ratings and reviews, cleans values and exports to CSV, JSON and Excel.',
        points: [
          'Automated browsing and extraction via Selenium.',
          'Value cleaning and normalization pipeline.',
          'Multi-format exports: CSV, JSON and Excel.'
        ]
      }
    }
  };

  // -------------------------------------------------------
  // 3. Scène Hero WebGL : Faisceau lumineux vertical monochrome + 1 400 particules
  // -------------------------------------------------------
  let hero3dScrollProgress = 0;
  let globeScrollProgress = 0;

  function initHero3D() {
    const canvas = $('#hero-3d');
    const fallback = $('#hero-3d-fallback');
    if (!canvas) return;

    const showFallback = () => {
      canvas.style.display = 'none';
      if (fallback) fallback.hidden = false;
    };

    if (reduceMotion || typeof window.THREE === 'undefined') {
      showFallback();
      return;
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      showFallback();
      return;
    }
    renderer.autoClear = false;

    const bgScene = new THREE.Scene();
    const bgCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const beamUniforms = {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(1440, 900) },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uPulse: { value: 0 },
      uLight: { value: 0 }
    };

    const beamMat = new THREE.ShaderMaterial({
      uniforms: beamUniforms,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec2 uResolution;
        uniform vec2 uMouse;
        uniform float uPulse;
        uniform float uLight;
        varying vec2 vUv;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }

        void main() {
          vec2 uv = vUv;
          float aspect = uResolution.x / max(1.0, uResolution.y);
          float centerX = 0.52 + uMouse.x * 0.032;
          float dx = (uv.x - centerX) * aspect;

          float n1 = noise(vec2(dx * 5.0, uv.y * 3.8 - uTime * 0.45));
          float n2 = noise(vec2(dx * 11.0 + 3.1, uv.y * 7.2 - uTime * 0.85));
          float veil = 0.72 + 0.28 * (n1 * 0.65 + n2 * 0.35);

          float yFade = smoothstep(0.98, 0.26, uv.y) * smoothstep(0.08, 0.28, uv.y);
          float coreBeam = exp(-abs(dx) * 38.0) * yFade;
          float midBeam = exp(-abs(dx) * 11.5) * yFade * veil;
          float wideAura = exp(-abs(dx) * 3.6) * yFade * 0.28;

          float floorY = 0.22;
          float dyFloor = uv.y - floorY;
          float horizonLine = exp(-abs(dyFloor) * 34.0) * exp(-abs(dx) * 1.85);
          float horizonGlow = exp(-pow(dyFloor * 9.5, 2.0)) * exp(-abs(dx) * 1.6);
          float impact = exp(-length(vec2(dx * 1.8, (uv.y - floorY) * 4.2)) * 5.2);

          float intensity =
            (wideAura * 0.36 + horizonGlow * 0.28) +
            (midBeam * 0.56 + horizonLine * 0.42 + impact * 0.45) +
            (coreBeam * (0.88 + uPulse * 0.42) + impact * 0.56);

          float edgeMask = 1.0 - smoothstep(0.2, 0.85, abs(uv.x - 0.5) * 1.45);
          float bottomMask = smoothstep(0.0, 0.2, uv.y);
          intensity *= mix(0.22, 1.0, edgeMask) * bottomMask;

          vec3 darkCol = vec3(0.95, 0.96, 0.98) * intensity;
          vec3 lightCol = vec3(0.06, 0.06, 0.08);
          float alpha = uLight > 0.5 ? clamp(intensity * 0.2, 0.0, 0.24) : clamp(intensity, 0.0, 1.0);
          vec3 outCol = mix(darkCol, lightCol, uLight);
          gl_FragColor = vec4(outCol, alpha);
        }
      `
    });
    bgScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), beamMat));

    const pScene = new THREE.Scene();
    const pCamera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    pCamera.position.set(0, 0, 8);

    const pCount = 1400;
    const positions = new Float32Array(pCount * 3);
    const scales = new Float32Array(pCount);
    const seeds = new Float32Array(pCount);
    const kinds = new Float32Array(pCount);

    for (let i = 0; i < pCount; i++) {
      seeds[i] = Math.random();
      if (i < 750) {
        const spread = (Math.random() - 0.5) * (Math.random() < 0.7 ? 0.85 : 2.8);
        positions[i * 3] = spread;
        positions[i * 3 + 1] = -2.6 + Math.random() * 5.8;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 2.2;
        scales[i] = 1.1 + Math.random() * 2.2;
        kinds[i] = 1.0;
      } else {
        positions[i * 3] = (Math.random() - 0.5) * 12.5;
        positions[i * 3 + 1] = -2.35 + (Math.random() - 0.5) * 0.95;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 3.5;
        scales[i] = 0.9 + Math.random() * 1.9;
        kinds[i] = 0.0;
      }
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
    pGeo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
    pGeo.setAttribute('aKind', new THREE.BufferAttribute(kinds, 1));

    const pUniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      uMouse: { value: new THREE.Vector2(99, 99) },
      uPulse: { value: 0 },
      uLight: { value: 0 }
    };

    const pMat = new THREE.ShaderMaterial({
      uniforms: pUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      vertexShader: `
        attribute float aScale;
        attribute float aSeed;
        attribute float aKind;
        uniform float uTime;
        uniform float uPixelRatio;
        uniform vec2 uMouse;
        uniform float uPulse;
        varying float vAlpha;

        void main() {
          vec3 pos = position;
          if (aKind > 0.5) {
            float speed = 0.22 + aSeed * 0.34;
            pos.y = mod(pos.y + uTime * speed + 2.6, 5.8) - 2.6;
            pos.x += sin(uTime * 0.8 + aSeed * 6.28) * 0.14;
          } else {
            pos.y += sin(uTime * 0.7 + aSeed * 12.0) * 0.08;
            pos.x += cos(uTime * 0.25 + aSeed * 6.28) * 0.12;
          }

          vec2 diff = pos.xy - uMouse;
          float d = length(diff);
          float push = smoothstep(2.1, 0.0, d);
          if (push > 0.001) {
            vec2 dir = d > 0.0001 ? diff / d : vec2(0.0, 1.0);
            pos.xy += dir * push * 0.42;
            pos.z += push * 0.45;
          }
          if (uPulse > 0.001) {
            pos.xy += normalize(pos.xy + vec2(0.0001)) * uPulse * 0.22;
          }

          vec4 mv = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(aScale * uPixelRatio * (8.5 / max(1.0, -mv.z)), 1.5, 24.0);

          float twinkle = 0.5 + 0.5 * sin(uTime * (1.5 + aSeed * 2.2) + aSeed * 20.0);
          float centerFade = 1.0 - smoothstep(2.8, 6.2, abs(pos.x));
          vAlpha = twinkle * (0.42 + 0.58 * centerFade) * (0.72 + uPulse * 0.35);
        }
      `,
      fragmentShader: `
        uniform float uLight;
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float glow = exp(-d * 6.4);
          vec3 col = mix(vec3(0.92, 0.93, 0.96), vec3(0.1, 0.1, 0.12), uLight);
          float a = uLight > 0.5 ? glow * vAlpha * 0.34 : glow * vAlpha * 0.78;
          gl_FragColor = vec4(col, a);
        }
      `
    });
    pScene.add(new THREE.Points(pGeo, pMat));

    function resize() {
      const wrap = $('#hero-canvas-wrap');
      if (!wrap) return;
      const w = wrap.clientWidth || window.innerWidth;
      const h = wrap.clientHeight || window.innerHeight;
      const pr = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(pr);
      renderer.setSize(w, h, false);
      beamUniforms.uResolution.value.set(w, h);
      pUniforms.uPixelRatio.value = pr;
      pCamera.aspect = w / h;
      pCamera.updateProjectionMatrix();
    }
    resize();
    window.addEventListener('resize', resize);

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let pulseEnergy = 0;
    let heroVisible = true;

    if (canHover) {
      window.addEventListener('pointermove', e => {
        if (e.pointerType !== 'mouse') return;
        targetX = (e.clientX / window.innerWidth) * 2 - 1;
        targetY = -((e.clientY / window.innerHeight) * 2 - 1);
      }, { passive: true });
    }

    $('#accueil')?.addEventListener('click', e => {
      if (e.target.closest('a, button, .hero-spotify-card')) return;
      pulseEnergy = 1;
    });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => { heroVisible = entry.isIntersecting; }).observe($('#accueil'));
    }

    const clock = new THREE.Clock();
    function animate() {
      requestAnimationFrame(animate);
      if (!heroVisible || document.hidden) return;
      const elapsed = clock.getElapsedTime();
      curX += (targetX - curX) * 0.06;
      curY += (targetY - curY) * 0.06;
      pulseEnergy *= 0.92;
      if (pulseEnergy < 0.005) pulseEnergy = 0;

      const isLight = html.getAttribute('data-theme') === 'light' ? 1 : 0;
      beamUniforms.uTime.value = elapsed;
      beamUniforms.uMouse.value.set(curX, curY);
      beamUniforms.uPulse.value = pulseEnergy;
      beamUniforms.uLight.value = isLight;

      const aspect = pCamera.aspect || 1;
      pUniforms.uTime.value = elapsed;
      pUniforms.uMouse.value.set(curX * 3.3 * aspect, curY * 3.3);
      pUniforms.uPulse.value = pulseEnergy;
      pUniforms.uLight.value = isLight;

      renderer.clear();
      renderer.render(bgScene, bgCamera);
      renderer.clearDepth();
      renderer.render(pScene, pCamera);
    }
    animate();
  }

  // -------------------------------------------------------
  // 3b. Globe 3D Three.js dans Contact (même comportement que YH 3D)
  // -------------------------------------------------------
  function initContactGlobe() {
    const canvas = $('#contact-globe');
    const wrap = $('#contact-globe-wrap');
    const fallback = $('#contact-globe-fallback');
    if (!canvas || !wrap) return;

    const showFallback = () => {
      canvas.style.display = 'none';
      if (fallback) fallback.hidden = false;
    };

    if (reduceMotion || typeof window.THREE === 'undefined') {
      showFallback();
      return;
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      showFallback();
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 0, 8.6);

    const group = new THREE.Group();
    scene.add(group);

    // Grande sphère en obsidienne métallique sombre (en arrière-plan derrière le texte de gauche)
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x111115,
      metalness: 0.9,
      roughness: 0.24
    });
    const coreSphere = new THREE.Mesh(new THREE.SphereGeometry(2.25, 42, 32), coreMat);
    group.add(coreSphere);

    // Maillage géodésique / méridiens & parallèles fins
    const gridMat = new THREE.MeshBasicMaterial({
      color: 0xd4d4dc,
      wireframe: true,
      transparent: true,
      opacity: 0.18
    });
    const gridSphere = new THREE.Mesh(new THREE.SphereGeometry(2.29, 28, 18), gridMat);
    group.add(gridSphere);

    // Anneaux orbitaux métalliques comme autour de YH
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xd4d4dc,
      metalness: 0.95,
      roughness: 0.22,
      transparent: true,
      opacity: 0.42
    });
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.95, 0.018, 16, 120), ringMat);
    ring1.rotation.set(Math.PI * 0.36, Math.PI * 0.16, 0);
    group.add(ring1);

    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.38, 0.012, 16, 120), ringMat);
    ring2.rotation.set(-Math.PI * 0.28, -Math.PI * 0.2, Math.PI * 0.1);
    group.add(ring2);

    // Repère lumineux pour Grand-Bassam (5.21° N, 3.74° W) sur la surface du globe
    const lat = 5.21 * (Math.PI / 180);
    const lon = -3.74 * (Math.PI / 180);
    const rPin = 2.33;
    const pinMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const pinMesh = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 16), pinMat);
    pinMesh.position.set(
      rPin * Math.cos(lat) * Math.sin(lon),
      rPin * Math.sin(lat),
      rPin * Math.cos(lat) * Math.cos(lon)
    );
    group.add(pinMesh);

    const pinHalo = new THREE.Mesh(
      new THREE.RingGeometry(0.11, 0.18, 24),
      new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, transparent: true, opacity: 0.5 })
    );
    pinHalo.position.copy(pinMesh.position).multiplyScalar(1.01);
    pinHalo.lookAt(pinMesh.position.clone().multiplyScalar(2));
    group.add(pinHalo);

    // Particules 3D en profondeur autour du globe
    const pCount = 90;
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      const r = 3.2 + Math.random() * 2.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pPos[i * 3 + 2] = r * Math.cos(phi);
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.036,
      transparent: true,
      opacity: 0.48
    });
    const particles = new THREE.Points(pGeo, pMat);
    group.add(particles);

    // Éclairage dynamique identique au YH 3D
    scene.add(new THREE.AmbientLight(0xffffff, 0.25));
    const rimLight = new THREE.DirectionalLight(0xe4e4ec, 1.35);
    rimLight.position.set(-5, 4, 3);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0x9ca3af, 0.65);
    fillLight.position.set(5, -4, 2);
    scene.add(fillLight);

    const cursorLight = new THREE.PointLight(0xffffff, 3.2, 18);
    cursorLight.position.set(-2.2, 0, 5.2);
    scene.add(cursorLight);

    let baseGlobeScale = 1.05;
    let targetGlobeX = -2.25;
    function resize() {
      const w = wrap.clientWidth || window.innerWidth;
      const h = wrap.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      targetGlobeX = w >= 920 ? -2.25 : 0;
      baseGlobeScale = w >= 920 ? 1.05 : w >= 640 ? 0.82 : 0.68;
      group.position.x = targetGlobeX;
      group.scale.setScalar(baseGlobeScale);
    }
    resize();
    window.addEventListener('resize', resize);
    if ('ResizeObserver' in window) {
      new ResizeObserver(resize).observe(wrap);
    }

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let spinAngle = 0;
    let spinVel = 0;
    let globeVisible = false;

    if (canHover) {
      window.addEventListener('pointermove', e => {
        if (e.pointerType !== 'mouse') return;
        targetX = (e.clientX / window.innerWidth) * 2 - 1;
        targetY = -((e.clientY / window.innerHeight) * 2 - 1);
      }, { passive: true });
    }

    // Impulsion de rotation au clic dans l'espace libre de Contact ou à l'ouverture du formulaire
    $('#contact')?.addEventListener('click', e => {
      if (e.target.closest('a, button, input, select, textarea')) return;
      spinVel += 0.26;
    });
    $('#toggle-contact-form')?.addEventListener('click', () => {
      spinVel += 0.18;
    });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => { globeVisible = entry.isIntersecting; }).observe($('#contact'));
    } else {
      globeVisible = true;
    }

    const clock = new THREE.Clock();
    function animate() {
      requestAnimationFrame(animate);
      if (!globeVisible) return;
      const elapsed = clock.getElapsedTime();
      curX += (targetX - curX) * 0.06;
      curY += (targetY - curY) * 0.06;
      spinAngle += spinVel;
      spinVel *= 0.945;

      const isLight = html.getAttribute('data-theme') === 'light';
      coreMat.color.setHex(isLight ? 0xd4d4dc : 0x111115);
      gridMat.color.setHex(isLight ? 0x52525b : 0xd4d4dc);
      gridMat.opacity = isLight ? 0.2 : 0.18;
      ringMat.color.setHex(isLight ? 0x71717a : 0xd4d4dc);
      pinMat.color.setHex(isLight ? 0x09090b : 0xffffff);
      pinHalo.material.color.setHex(isLight ? 0x09090b : 0xffffff);
      pMat.color.setHex(isLight ? 0x52525b : 0xffffff);
      pMat.opacity = isLight ? 0.28 : 0.48;

      // Piste 2 : Zoom orbital 3D au scroll jusqu'à verrouiller Grand-Bassam face au visiteur
      const gEase = 1 - Math.pow(1 - globeScrollProgress, 3);
      group.scale.setScalar(baseGlobeScale * (0.62 + gEase * 0.38));
      group.position.x = targetGlobeX * gEase;
      group.rotation.y = (-1.55 * (1 - gEase)) + Math.sin(elapsed * 0.16) * 0.18 * gEase + curX * 0.42 + spinAngle;
      group.rotation.x = 0.12 - curY * 0.28 + Math.cos(elapsed * 0.28) * 0.05;
      group.position.y = Math.sin(elapsed * 0.7) * 0.08;

      ring1.rotation.z = elapsed * 0.12 + spinAngle * 0.35;
      ring2.rotation.z = -elapsed * 0.09 - spinAngle * 0.25;
      particles.rotation.y = -elapsed * 0.05;

      const pulse = (0.8 + gEase * 0.45) + Math.sin(elapsed * 2.4) * 0.18;
      pinHalo.scale.setScalar(pulse);
      pinHalo.material.opacity = 0.25 + gEase * 0.6;

      cursorLight.position.x = curX * 5.2 + targetGlobeX * gEase;
      cursorLight.position.y = curY * 3.8;

      renderer.render(scene, camera);
    }
    animate();
  }

  // -------------------------------------------------------
  // 4. Démos interactives des 3 projets (toutes actives)
  // -------------------------------------------------------
  const demoState = { item: 'riz', scenario: 'emprunt', format: 'json' };
  let biblioTimers = [];
  const clearBiblioTimers = () => { biblioTimers.forEach(clearTimeout); biblioTimers = []; };

  const stores = [
    { id: 'lagune', name: 'Marché Lagune' },
    { id: 'baobab', name: 'Baobab Shop' },
    { id: 'comptoir', name: 'Comptoir Ivoire' }
  ];
  const items = [
    { id: 'riz', fr: 'Riz 5 kg', en: 'Rice 5 kg', prices: { lagune: 4200, baobab: 4650, comptoir: 4400 } },
    { id: 'huile', fr: 'Huile 1 L', en: 'Oil 1 L', prices: { lagune: 1650, baobab: 1500, comptoir: 1700 } },
    { id: 'sucre', fr: 'Sucre 1 kg', en: 'Sugar 1 kg', prices: { lagune: 900, baobab: 910, comptoir: 880 } },
    { id: 'lait', fr: 'Lait 400 g', en: 'Milk 400 g', prices: { lagune: 2450, baobab: 2900, comptoir: 2600 } }
  ];

  function renderComparateur() {
    const root = $('#demo-comparateur');
    if (!root) return;
    const locale = currentLang === 'fr' ? 'fr-FR' : 'en-US';
    const nf = new Intl.NumberFormat(locale);
    const pf = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });
    const item = items.find(i => i.id === demoState.item) || items[0];
    const rows = stores.map(s => ({ ...s, price: item.prices[s.id] }));
    const min = Math.min(...rows.map(r => r.price));
    const max = Math.max(...rows.map(r => r.price));
    const gap = ((max - min) / min) * 100;
    const best = rows.find(r => r.price === min);

    root.innerHTML = `
      <p class="demo-label">${t('demo.pick')}</p>
      <div class="demo-chips" role="group">
        ${items.map(i => `<button type="button" class="demo-chip${i.id === item.id ? ' is-on' : ''}" data-item="${i.id}">${i[currentLang]}</button>`).join('')}
      </div>
      <div class="bars">
        ${rows.map(r => `
          <div class="bar-row${r.price === min ? ' is-best' : ''}">
            <span class="bar-name">${r.name}</span>
            <span class="bar-track"><span class="bar-fill" style="--w:${((r.price / max) * 100).toFixed(1)}%"></span></span>
            <span class="bar-price">${nf.format(r.price)} FCFA</span>
          </div>`).join('')}
      </div>
      <p class="demo-result"><strong>${t('demo.cheapest')} ${best.name}.</strong> ${t('demo.gap')} ${pf.format(gap)} %. ${gap >= 10 ? t('demo.flagged') : t('demo.notFlagged')}</p>`;

    $$('[data-item]', root).forEach(btn => btn.addEventListener('click', () => {
      demoState.item = btn.dataset.item;
      renderComparateur();
    }));
  }

  const bibScenarios = {
    emprunt: {
      steps: [
        { file: 'console.py', fr: 'emprunter(livre=12, membre=3)', en: 'borrow(book=12, member=3)' },
        { file: 'service.py', fr: 'Vérifie la disponibilité du livre et du membre', en: 'Checks book and member availability' },
        { file: 'regles.py', fr: 'Applique les règles de prêt de la bibliothèque', en: 'Applies library lending rules' },
        { file: 'depot_sqlite.py', fr: "Enregistre l'emprunt dans SQLite", en: 'Writes the loan into SQLite' }
      ],
      result: { fr: 'Emprunt enregistré.', en: 'Loan saved.' }
    },
    retour: {
      steps: [
        { file: 'console.py', fr: 'rendre(livre=12)', en: 'return_book(book=12)' },
        { file: 'service.py', fr: "Charge l'emprunt actif depuis le dépôt", en: 'Loads active loan from repository' },
        { file: 'regles.py', fr: 'Compare la date de retour et calcule le retard', en: 'Compares return date and computes delay' },
        { file: 'depot_sqlite.py', fr: "Met à jour l'état du prêt dans SQLite", en: 'Updates loan status in SQLite' }
      ],
      result: { fr: 'Retour enregistré, retard signalé.', en: 'Return saved, delay flagged.' }
    }
  };

  function renderBiblio() {
    const root = $('#demo-biblio');
    if (!root) return;
    clearBiblioTimers();
    const sc = bibScenarios[demoState.scenario];
    root.innerHTML = `
      <p class="demo-label">${t('demo.scenario')}</p>
      <div class="demo-chips" role="group">
        <button type="button" class="demo-chip${demoState.scenario === 'emprunt' ? ' is-on' : ''}" data-scenario="emprunt">${t('demo.sc1')}</button>
        <button type="button" class="demo-chip${demoState.scenario === 'retour' ? ' is-on' : ''}" data-scenario="retour">${t('demo.sc2')}</button>
      </div>
      <ol class="trace">
        ${sc.steps.map(s => `<li class="trace-step"><span class="trace-file">${s.file}</span><span class="trace-msg">${escapeHtml(s[currentLang])}</span></li>`).join('')}
      </ol>
      <p class="demo-result trace-result" hidden><strong>${sc.result[currentLang]}</strong> ${t('demo.tests')}</p>`;

    $$('[data-scenario]', root).forEach(btn => btn.addEventListener('click', () => {
      demoState.scenario = btn.dataset.scenario;
      renderBiblio();
    }));

    const lines = $$('.trace-step', root);
    const result = $('.trace-result', root);
    if (reduceMotion) {
      lines.forEach(li => li.classList.add('is-on'));
      result.hidden = false;
      result.classList.add('is-on');
      return;
    }
    lines.forEach((li, i) => biblioTimers.push(setTimeout(() => li.classList.add('is-on'), 220 + i * 380)));
    biblioTimers.push(setTimeout(() => {
      result.hidden = false;
      requestAnimationFrame(() => result.classList.add('is-on'));
    }, 220 + lines.length * 380));
  }

  const amazonRecord = {
    title: { fr: 'Écouteurs sans fil', en: 'Wireless earbuds' },
    price: 24.99,
    rating: 4.4,
    reviews: 1280
  };

  function renderAmazon() {
    const root = $('#demo-amazon');
    if (!root) return;
    const title = amazonRecord.title[currentLang];
    const formats = [
      { id: 'json', label: 'JSON' },
      { id: 'csv', label: 'CSV' },
      { id: 'table', label: t('demo.table') }
    ];
    let body = '';
    if (demoState.format === 'json') {
      const json = JSON.stringify({ title, price: amazonRecord.price, rating: amazonRecord.rating, reviews: amazonRecord.reviews }, null, 2);
      body = `<pre class="code-block"><code>${escapeHtml(json)}</code></pre>`;
    } else if (demoState.format === 'csv') {
      const csv = `title,price,rating,reviews\n"${title}",${amazonRecord.price},${amazonRecord.rating},${amazonRecord.reviews}`;
      body = `<pre class="code-block"><code>${escapeHtml(csv)}</code></pre>`;
    } else {
      body = `<table class="data-table"><thead><tr><th>title</th><th>price</th><th>rating</th><th>reviews</th></tr></thead><tbody><tr><td>${escapeHtml(title)}</td><td>${amazonRecord.price}</td><td>${amazonRecord.rating}</td><td>${amazonRecord.reviews}</td></tr></tbody></table>`;
    }
    root.innerHTML = `
      <p class="demo-label">${t('demo.format')}</p>
      <div class="demo-chips" role="group">
        ${formats.map(f => `<button type="button" class="demo-chip${demoState.format === f.id ? ' is-on' : ''}" data-format="${f.id}">${f.label}</button>`).join('')}
      </div>
      ${body}`;

    $$('[data-format]', root).forEach(btn => btn.addEventListener('click', () => {
      demoState.format = btn.dataset.format;
      renderAmazon();
    }));
  }

  function renderAllDemos() {
    renderComparateur();
    renderBiblio();
    renderAmazon();
  }

  // -------------------------------------------------------
  // 5. Lenis (scroll inertiel) + GSAP ScrollTrigger + Apparitions
  // -------------------------------------------------------
  let lenis = null;
  let horizontalTrigger = null;
  let manifestoTween = null;

  function smoothScrollTo(y) {
    const targetY = Math.max(0, y);
    if (lenis && !reduceMotion) {
      lenis.scrollTo(targetY, { duration: 1.1 });
    } else {
      window.scrollTo({ top: targetY, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  }

  function jumpToProjectSlide(idx) {
    if (horizontalTrigger) {
      const y = horizontalTrigger.start + (horizontalTrigger.end - horizontalTrigger.start) * (idx / 2);
      smoothScrollTo(y);
    } else {
      const section = $('#projets');
      const track = $('#projects-track');
      if (section) {
        const rect = section.getBoundingClientRect();
        if (rect.top > window.innerHeight * 0.6 || rect.bottom < window.innerHeight * 0.2) {
          smoothScrollTo(rect.top + window.scrollY - 64);
        }
      }
      if (track) {
        track.scrollTo({
          left: idx * track.clientWidth,
          behavior: reduceMotion ? 'auto' : 'smooth'
        });
      }
    }
  }

  // Effet décodage / compteur sur les repères techniques (.decode-kpi)
  const decodePool = '01ABCDEF#%+-';
  function runDecodeOnSlide(slideIndex) {
    const slide = $(`.project-slide[data-slide="${slideIndex}"]`);
    if (!slide || reduceMotion) return;
    $$('.decode-kpi', slide).forEach(el => {
      const finalText = el.dataset.final || el.textContent;
      if (el._decodeTimer) clearInterval(el._decodeTimer);
      let step = 0;
      const total = 16;
      el._decodeTimer = setInterval(() => {
        step++;
        const shown = Math.floor((step / total) * finalText.length);
        el.textContent = finalText.split('').map((ch, i) => {
          if (ch === ' ' || i < shown) return ch;
          return decodePool[Math.floor(Math.random() * decodePool.length)];
        }).join('');
        if (step >= total) {
          el.textContent = finalText;
          clearInterval(el._decodeTimer);
          el._decodeTimer = 0;
        }
      }, 30);
    });
  }

  function splitManifestoWords() {
    const el = $('#manifesto-text');
    if (!el) return [];
    const text = el.textContent.trim();
    el.innerHTML = text.split(/\s+/).map(word => `<span class="m-word">${escapeHtml(word)}</span>`).join(' ');
    return $$('.m-word', el);
  }

  function setupManifestoScrub() {
    const words = splitManifestoWords();
    if (!words.length) return;
    if (manifestoTween) {
      manifestoTween.scrollTrigger?.kill();
      manifestoTween.kill();
      manifestoTween = null;
    }
    if (reduceMotion || typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') {
      words.forEach(w => { w.style.opacity = '1'; });
      return;
    }
    manifestoTween = gsap.to(words, {
      opacity: 1,
      stagger: 0.08,
      ease: 'none',
      scrollTrigger: {
        trigger: '#manifesto-wrap',
        start: 'top 82%',
        end: 'bottom 42%',
        scrub: 0.7
      }
    });
  }

  function setupLineDraw() {
    if (reduceMotion || typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') return;
    $$('.rule-row, .gh-row').forEach(row => {
      if (row.dataset.lineBound === '1') return;
      row.dataset.lineBound = '1';
      gsap.fromTo(row,
        { '--line-scale': 0 },
        {
          '--line-scale': 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: row,
            start: 'top 93%',
            end: 'top 68%',
            scrub: 0.65
          }
        }
      );
    });
  }

  function setupStaggerCascades() {
    if (reduceMotion || typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') return;
    const groups = [
      { container: '.rule-list', items: '.rule-row', stagger: 0.09 },
      { container: '.cv-actions', items: ':scope > *', stagger: 0.085 },
      { container: '#gh-repos', items: ':scope > li', stagger: 0.08 },
      { container: '.gh-lang-legend', items: ':scope > span', stagger: 0.055 },
      { container: '.contact-meta-row', items: ':scope > div', stagger: 0.1 },
      { container: '.social-circles', items: '.social-circle', stagger: 0.08 }
    ];

    groups.forEach(({ container, items, stagger }) => {
      $$(container).forEach(group => {
        if (group.dataset.cascadeBound === '1') return;
        const targets = $$(items, group);
        if (!targets.length) return;
        group.dataset.cascadeBound = '1';

        gsap.fromTo(targets,
          { y: 20, scale: 0.96, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.68,
            stagger,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: group,
              start: 'top 88%',
              once: true
            }
          }
        );
      });
    });
  }

  function initScrollMotion() {
    if (typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') {
      setupManifestoScrub();
      return;
    }
    gsap.registerPlugin(ScrollTrigger);

    // 5.0 Scroll inertiel Lenis synchronisé avec GSAP ScrollTrigger
    if (!reduceMotion && typeof window.Lenis !== 'undefined') {
      lenis = new Lenis({
        duration: 1.18,
        easing: x => Math.min(1, 1.001 - Math.pow(2, -10 * x)),
        smoothWheel: true,
        touchMultiplier: 1.2
      });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(time => { lenis.raf(time * 1000); });
      gsap.ticker.lagSmoothing(0);
    }

    setupManifestoScrub();
    if (reduceMotion) return;

    // 5a. Effet 1 : Ouverture du site (000 -> 100 + rideau YH) puis apparition Hero
    const runHeroEntrance = (delayOffset = 0.08) => {
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      heroTl
        .from('#hero-title .title-line', { yPercent: 115, duration: 1.0, stagger: 0.12 }, delayOffset)
        .from('.hero-top-row', { y: 14, opacity: 0, duration: 0.75 }, delayOffset + 0.05)
        .from('.hero-desc, .hero-actions', { y: 20, opacity: 0, duration: 0.8, stagger: 0.08 }, delayOffset + 0.28)
        .from('.t-tile', { y: 18, scale: 0.94, opacity: 0, duration: 0.68, stagger: 0.075, ease: 'power3.out', clearProps: 'transform' }, delayOffset + 0.34)
        .fromTo('.hero-spotify-card',
          { clipPath: 'inset(100% 0% 0% 0% round 20px)', y: 18 },
          { clipPath: 'inset(0% 0% 0% 0% round 20px)', y: 0, duration: 0.95, ease: 'power3.out' },
          delayOffset + 0.42
        );
    };

    const introEl = $('#site-intro');
    if (introEl && !html.classList.contains('intro-done')) {
      const countEl = $('#intro-count');
      const barEl = $('#intro-bar');
      const yhEl = $('#intro-yh');
      const easeInOut = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
      const easeOut = t => 1 - Math.pow(1 - t, 3);
      const duration = 1450;
      const startTime = performance.now() + 140;
      const stepIntro = now => {
        const t = Math.max(0, Math.min(1, (now - startTime) / duration));
        const e = easeInOut(t);
        if (countEl) countEl.textContent = String(Math.round(e * 100)).padStart(3, '0');
        if (barEl) barEl.style.width = `calc((100% - clamp(40px, 8vw, 88px)) * ${e.toFixed(4)})`;
        if (yhEl) yhEl.style.clipPath = `inset(0 ${((1 - easeOut(Math.min(1, t * 1.4))) * 100).toFixed(1)}% 0 0)`;
        if (t < 1) {
          requestAnimationFrame(stepIntro);
        } else {
          window.setTimeout(() => {
            introEl.classList.add('is-split');
            runHeroEntrance(0.18);
          }, 180);
          window.setTimeout(() => {
            html.classList.add('intro-done');
            try { sessionStorage.setItem('yh-intro-seen', '1'); } catch {}
          }, 1300);
        }
      };
      requestAnimationFrame(stepIntro);
    } else {
      runHeroEntrance(0.08);
    }

    // 5b. Effet 2 : Hero -> À propos (Plongée vectorielle SVG ultra-nette dans le « o » sur Desktop >= 920px)
    const mmHero = gsap.matchMedia();
    mmHero.add('(min-width: 920px)', () => {
      const heroSec = $('#accueil');
      const heroInner = $('.hero-inner', heroSec || document);
      const canvasWrap = $('#hero-canvas-wrap');
      const zoomSvg = $('#hero-zoom-svg');
      const zoomSvgText = $('#hero-zoom-svg-text');
      const heroFades = $$('.hero-top-row, .hero-desc, .hero-actions, .hero-col-right, .scroll-cue', heroSec || document);
      if (!heroSec || !zoomSvg || !zoomSvgText) return;

      let secW = window.innerWidth, secH = window.innerHeight;
      let ox = secW * 0.2, oy = secH * 0.5;

      const measureO = () => {
        const zoomLine = $('#hero-zoom-line');
        const zoomO = $('#hero-zoom-o');
        if (!zoomLine || !zoomO) return;
        const sr = heroSec.getBoundingClientRect();
        const lr = zoomLine.getBoundingClientRect();
        const orr = zoomO.getBoundingClientRect();
        secW = sr.width || window.innerWidth;
        secH = sr.height || window.innerHeight;
        ox = orr.left - sr.left + orr.width * 0.5;
        oy = orr.top - sr.top + orr.height * 0.56;

        const fs = parseFloat(window.getComputedStyle(zoomLine).fontSize) || 96;
        zoomSvgText.textContent = zoomLine.textContent || 'outils utiles.';
        zoomSvgText.setAttribute('x', (lr.left - sr.left).toFixed(2));
        zoomSvgText.setAttribute('y', (lr.top - sr.top + fs * 0.77).toFixed(2));
        zoomSvgText.setAttribute('font-size', `${fs.toFixed(2)}px`);
        zoomSvg.setAttribute('viewBox', `0 0 ${secW.toFixed(1)} ${secH.toFixed(1)}`);
      };
      measureO();
      window.addEventListener('resize', measureO);
      if (document.fonts?.ready) document.fonts.ready.then(measureO);

      const st = ScrollTrigger.create({
        trigger: heroSec,
        start: 'top top',
        end: '+=90%',
        pin: true,
        scrub: 0.65,
        invalidateOnRefresh: true,
        onRefresh: measureO,
        onUpdate: self => {
          const p = self.progress;
          hero3dScrollProgress = p;

          // Le faisceau lumineux WebGL disparaît immédiatement dès le début du zoom
          if (canvasWrap) {
            const beamOp = Math.max(0, 1 - p * 6.5);
            canvasWrap.style.opacity = String(beamOp.toFixed(3));
          }

          const zoomLine = $('#hero-zoom-line');
          const otherLines = $$('#hero-title .title-line').filter(el => el !== zoomLine);
          const fadeA = Math.max(0, Math.min(1, (p - 0.01) / 0.18));
          otherLines.forEach((el, i) => {
            el.style.opacity = String((1 - fadeA).toFixed(3));
            el.style.transform = `translateY(${(-(34 - i * 8) * fadeA).toFixed(1)}px)`;
          });
          heroFades.forEach(el => {
            el.style.opacity = String((1 - fadeA * 1.25).toFixed(3));
          });

          // Passage propre au calque vectoriel SVG haute résolution (zéro flou à n'importe quel zoom)
          if (p <= 0.02) {
            if (zoomLine) zoomLine.style.opacity = '';
            zoomSvg.style.opacity = '0';
            zoomSvg.setAttribute('viewBox', `0 0 ${secW.toFixed(1)} ${secH.toFixed(1)}`);
          } else {
            if (zoomLine) zoomLine.style.opacity = '0';
            const z = Math.max(0, Math.min(1, (p - 0.04) / 0.84));
            const easeZ = z < 0.5 ? 4 * z * z * z : 1 - Math.pow(-2 * z + 2, 3) / 2;
            const scale = 1 + Math.pow(z, 2.4) * 38;
            const vw = secW / scale;
            const vh = secH / scale;
            const mv = Math.min(1, easeZ * 1.5);
            const anchorX = (ox / secW) * (1 - mv) + 0.5 * mv;
            const anchorY = (oy / secH) * (1 - mv) + 0.5 * mv;
            const vx = ox - vw * anchorX;
            const vy = oy - vh * anchorY;
            zoomSvg.setAttribute('viewBox', `${vx.toFixed(2)} ${vy.toFixed(2)} ${vw.toFixed(2)} ${vh.toFixed(2)}`);
            zoomSvg.style.opacity = String((1 - Math.max(0, (z - 0.82) / 0.18)).toFixed(3));
          }

          if (heroInner) heroInner.style.pointerEvents = p > 0.25 ? 'none' : '';
        }
      });

      return () => {
        window.removeEventListener('resize', measureO);
        st.kill();
        if (canvasWrap) canvasWrap.style.opacity = '';
        zoomSvg.style.opacity = '0';
        const zoomLine = $('#hero-zoom-line');
        if (zoomLine) zoomLine.style.opacity = '';
        $$('#hero-title .title-line').forEach(el => { el.style.transform = ''; el.style.opacity = ''; });
        heroFades.forEach(el => { el.style.opacity = ''; });
        if (heroInner) heroInner.style.pointerEvents = '';
      };
    });

    mmHero.add('(max-width: 919px)', () => {
      const tween = gsap.to('#hero-title', {
        y: -48,
        opacity: 0.25,
        ease: 'none',
        scrollTrigger: {
          trigger: '#accueil',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.85,
          onUpdate: self => { hero3dScrollProgress = self.progress; }
        }
      });
      return () => { tween.scrollTrigger?.kill(); tween.kill(); };
    });

    // 5b-bis. Effet 3 : Grands titres de sections du contour creux au plein au scroll
    $$('.fill-title').forEach(title => {
      gsap.fromTo(title,
        { '--fill-p': '0%' },
        {
          '--fill-p': '100%',
          ease: 'none',
          scrollTrigger: {
            trigger: title,
            start: 'top 86%',
            end: 'top 38%',
            scrub: 0.65
          }
        }
      );
    });

    // 5b-ter. Piste 2 : Zoom orbital 3D du Globe Contact vers Grand-Bassam
    ScrollTrigger.create({
      trigger: '#contact',
      start: 'top bottom',
      end: 'center center',
      scrub: 0.9,
      onUpdate: self => { globeScrollProgress = self.progress; }
    });

    // 5b-quater. Effet 6 : Feuille Contact qui se soulève sur la signature géante JEAN-HOREB
    const footerSig = $('#footer-signature');
    const stageEl = $('#stage');
    const footerEl = $('#site-footer');
    if (footerSig && footerEl) {
      footerSig.innerHTML = 'JEAN-HOREB'.split('').map(ch => `<span>${ch}</span>`).join('');
      const sigLetters = $$('span', footerSig);

      const fitFooterSig = () => {
        footerSig.style.justifyContent = 'flex-start';
        footerSig.style.fontSize = '100px';
        const natural = footerSig.scrollWidth;
        const avail = footerSig.clientWidth;
        if (natural > 0 && avail > 0) {
          footerSig.style.fontSize = `${Math.floor((avail / natural) * 100 * 0.97)}px`;
        }
        footerSig.style.justifyContent = 'space-between';
      };
      fitFooterSig();
      window.addEventListener('resize', fitFooterSig);
      if ('ResizeObserver' in window) new ResizeObserver(fitFooterSig).observe(footerSig);
      if (document.fonts?.ready) document.fonts.ready.then(fitFooterSig);

      ScrollTrigger.create({
        trigger: footerEl,
        start: 'top bottom',
        end: 'bottom bottom',
        scrub: 0.55,
        onUpdate: self => {
          const p = self.progress;
          if (stageEl) {
            stageEl.style.setProperty('--sheet-r', `${(p * 32).toFixed(1)}px`);
            stageEl.style.setProperty('--sheet-shadow', (p * 0.55).toFixed(3));
          }
          sigLetters.forEach((sp, i) => {
            const local = Math.max(0, Math.min(1, (p - i * 0.045) / 0.45));
            const ease = 1 - Math.pow(1 - local, 3);
            sp.style.transform = `translateY(${((1 - ease) * 105).toFixed(1)}%)`;
          });
        }
      });
    }

    // 5c. Tracé des filets (Line Draw) + Cascade rythmée (Stagger Cascade)
    setupLineDraw();
    setupStaggerCascades();

    // 5d. Volet photographique (clip-path) sur la carte CV
    $$('.cv-download.curtain-surface').forEach(el => {
      gsap.fromTo(el,
        { clipPath: 'inset(100% 0% 0% 0% round 20px)', y: 24 },
        {
          clipPath: 'inset(0% 0% 0% 0% round 20px)',
          y: 0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            end: 'top 48%',
            scrub: 0.85
          }
        }
      );
    });

    // 5e. Blocs éditoriaux pilotés par la molette
    $$('.scrub-rise').forEach(el => {
      gsap.fromTo(el,
        { y: 42, opacity: 0.18 },
        {
          y: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            end: 'top 54%',
            scrub: 0.85
          }
        }
      );
    });

    // 5f. Galerie Horizontale Épinglée + Parallaxe + Décodage KPI (>= 920px)
    const mm = gsap.matchMedia();
    mm.add('(min-width: 920px)', () => {
      const track = $('#projects-track');
      const viewport = $('#projects-viewport');
      const progressFill = $('#projects-progress');
      const hudBtns = $$('.hud-btn');
      if (!track || !viewport) return;

      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      let lastSlideIdx = -1;

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: '#projets',
          pin: viewport,
          scrub: 1.05,
          invalidateOnRefresh: true,
          end: () => `+=${Math.round(getDistance() * 1.15)}`,
          onEnter: () => {
            if (lastSlideIdx === -1) {
              lastSlideIdx = 0;
              runDecodeOnSlide(0);
            }
          },
          onUpdate: self => {
            if (progressFill) progressFill.style.transform = `scaleX(${self.progress.toFixed(4)})`;
            const idx = Math.min(2, Math.round(self.progress * 2));
            hudBtns.forEach((b, i) => b.classList.toggle('is-active', i === idx));
            if (idx !== lastSlideIdx) {
              runDecodeOnSlide(idx);
              if (idx === 1) renderBiblio();
              lastSlideIdx = idx;
            }
          }
        }
      });

      // Parallaxe interne sur chaque slide (chiffres romains lents + profondeur sur la scène démo)
      $$('.project-slide').forEach(slide => {
        const ghost = $('.slide-ghost-num', slide);
        const stage = $('.slide-stage', slide);
        if (ghost) {
          gsap.fromTo(ghost, { x: -160 }, {
            x: 160,
            ease: 'none',
            scrollTrigger: { trigger: slide, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true }
          });
        }
        if (stage) {
          gsap.fromTo(stage, { y: 26, scale: 0.96 }, {
            y: 0,
            scale: 1,
            ease: 'power2.out',
            scrollTrigger: { trigger: slide, containerAnimation: tween, start: 'left 85%', end: 'left 35%', scrub: true }
          });
        }
      });

      horizontalTrigger = tween.scrollTrigger;
      return () => {
        horizontalTrigger = null;
        if (progressFill) progressFill.style.transform = 'scaleX(0)';
      };
    });

    // Sur mobile (< 920px) : M1 Piste Horizontale Tactile corrélée au Desktop
    mm.add('(max-width: 919px)', () => {
      const track = $('#projects-track');
      const progressFill = $('#projects-progress');
      const hudBtns = $$('.hud-btn');
      const slides = $$('.project-slide', track || document);
      if (!track || !slides.length) return;

      let lastMobileIdx = 0;
      let hasEnteredProjects = false;

      const syncMobileProjects = (triggerDecode = true) => {
        const maxScroll = Math.max(1, track.scrollWidth - track.clientWidth);
        const ratio = Math.max(0, Math.min(1, track.scrollLeft / maxScroll));
        if (progressFill) {
          progressFill.style.transform = `scaleX(${(0.333 + ratio * 0.667).toFixed(4)})`;
        }
        const idx = Math.min(slides.length - 1, Math.max(0, Math.round(ratio * (slides.length - 1))));
        hudBtns.forEach((b, i) => b.classList.toggle('is-active', i === idx));
        slides.forEach((s, i) => {
          s.classList.toggle('is-current', i === idx);
          if (!reduceMotion) {
            const ghost = $('.slide-ghost-num', s);
            if (ghost) {
              const delta = (track.scrollLeft - i * track.clientWidth) * 0.16;
              ghost.style.transform = `translate3d(${delta.toFixed(1)}px, 0, 0)`;
            }
          }
        });
        if (triggerDecode && idx !== lastMobileIdx) {
          lastMobileIdx = idx;
          runDecodeOnSlide(idx);
          if (idx === 1) renderBiblio();
        }
      };

      const onTrackScroll = () => syncMobileProjects(true);
      track.addEventListener('scroll', onTrackScroll, { passive: true });
      syncMobileProjects(false);

      const enterTrigger = ScrollTrigger.create({
        trigger: '#projets',
        start: 'top 78%',
        once: true,
        onEnter: () => {
          if (!hasEnteredProjects) {
            hasEnteredProjects = true;
            runDecodeOnSlide(lastMobileIdx);
          }
        }
      });

      return () => {
        track.removeEventListener('scroll', onTrackScroll);
        enterTrigger.kill();
        track.scrollLeft = 0;
        slides.forEach(s => {
          s.classList.remove('is-current');
          const ghost = $('.slide-ghost-num', s);
          if (ghost) ghost.style.transform = '';
        });
      };
    });

    // Boutons d'accès rapide aux 3 slides dans le HUD Projets
    $$('.hud-btn').forEach(btn => {
      btn.addEventListener('click', () => jumpToProjectSlide(Number(btn.dataset.jumpSlide || 0)));
    });
  }

  // -------------------------------------------------------
  // 5b. Frise chronologique liée au scroll (seuil 55 % viewport)
  // -------------------------------------------------------
  let timelineRaf = 0;
  function updateTimelineOnScroll() {
    timelineRaf = 0;
    const container = $('#tl-container');
    const beam = $('#tl-beam');
    const aura = $('#tl-aura');
    const counter = $('#timeline-counter');
    const steps = $$('.tl-step', container || document);
    if (!container || !beam || !steps.length) return;

    const containerRect = container.getBoundingClientRect();
    const beamStartOffset = 16;
    const maxHeight = Math.max(0, containerRect.height - 32);

    if (reduceMotion) {
      beam.style.height = `${maxHeight}px`;
      if (aura) aura.style.top = `${maxHeight + beamStartOffset}px`;
      steps.forEach((step, idx) => {
        step.classList.toggle('is-active', idx === steps.length - 1);
        step.classList.toggle('is-passed', idx < steps.length - 1);
        const year = $('.tl-year', step);
        if (year) year.style.setProperty('--fill', '100%');
      });
      if (counter) counter.textContent = `${String(steps.length).padStart(2, '0')} / ${String(steps.length).padStart(2, '0')}`;
      return;
    }

    const triggerY = window.innerHeight * 0.55;
    const rawBeam = triggerY - (containerRect.top + beamStartOffset);
    const beamPx = Math.max(0, Math.min(maxHeight, rawBeam));

    beam.style.height = `${beamPx.toFixed(1)}px`;
    if (aura) aura.style.top = `${(beamPx + beamStartOffset).toFixed(1)}px`;

    let activeIdx = -1;
    steps.forEach((step, idx) => {
      const node = $('.tl-node', step);
      const year = $('.tl-year', step);
      const nodeRect = node ? node.getBoundingClientRect() : step.getBoundingClientRect();
      const nodeY = (nodeRect.top + nodeRect.height / 2) - (containerRect.top + beamStartOffset);

      if (beamPx >= nodeY - 6) activeIdx = idx;

      if (year) {
        const fillPct = Math.max(0, Math.min(100, ((beamPx - (nodeY - 75)) / 145) * 100));
        year.style.setProperty('--fill', `${fillPct.toFixed(1)}%`);
      }
    });

    steps.forEach((step, idx) => {
      step.classList.toggle('is-active', idx === activeIdx);
      step.classList.toggle('is-passed', idx < activeIdx);
    });

    if (counter) {
      const shown = Math.max(0, activeIdx + 1);
      counter.textContent = `${String(shown).padStart(2, '0')} / ${String(steps.length).padStart(2, '0')}`;
    }
  }

  function scheduleTimelineUpdate() {
    if (!timelineRaf) timelineRaf = requestAnimationFrame(updateTimelineOnScroll);
  }

  function initTimeline() {
    window.addEventListener('scroll', scheduleTimelineUpdate, { passive: true });
    window.addEventListener('resize', scheduleTimelineUpdate, { passive: true });
    if (lenis) lenis.on('scroll', scheduleTimelineUpdate);
    scheduleTimelineUpdate();
  }

  // -------------------------------------------------------
  // 6. Modales (Architecture + Aperçu PDF + Palette Ctrl+K)
  // -------------------------------------------------------
  const modal = $('#project-modal');
  const modalPanel = $('.modal-panel', modal);
  const pdfModal = $('#pdf-modal');
  const pdfPanel = $('.pdf-modal-panel', pdfModal);
  const pdfIframe = $('#pdf-iframe');
  const cmdPalette = $('#cmd-palette');
  const cmdInput = $('#cmd-input');
  const cmdList = $('#cmd-list');
  let modalTrigger = null;

  function lockScroll() {
    document.body.classList.add('modal-open');
    lenis?.stop();
  }
  function unlockScrollIfNoneOpen() {
    const anyOpen = [modal, pdfModal, cmdPalette].some(m => m && !m.hidden) || $('#mobile-menu')?.classList.contains('is-open');
    if (!anyOpen) {
      document.body.classList.remove('modal-open');
      lenis?.start();
    }
  }

  function openModal(id, trigger) {
    const data = projectsMeta[id];
    if (!data || !modal) return;
    closePdfModal();
    closeCmdPalette();
    const loc = data[currentLang];
    modalTrigger = trigger || document.activeElement;
    $('#modal-title').textContent = loc.title;
    $('#modal-subtitle').textContent = loc.subtitle;
    $('#modal-desc').textContent = loc.desc;
    $('#modal-tree').textContent = data.tree.join('\n');
    const points = $('#modal-points');
    points.innerHTML = '';
    loc.points.forEach(point => {
      const li = document.createElement('li');
      li.textContent = point;
      points.appendChild(li);
    });
    $('#modal-repo-link').setAttribute('href', data.repoUrl);
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    lockScroll();
    modalPanel?.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    unlockScrollIfNoneOpen();
    modalTrigger?.focus?.({ preventScroll: true });
  }

  function openPdfModal(trigger) {
    if (!pdfModal) return;
    closeModal();
    closeCmdPalette();
    modalTrigger = trigger || document.activeElement;
    if (pdfIframe) {
      pdfIframe.setAttribute('src', 'assets/docs/cv.pdf');
    }
    pdfModal.hidden = false;
    pdfModal.setAttribute('aria-hidden', 'false');
    lockScroll();
    pdfPanel?.focus();
  }

  function closePdfModal() {
    if (!pdfModal || pdfModal.hidden) return;
    pdfModal.hidden = true;
    pdfModal.setAttribute('aria-hidden', 'true');
    if (pdfIframe) {
      pdfIframe.setAttribute('src', 'about:blank');
      pdfIframe.removeAttribute('src');
    }
    unlockScrollIfNoneOpen();
    modalTrigger?.focus?.({ preventScroll: true });
  }

  $$('.open-arch-btn').forEach(btn => btn.addEventListener('click', () => openModal(btn.dataset.project, btn)));
  $('#close-modal-btn')?.addEventListener('click', closeModal);
  $('#close-modal-footer')?.addEventListener('click', closeModal);
  $('#modal-backdrop-close')?.addEventListener('click', closeModal);

  $('#open-pdf-modal-btn')?.addEventListener('click', function () { openPdfModal(this); });
  $('#close-pdf-modal-btn')?.addEventListener('click', closePdfModal);
  $('#pdf-backdrop-close')?.addEventListener('click', closePdfModal);

  // Palette clavier Ctrl + K
  let cmdSelected = 0;
  let cmdFiltered = [];

  function getCommands() {
    const isFr = currentLang === 'fr';
    return [
      { label: isFr ? 'Aller à Accueil' : 'Go to Home', hint: '#accueil', run: () => smoothScrollTo(0) },
      { label: isFr ? 'Aller à À propos' : 'Go to About', hint: '#apropos', run: () => goToSection('apropos') },
      { label: isFr ? 'Projet : Comparateur de prix' : 'Project: Price comparator', hint: 'Slide I', run: () => jumpToProjectSlide(0) },
      { label: isFr ? 'Projet : BiblioIIT' : 'Project: BiblioIIT', hint: 'Slide II', run: () => jumpToProjectSlide(1) },
      { label: isFr ? 'Projet : Amazon Web Scraper' : 'Project: Amazon Web Scraper', hint: 'Slide III', run: () => jumpToProjectSlide(2) },
      { label: isFr ? 'Aller au CV' : 'Go to Resume', hint: '#cv', run: () => goToSection('cv') },
      { label: isFr ? 'Aperçu rapide du CV (PDF)' : 'Quick PDF Resume preview', hint: 'PDF', run: () => openPdfModal() },
      { label: isFr ? 'Aller à Contact' : 'Go to Contact', hint: '#contact', run: () => goToSection('contact') },
      { label: isFr ? 'Copier yogne.sihouli@iit.ci' : 'Copy yogne.sihouli@iit.ci', hint: 'Mail', run: () => $('#copy-email-btn')?.click() },
      { label: isFr ? 'Changer de langue (FR / EN)' : 'Switch language (FR / EN)', hint: isFr ? 'EN' : 'FR', run: () => applyLanguage(isFr ? 'en' : 'fr') },
      { label: isFr ? 'Ouvrir « Fais-en le tien »' : 'Open "Make it yours"', hint: 'Theme', run: () => setCustomizer(true) }
    ];
  }

  function renderCmdList(query = '') {
    if (!cmdList) return;
    const q = query.trim().toLowerCase();
    cmdFiltered = getCommands().filter(c => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q));
    cmdSelected = 0;
    cmdList.innerHTML = '';
    if (!cmdFiltered.length) {
      const empty = document.createElement('div');
      empty.className = 'cmd-item';
      empty.textContent = currentLang === 'fr' ? 'Aucune commande trouvée.' : 'No matching command.';
      cmdList.appendChild(empty);
      return;
    }
    cmdFiltered.forEach((cmd, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cmd-item' + (idx === 0 ? ' is-selected' : '');
      btn.setAttribute('role', 'option');
      btn.innerHTML = `<span>${escapeHtml(cmd.label)}</span><span class="cmd-hint">${escapeHtml(cmd.hint)}</span>`;
      btn.addEventListener('click', () => {
        closeCmdPalette();
        cmd.run();
      });
      cmdList.appendChild(btn);
    });
  }

  function openCmdPalette() {
    if (!cmdPalette) return;
    closeModal();
    closePdfModal();
    setCustomizer(false);
    cmdPalette.hidden = false;
    cmdPalette.setAttribute('aria-hidden', 'false');
    lockScroll();
    if (cmdInput) cmdInput.value = '';
    renderCmdList('');
    cmdInput?.focus();
  }

  function closeCmdPalette() {
    if (!cmdPalette || cmdPalette.hidden) return;
    cmdPalette.hidden = true;
    cmdPalette.setAttribute('aria-hidden', 'true');
    unlockScrollIfNoneOpen();
  }

  $('#cmd-backdrop-close')?.addEventListener('click', closeCmdPalette);
  $('#footer-cmd-hint')?.addEventListener('click', openCmdPalette);
  cmdInput?.addEventListener('input', () => renderCmdList(cmdInput.value));
  cmdInput?.addEventListener('keydown', event => {
    if (!cmdFiltered.length) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      cmdSelected = (cmdSelected + 1) % cmdFiltered.length;
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      cmdSelected = (cmdSelected - 1 + cmdFiltered.length) % cmdFiltered.length;
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const chosen = cmdFiltered[cmdSelected];
      closeCmdPalette();
      chosen?.run();
      return;
    }
    $$('.cmd-item', cmdList).forEach((el, i) => el.classList.toggle('is-selected', i === cmdSelected));
  });

  // -------------------------------------------------------
  // 7. Navigation, indicateur glissant & scroll fluide
  // -------------------------------------------------------
  const header = $('#site-header');
  const burger = $('#burger-btn');
  const mobileMenu = $('#mobile-menu');
  const mobileSecIdx = $('#mobile-sec-idx');
  const mobileWatermark = $('#mobile-menu-watermark');
  const indicator = $('.nav-indicator');
  const sectionNumbers = { accueil: '01', apropos: '02', projets: '03', cv: '04', contact: '05' };
  let activeSection = 'accueil';

  function setMobileMenu(open) {
    if (!burger || !mobileMenu) return;
    if (open) {
      setCustomizer(false);
      header?.classList.remove('is-hidden');
    }
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    burger.classList.toggle('is-open', open);
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('mobile-menu-open', open);
    if (open) lockScroll();
    else unlockScrollIfNoneOpen();
  }
  burger?.addEventListener('click', () => setMobileMenu(!mobileMenu?.classList.contains('is-open')));
  document.addEventListener('click', event => {
    if (mobileMenu?.classList.contains('is-open') && !event.target.closest('#mobile-menu, #site-header')) {
      setMobileMenu(false);
    }
  });

  function placeIndicator() {
    const active = $('.desktop-nav .nav-link.is-active');
    if (!active || !indicator) return;
    const navBox = indicator.parentElement.getBoundingClientRect();
    const box = active.getBoundingClientRect();
    if (!box.width) return;
    indicator.style.setProperty('--ind-x', `${(box.left - navBox.left + 16).toFixed(1)}px`);
    indicator.style.setProperty('--ind-w', String(Math.max(box.width - 32, 8).toFixed(1)));
  }

  function setActiveSection(id) {
    activeSection = id;
    $$('.nav-link, .mobile-link').forEach(link => link.classList.toggle('is-active', link.dataset.nav === id));
    const num = sectionNumbers[id] || '01';
    if (mobileSecIdx) mobileSecIdx.textContent = `${num} / 05`;
    if (mobileWatermark) mobileWatermark.textContent = num;
    placeIndicator();
  }

  let lastScrollY = window.scrollY;
  let navJumpUntil = 0;

  function goToSection(targetId) {
    const target = document.getElementById(targetId);
    if (!target) return;
    setMobileMenu(false);
    navJumpUntil = performance.now() + 1250;
    header?.classList.remove('is-hidden');
    let docTop = 0;
    for (let node = target; node; node = node.offsetParent) docTop += node.offsetTop;
    let top = docTop - (window.innerWidth >= 920 ? 80 : 64);
    if (targetId === 'projets' && horizontalTrigger) top = horizontalTrigger.start;
    smoothScrollTo(top);
    setActiveSection(targetId);
  }

  $$('[data-nav]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      goToSection(link.dataset.nav);
    });
  });

  function updateActiveOnScroll() {
    const y = window.scrollY;
    header?.classList.toggle('is-scrolled', y > 18);

    // Smart Sticky : masque la barre à la descente, la réaffiche dès qu'on remonte
    const drawerOpen = drawer && !drawer.hidden;
    const menuOpen = mobileMenu?.classList.contains('is-open');
    const headerFocused = header && header.contains(document.activeElement);
    if (menuOpen || drawerOpen || headerFocused || y <= 90) {
      header?.classList.remove('is-hidden');
    } else if (performance.now() > navJumpUntil) {
      if (y > lastScrollY + 4) header?.classList.add('is-hidden');
      else if (y < lastScrollY - 4) header?.classList.remove('is-hidden');
    }
    lastScrollY = y;

    const mid = y + window.innerHeight * 0.38;
    let current = 'accueil';
    $$('.scene').forEach(sec => {
      const top = sec.getBoundingClientRect().top + y;
      if (mid >= top) current = sec.dataset.scene;
    });
    if (current !== activeSection) setActiveSection(current);
  }
  window.addEventListener('scroll', updateActiveOnScroll, { passive: true });
  window.addEventListener('resize', () => {
    placeIndicator();
    if (typeof window.ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
  });
  if (document.fonts?.ready) document.fonts.ready.then(placeIndicator);

  // -------------------------------------------------------
  // 8. Lampe torche du curseur, inclinaison & boutons magnétiques
  // -------------------------------------------------------
  if (canHover && !reduceMotion) {
    const torch = $('#torch-beam');
    let frame = 0;
    window.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        html.style.setProperty('--mx', `${e.clientX}px`);
        html.style.setProperty('--my', `${e.clientY}px`);
        torch?.classList.add('is-on');
      });
    }, { passive: true });
    document.addEventListener('mouseleave', () => torch?.classList.remove('is-on'));

    $$('.tilt').forEach(card => {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty('--rx', `${(-y * 3.5).toFixed(2)}deg`);
        card.style.setProperty('--ry', `${(x * 3.5).toFixed(2)}deg`);
      });
      card.addEventListener('pointerleave', () => {
        card.style.removeProperty('--rx');
        card.style.removeProperty('--ry');
      });
    });

    $$('[data-magnetic]').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--tx', `${((e.clientX - (r.left + r.width / 2)) * 0.18).toFixed(1)}px`);
        el.style.setProperty('--ty', `${((e.clientY - (r.top + r.height / 2)) * 0.24).toFixed(1)}px`);
      });
      el.addEventListener('pointerleave', () => {
        el.style.removeProperty('--tx');
        el.style.removeProperty('--ty');
      });
    });
  }

  // -------------------------------------------------------
  // 9. Bande d'icônes monochromes réactive à la vitesse du scroll
  // -------------------------------------------------------
  const marqueeRow = $('#marquee-row');
  if (marqueeRow) {
    const track = marqueeRow.firstElementChild;
    if (reduceMotion) {
      marqueeRow.classList.add('is-static');
    } else {
      const clone = track.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      marqueeRow.appendChild(clone);

      let x = 0;
      let velocity = 0;
      let lastY = window.scrollY;
      let paused = false;
      let visible = true;
      marqueeRow.parentElement.addEventListener('pointerenter', () => { paused = true; });
      marqueeRow.parentElement.addEventListener('pointerleave', () => { paused = false; });
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(marqueeRow.parentElement);
      }

      const tick = () => {
        const dy = window.scrollY - lastY;
        lastY = window.scrollY;
        const target = Math.max(-14, Math.min(14, dy * 0.3));
        velocity += (target - velocity) * 0.08;
        if (visible) {
          const base = paused ? 0 : 0.55;
          const width = track.offsetWidth;
          x -= base + velocity;
          if (width > 0) {
            if (x <= -width) x += width;
            if (x > 0) x -= width;
          }
          marqueeRow.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  }

  // -------------------------------------------------------
  // 10. Contact
  // -------------------------------------------------------
  const copyBtn = $('#copy-email-btn');
  copyBtn?.addEventListener('click', async () => {
    const email = $('#my-email')?.textContent.trim() || 'yogne.sihouli@iit.ci';
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = t('contact.copied');
    } catch {
      window.location.href = `mailto:${email}`;
    }
    window.setTimeout(() => { copyBtn.textContent = t('contact.copy'); }, 1800);
  });

  const toggleBtn = $('#toggle-contact-form');
  const toggleLabel = $('#toggle-contact-label');
  const collapse = $('#contact-form-collapse');
  function syncToggleLabel() {
    if (!toggleLabel || !collapse) return;
    toggleLabel.textContent = t(collapse.classList.contains('is-open') ? 'contact.toggleClose' : 'contact.toggleOpen');
  }
  toggleBtn?.addEventListener('click', () => {
    if (!collapse) return;
    const open = collapse.classList.toggle('is-open');
    toggleBtn.setAttribute('aria-expanded', String(open));
    collapse.setAttribute('aria-hidden', String(!open));
    syncToggleLabel();
    if (open) window.setTimeout(() => $('#name')?.focus({ preventScroll: true }), reduceMotion ? 0 : 420);
  });

  $('#contact-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#name').value.trim();
    const replyTo = $('#email').value.trim();
    const type = $('#project-type')?.value || '';
    const timeline = $('#timeline')?.value || '';
    const message = $('#message').value.trim();
    const subject = type ? `${type} (${name})` : `Message de ${name}`;
    const meta = [type && `Type : ${type}`, timeline && `Délai : ${timeline}`].filter(Boolean).join(', ');
    const body = `${message}${meta ? `\n\n${meta}` : ''}\n\n${name}\n${replyTo}`;
    const feedback = $('#form-success');
    if (feedback) feedback.hidden = false;
    window.location.href = `mailto:yogne.sihouli@iit.ci?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  // -------------------------------------------------------
  // 11. Données temps réel : Horloge, Météo, Spotify, GitHub
  // -------------------------------------------------------
  const tileHour = $('#tile-hour');
  const tileMin = $('#tile-min');
  const footerClock = $('#footer-clock');
  function updateClock() {
    let hh = '--';
    let mm = '--';
    try {
      const parts = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Africa/Abidjan', hour: '2-digit', minute: '2-digit' }).formatToParts(new Date());
      hh = parts.find(p => p.type === 'hour')?.value || '--';
      mm = parts.find(p => p.type === 'minute')?.value || '--';
    } catch {
      const d = new Date();
      hh = String(d.getHours()).padStart(2, '0');
      mm = String(d.getMinutes()).padStart(2, '0');
    }
    if (tileHour) tileHour.textContent = hh;
    if (tileMin) tileMin.textContent = mm;
    if (footerClock) footerClock.textContent = `${hh}:${mm} · Grand-Bassam`;
  }
  updateClock();
  window.setInterval(updateClock, 15000);

  const tileTemp = $('#tile-temp');
  if (tileTemp) {
    fetch('https://api.open-meteo.com/v1/forecast?latitude=5.2118&longitude=-3.7388&current=temperature_2m')
      .then(r => (r.ok ? r.json() : null))
      .then(data => {
        const temp = data?.current?.temperature_2m;
        if (typeof temp === 'number') {
          tileTemp.textContent = `${Math.round(temp)}°`;
        }
      })
      .catch(() => {});
  }

  const spotifyImg = $('#spotify-live-img');
  const spotifyBase = 'https://spotify-github-profile.kittinanx.com/api/view?uid=31ptwpvc6oszh5qlbbwx6qcjag2i&cover_image=true&theme=novatorem&show_offline=true&background_color=0d0d0f&interchange=true&profanity=true&hide_remaster=true&bar_color=e4e4e7&bar_color_cover=false';
  const refreshSpotify = () => { if (spotifyImg) spotifyImg.src = `${spotifyBase}&t=${Date.now()}`; };
  $('#music-refresh-btn')?.addEventListener('click', refreshSpotify);
  window.setInterval(refreshSpotify, 60000);

  const ghList = $('#gh-repos');
  const ghLangs = $('#gh-langs');
  let ghRepos = null;

  function renderGithub() {
    if (!ghRepos || !ghList) return;
    const dateFmt = new Intl.DateTimeFormat(currentLang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    ghList.innerHTML = ghRepos.slice(0, 5).map(r => {
      const when = r.pushed_at || r.updated_at;
      const date = when ? `${t('gh.updated')} ${dateFmt.format(new Date(when))}` : '';
      return `<li><a class="gh-row" href="${escapeHtml(r.html_url)}" target="_blank" rel="noopener noreferrer"><span class="gh-name">${escapeHtml(r.name)}</span><span class="gh-lang">${escapeHtml(r.language || '')}</span><span class="gh-date">${escapeHtml(date)}</span></a></li>`;
    }).join('');

    const counts = {};
    ghRepos.forEach(r => { if (r.language) counts[r.language] = (counts[r.language] || 0) + 1; });
    const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    if (ghLangs && entries.length) {
      const total = entries.reduce((sum, [, n]) => sum + n, 0);
      ghLangs.hidden = false;
      ghLangs.innerHTML = `
        <div class="gh-lang-bar" role="img" aria-label="${escapeHtml(t('gh.langs'))}">${entries.map(([lang, n], i) => `<span title="${escapeHtml(lang)}" style="flex:${n};opacity:${Math.max(0.3, 1 - i * 0.22)}"></span>`).join('')}</div>
        <div class="gh-lang-legend">${entries.map(([lang, n]) => `<span>${escapeHtml(lang)} (${n}/${total})</span>`).join('')}</div>`;
    }
    setupLineDraw();
    if (ghList) delete ghList.dataset.cascadeBound;
    if (ghLangs) {
      const legend = $('.gh-lang-legend', ghLangs);
      if (legend) delete legend.dataset.cascadeBound;
    }
    setupStaggerCascades();
    if (typeof window.ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
  }

  fetch('https://api.github.com/users/Yh290507/repos?sort=pushed&per_page=30')
    .then(r => (r.ok ? r.json() : null))
    .then(repos => {
      if (!Array.isArray(repos)) return;
      const own = repos.filter(r => !r.fork);
      if (!own.length) return;
      ghRepos = own;
      renderGithub();
    })
    .catch(() => {});

  // -------------------------------------------------------
  // 12. Panneau de personnalisation (Fais-en le tien)
  // -------------------------------------------------------
  const drawer = $('#customizer-drawer');
  const customToggle = $('#customizer-toggle');
  function setCustomizer(open) {
    if (!drawer) return;
    if (open) {
      if (mobileMenu?.classList.contains('is-open')) setMobileMenu(false);
      header?.classList.remove('is-hidden');
    }
    drawer.hidden = !open;
    drawer.setAttribute('aria-hidden', String(!open));
    customToggle?.setAttribute('aria-expanded', String(open));
  }
  customToggle?.addEventListener('click', () => setCustomizer(drawer.hidden));
  $('#close-customizer-btn')?.addEventListener('click', () => setCustomizer(false));

  function setTheme(theme) {
    html.setAttribute('data-theme', theme);
    try { localStorage.setItem('yh-theme', theme); } catch {}
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#f4f4f5' : '#000000');
  }

  const markPreset = value => $$('[data-preset-bg]').forEach(b => b.classList.toggle('is-active', b.dataset.presetBg === value));
  $$('[data-preset-bg]').forEach(btn => btn.addEventListener('click', () => {
    const value = btn.dataset.presetBg;
    markPreset(value);
    if (value === 'light') {
      html.style.removeProperty('--bg');
      setTheme('light');
    } else {
      setTheme('dark');
      html.style.setProperty('--bg', value);
    }
  }));

  $$('[data-finish]').forEach(btn => btn.addEventListener('click', () => {
    $$('[data-finish]').forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    html.setAttribute('data-finish', btn.dataset.finish);
  }));

  $$('[data-radius]').forEach(btn => btn.addEventListener('click', () => {
    $$('[data-radius]').forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    html.style.setProperty('--card-radius', btn.dataset.radius);
  }));

  const grainLayer = $('#grain');
  if (grainLayer) {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext('2d');
    const img = ctx.createImageData(128, 128);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = Math.random() * 255;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    grainLayer.style.backgroundImage = `url(${c.toDataURL('image/png')})`;
  }
  $('#grain-slider')?.addEventListener('input', e => {
    html.style.setProperty('--grain-opacity', (Number(e.target.value) / 400).toFixed(3));
  });

  $('#reset-customizer-btn')?.addEventListener('click', () => {
    setTheme('dark');
    html.removeAttribute('data-finish');
    html.style.removeProperty('--bg');
    html.style.setProperty('--card-radius', '20px');
    html.style.setProperty('--grain-opacity', '0');
    markPreset('#000000');
    $$('[data-finish]').forEach((b, i) => b.classList.toggle('is-active', i === 0));
    $$('[data-radius]').forEach((b, i) => b.classList.toggle('is-active', i === 2));
    const slider = $('#grain-slider');
    if (slider) slider.value = '0';
  });

  // -------------------------------------------------------
  // 13. Langue & Clavier
  // -------------------------------------------------------
  function applyLanguage(lang) {
    currentLang = lang;
    html.setAttribute('lang', lang);
    try { localStorage.setItem('yh-lang', lang); } catch {}
    const dict = i18n[lang];
    $$('[data-i18n]').forEach(el => { if (dict[el.dataset.i18n]) el.textContent = dict[el.dataset.i18n]; });
    $$('[data-i18n-html]').forEach(el => { if (dict[el.dataset.i18nHtml]) el.innerHTML = dict[el.dataset.i18nHtml]; });
    $$('[data-i18n-placeholder]').forEach(el => { if (dict[el.dataset.i18nPlaceholder]) el.setAttribute('placeholder', dict[el.dataset.i18nPlaceholder]); });
    const langBtn = $('#lang-toggle');
    if (langBtn) {
      langBtn.textContent = lang === 'fr' ? 'EN' : 'FR';
      langBtn.setAttribute('aria-label', lang === 'fr' ? 'Switch to English' : 'Passer en français');
    }
    syncToggleLabel();
    renderAllDemos();
    renderGithub();
    setupManifestoScrub();
    window.requestAnimationFrame(() => {
      placeIndicator();
      if (typeof window.ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
    });
  }
  $('#lang-toggle')?.addEventListener('click', () => applyLanguage(currentLang === 'fr' ? 'en' : 'fr'));

  document.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (cmdPalette?.hidden) openCmdPalette();
      else closeCmdPalette();
      return;
    }
    if (event.key === 'Escape') {
      closeModal();
      closePdfModal();
      closeCmdPalette();
      setCustomizer(false);
      setMobileMenu(false);
    }
    if (event.key === 'Tab' && modal && !modal.hidden) {
      const focusable = $$('a[href], button:not([disabled])', modalPanel);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });

  // -------------------------------------------------------
  // Initialisation globale
  // -------------------------------------------------------
  applyLanguage(currentLang);
  initHero3D();
  initContactGlobe();
  initScrollMotion();
  initTimeline();
  setActiveSection(activeSection);
});
