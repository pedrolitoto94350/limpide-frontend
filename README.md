# 🚀 Limpide - Frontend Simplifié

**Interface frontend ultra-légère pour le SaaS Limpide**

## 🎯 Objectif

Frontend Next.js minimaliste qui se connecte à une API backend. Déploiement facile sur Vercel sans dépendances lourdes.

## ✨ Fonctionnalités

- ✅ **Connexion/Inscription** simple
- ✅ **Dashboard** avec statistiques
- ✅ **Gestion clients** (liste, création)
- ✅ **Gestion projets** (création, déploiement)
- ✅ **Authentification JWT** (localStorage)
- ✅ **Design moderne** avec Tailwind CSS
- ✅ **Déploiement Vercel** en 1 clic

## 🏗️ Architecture

```
limpide-simple/
├── app/                    # Pages Next.js
│   ├── page.tsx           # Page d'accueil (login/register)
│   ├── dashboard/page.tsx # Dashboard utilisateur
│   └── layout.tsx         # Layout principal
├── lib/                   # Utilitaires
│   └── api.ts            # Client API Axios
└── Configuration simple
```

## 🚀 Déploiement sur Vercel

### Option 1 : Interface web (recommandé)
1. **Allez sur [vercel.com](https://vercel.com)**
2. **Connectez votre compte GitHub**
3. **Importez ce repo**
4. **Vercel détectera automatiquement** que c'est un projet Next.js
5. **Cliquez sur "Deploy"** 🎉

### Option 2 : CLI Vercel
```bash
# Installez Vercel CLI
npm i -g vercel

# Déployez
vercel --prod
```

## 🔧 Configuration

### Variables d'environnement (optionnel)
```bash
# .env.local
API_URL=http://localhost:3001  # URL de votre backend
```

### Backend API attendu
Le frontend appelle ces endpoints :
- `POST /api/auth/login` - Connexion
- `POST /api/auth/register` - Inscription
- `GET /api/clients` - Liste clients
- `POST /api/clients` - Créer client
- `GET /api/projects` - Liste projets
- `POST /api/projects` - Créer projet
- `POST /api/projects/:id/deploy` - Déployer projet

## 📦 Dépendances minimales

```json
{
  "next": "^15.1.7",
  "react": "^19.0.0",
  "axios": "^1.7.9",
  "tailwindcss": "^3.4.1"
}
```

## 🎨 Design

- **Tailwind CSS** pour le styling
- **Lucide React** pour les icônes
- **Sonner** pour les notifications
- **Gradients & ombres** modernes
- **Responsive** mobile/desktop

## 🔄 Workflow

1. **Utilisateur** se connecte/inscrit
2. **Token JWT** stocké dans localStorage
3. **Dashboard** affiche clients/projets
4. **Création projet** → Appel API backend
5. **Déploiement** → Génération site Vercel
6. **URL site** affichée dans le dashboard

## 🐛 Dépannage

### Problème : "Cannot connect to API"
```bash
# Vérifiez que le backend tourne
curl http://localhost:3001/api/health

# Configurez l'URL API
export API_URL=http://votre-backend.com
```

### Problème : "Build failed on Vercel"
- Vérifiez les logs de build dans Vercel
- Assurez-vous que Node.js 18+ est utilisé
- Les dépendances sont minimales, normalement pas de problème

## 📄 Licence

Usage personnel. Tous droits réservés.

---

**Déployé en 2 minutes sur Vercel !** 🚀