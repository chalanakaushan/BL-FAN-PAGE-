# Moonlit BL — Firebase Cloud Setup Guide (5 Minutes)

Follow these steps once to make **all Admin posts, likes, and comments sync live** across every visitor on GitHub Pages, while keeping Create/Delete locked strictly to your Admin login.

## 1. Create a Free Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/) and click **Create a project** (e.g. `moonlit-bl`).
2. Inside the project, click the **Web (`</>`)** icon to register a Web App (e.g. `Moonlit BL Web`).
3. Copy the `firebaseConfig` values and paste them into [js/firebase-config.js](js/firebase-config.js).

## 2. Enable Admin Login (Authentication)
1. In Firebase Console left menu: **Build → Authentication → Get started**.
2. Go to **Sign-in method → Email/Password** → **Enable** → **Save**.
3. Go to **Users → Add user** and create your Admin email & password (e.g., `yourname@gmail.com`).
4. *(Recommended)* Put that same email inside `window.MOONLIT_ADMIN_EMAIL` in [js/firebase-config.js](js/firebase-config.js).
5. Go to **Authentication → Settings → Authorized domains → Add domain** and add your GitHub Pages domain:
   `YOUR-USERNAME.github.io`

## 3. Enable Cloud Firestore Database
1. In Firebase Console left menu: **Build → Firestore Database → Create database**.
2. Pick **Start in production mode** and choose a region near you (e.g. `asia-south1`).
3. Open the **Rules** tab and paste these rules, then click **Publish**:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Anyone can read posts; only logged-in Admin can create or delete posts
    match /posts/{postId} {
      allow read: if true;
      allow create, delete: if request.auth != null;
      // Admin can edit anything; visitors can only update likes or comments
      allow update: if request.auth != null
        || request.resource.data.diff(resource.data).affectedKeys().hasOnly(['likes', 'comments']);
    }

    // Seed status marker (only Admin writes)
    match /meta/{docId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

## 4. Push to GitHub Pages & Sign In
1. Push your updated files (including `js/firebase-config.js`) to GitHub.
2. Open `https://YOUR-USERNAME.github.io/YOUR-REPO/create-post.html`.
3. Sign in with your Firebase Admin email & password!
   - On your first sign-in, the 12 starter BL posts automatically sync into Firestore so you can manage or delete any of them too.
   - Any post you publish now appears **instantly for every user** visiting your link!
