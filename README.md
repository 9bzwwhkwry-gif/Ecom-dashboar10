# EcomGestion — PWA Tableau de Bord E-commerce

Application web progressive (PWA) complète pour la gestion des ventes, produits et dépenses e-commerce.

---

## 🚀 DÉPLOIEMENT SUR VERCEL EN MOINS DE 10 MINUTES

### Méthode 1 — Via GitHub + Vercel (recommandée)

**Étape 1 : Créer un dépôt GitHub**
1. Allez sur https://github.com/new
2. Nommez le dépôt `ecom-dashboard`
3. Laissez-le public ou privé (les deux fonctionnent)
4. Cliquez **Create repository**

**Étape 2 : Pousser le projet**
```bash
cd ecom-dashboard
git init
git add .
git commit -m "Initial commit - EcomGestion PWA"
git branch -M main
git remote add origin https://github.com/VOTRE_NOM/ecom-dashboard.git
git push -u origin main
```

**Étape 3 : Déployer sur Vercel**
1. Allez sur https://vercel.com et connectez-vous (gratuit)
2. Cliquez **Add New Project**
3. Importez votre dépôt `ecom-dashboard`
4. Vercel détecte automatiquement Vite — ne changez rien
5. Cliquez **Deploy**
6. ✅ En 60-90 secondes, votre lien public est prêt !

**Votre lien ressemblera à :** `https://ecom-dashboard-xxxx.vercel.app`

---

### Méthode 2 — Via Vercel CLI (sans GitHub)

```bash
# Installer Vercel CLI
npm install -g vercel

# Dans le dossier du projet
cd ecom-dashboard
npm install
npm run build

# Déployer
vercel

# Suivez les instructions, puis :
vercel --prod
```

---

## 📱 INSTALLER L'APPLICATION SUR TÉLÉPHONE

### Sur Android (Chrome)
1. Ouvrez le lien dans **Chrome**
2. Une bannière "Ajouter à l'écran d'accueil" apparaît automatiquement
3. Si la bannière n'apparaît pas : Menu (⋮) → **Ajouter à l'écran d'accueil**
4. Appuyez sur **Ajouter**
5. L'application s'installe comme une vraie app native ✅

### Sur iPhone (Safari)
1. Ouvrez le lien dans **Safari** (obligatoire, pas Chrome)
2. Appuyez sur l'icône de partage (carré avec flèche vers le haut)
3. Faites défiler et appuyez sur **"Sur l'écran d'accueil"**
4. Appuyez sur **Ajouter**
5. L'application s'installe sur l'écran d'accueil ✅

**Important :** Sur iPhone, utiliser Safari. Sur Android, utiliser Chrome.

---

## 📂 STRUCTURE DU PROJET

```
ecom-dashboard/
├── public/
│   └── icons/
│       ├── icon-144.png
│       ├── icon-180.png
│       ├── icon-192.png
│       └── icon-512.png
├── src/
│   ├── components/
│   │   └── UI.jsx          — Composants partagés (Sheet, Toast, Confirm…)
│   ├── context/
│   │   └── AppContext.jsx   — État global + logique métier
│   ├── hooks/
│   │   └── useToast.js      — Hook notifications
│   ├── pages/
│   │   ├── Dashboard.jsx    — Tableau de bord
│   │   ├── Ventes.jsx       — Gestion des ventes
│   │   ├── Produits.jsx     — Catalogue produits
│   │   └── Depenses.jsx     — Gestion des dépenses
│   ├── utils/
│   │   └── format.js        — Formatage des montants, dates
│   ├── App.jsx              — Navigation principale
│   ├── index.css            — Design system complet
│   └── main.jsx             — Point d'entrée React
├── index.html
├── vite.config.js           — Config Vite + PWA
├── vercel.json              — Config déploiement
└── package.json
```

---

## ⚡ LANCEMENT EN LOCAL

```bash
npm install
npm run dev
# Ouvrez http://localhost:5173
```

## 🏗️ BUILD PRODUCTION

```bash
npm run build
npm run preview
```

---

## 🔧 FONCTIONNALITÉS

- **Tableau de bord** : KPIs en temps réel, filtres par période (jour/semaine/mois/tout)
- **Ventes** : Enregistrement en < 30 secondes, produit saisi librement
- **Produits** : Catalogue indépendant, calcul automatique bénéfice unitaire et marge
- **Dépenses** : Par catégorie, filtres multiples
- **Calculs automatiques** : CA, coût d'achat, dépenses, bénéfice brut, bénéfice net, marge %
- **PWA** : Installation sur Android et iPhone, fonctionne hors ligne
- **Persistance** : Données sauvegardées localement dans le navigateur (localStorage)
