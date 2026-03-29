# Portfoli AI 🚀

A full-stack, AI-powered portfolio builder that lets you create, preview, and publish stunning professional portfolios in minutes — with built-in templates, Gemini AI content generation, GitHub integration, and a community showcase gallery.

---

## ✨ Features

- **30+ Unique Templates** — Fresher, Employee, and Business portfolio templates with distinct layouts and animations
- **AI Content Generation** — Powered by Google Gemini to auto-write bios, skills, and descriptions
- **Live Preview** — Real-time isolated iframe preview of your portfolio
- **GitHub Push** — Push your portfolio as a standalone HTML file directly to a GitHub repo
- **Community Gallery** — Publish your portfolio to the public Showcase gallery
- **Firebase Auth** — Email/password, Google, and GitHub sign-in
- **Firebase Storage** — Image uploads for project screenshots
- **ATS Analyzer** — Resume analysis powered by AI

---

## 🛠️ Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 19, TypeScript, Vite 6 |
| Styling | Tailwind CSS v4, Vanilla CSS variables |
| Routing | React Router v7 |
| Backend | Express.js (optional API server) |
| Auth & DB | Firebase Auth, Firestore, Firebase Storage |
| AI | Google Gemini (`@google/genai`) |
| 3D | Three.js, React Three Fiber |
| Animations | Framer Motion |

---

## 📋 Prerequisites

- **Node.js** v18 or higher — [Download](https://nodejs.org)
- **npm** v9 or higher (comes with Node.js)
- A **Firebase project** (free tier works) — [Create one](https://console.firebase.google.com)
- A **Google Gemini API key** — [Get one](https://aistudio.google.com/app/apikey)

---

## 🚀 Installation & Setup

### 1. Clone or Extract the Project

```bash
# If cloning from Git:
git clone <your-repo-url>
cd finalportfoliov1

# Or extract the ZIP and open the folder in your terminal
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory (copy the template below):

```env
# Google Gemini AI — get your key at https://aistudio.google.com/app/apikey
VITE_GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_API_KEY=your_gemini_api_key_here

# Firebase — get these from your Firebase project settings
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX

# Netlify (optional — only needed for the one-click deploy feature)
NETLIFY_API=your_netlify_personal_access_token
```

### 4. Set Up Firebase

#### Enable Services in the Firebase Console:
1. Go to [Firebase Console](https://console.firebase.google.com) → your project
2. **Authentication** → Sign-in method → Enable:
   - Email/Password
   - Google
   - GitHub (requires a GitHub OAuth App)
3. **Firestore Database** → Create database (choose a region)
4. **Storage** → Get started

#### Deploy Security Rules:

**Firestore Rules** — In Firebase Console → Firestore → Rules, paste:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /published_portfolios/{portfolioId} {
      allow read: if true;
      allow create, update: if request.auth != null;
      allow delete: if request.auth != null
                    && request.auth.uid == resource.data.userId;
    }
    match /users/{userId} {
      allow read:  if true;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

**Storage Rules** — In Firebase Console → Storage → Rules, paste:
```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /projects/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null
                   && request.resource.size < 5 * 1024 * 1024
                   && request.resource.contentType.matches('image/.*');
    }
    match /team/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null
                   && request.resource.size < 5 * 1024 * 1024
                   && request.resource.contentType.matches('image/.*');
    }
  }
}
```

---

## ▶️ Running the App

### Development Mode (recommended)

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### With the Express API Server (for ATS Analyzer & Netlify deploy features)

```bash
npm start
```

This runs both the Vite dev server (port 5173) and the Express API server (port 5174) concurrently.

### Production Build

```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
finalportfoliov1/
├── App.tsx                  # Root router & providers
├── index.tsx                # React entry point
├── firebase.ts              # Firebase initialization
├── types.ts                 # TypeScript type definitions
├── constants.tsx            # Template definitions & metadata
│
├── pages/                   # Route-level page components
│   ├── LandingPage.tsx
│   ├── BuilderPage.tsx      # Multi-step portfolio builder form
│   ├── PreviewPage.tsx      # Live preview + publish/deploy
│   ├── GalleryPage.tsx      # Community showcase
│   ├── LoginPage.tsx
│   ├── SignupPage.tsx
│   └── ATSAnalyzerPage.tsx
│
├── components/              # Reusable UI components
│   ├── Navbar.tsx
│   ├── PortfolioView.tsx    # Template renderer
│   ├── IsolatedPreview.tsx  # iframe-based preview
│   └── templates/           # Legacy template components
│
├── context/                 # React context providers
│   ├── AuthContext.tsx
│   ├── PortfolioContext.tsx
│   └── ThemeContext.tsx
│
├── src/
│   ├── lib/                 # Core utilities
│   │   ├── publishPortfolio.ts   # Firestore publish/fetch
│   │   ├── storage.ts            # Firebase Storage uploads
│   │   ├── githubApi.ts          # GitHub REST API helpers
│   │   ├── deployService.ts      # Netlify deploy
│   │   └── generator/            # HTML bundle generator
│   │
│   ├── templates/           # Polymorphic template system
│   │   ├── index.ts         # Template registry
│   │   ├── Minimal/
│   │   ├── Bento/
│   │   └── Aurora/
│   │
│   └── components/          # Shared low-level components
│
├── hooks/                   # Custom React hooks
├── server/                  # Express.js API server
│
├── firebase.json            # Firebase CLI config
├── firestore.rules          # Firestore security rules
├── storage.rules            # Storage security rules
├── vite.config.ts           # Vite bundler config
└── package.json
```

---

## 🔑 Key Features Usage

### Building a Portfolio
1. Sign up / Log in
2. Click **Build** in the navbar
3. Choose your **goal** (Job Search or Business)
4. Pick a **template**
5. Fill in your details across all steps
6. Click **Live Preview** to see the result

### Publishing to Gallery
- From the Preview page, click **Publish**
- Your portfolio appears in the **Gallery** page

### Pushing to GitHub
- From the Preview page, click the GitHub icon
- Authorise with your GitHub account
- Configure repo name and click **Push**

### AI Content Generation
- On any text field with the **✨ AI Generate** badge, click it
- Accept or discard the suggestion

---

## 🐛 Troubleshooting

| Issue | Fix |
|-------|-----|
| `VITE_GEMINI_API_KEY` not working | Make sure the key is set in `.env` and restart `npm run dev` |
| Publish fails with `permission-denied` | Update Firestore rules in Firebase Console (see Setup step 4) |
| Image upload fails | Update Storage rules in Firebase Console (see Setup step 4) |
| Preview page blank | Check browser console for errors; ensure a template was selected |
| GitHub push fails | Make sure you authorised with `public_repo` scope |

---

## 📄 License

This project is private. All rights reserved.
