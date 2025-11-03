# 📚 Application E-Learning — Express.js & HTML/CSS/JS

Cette application web de **e-learning** offre une plateforme intuitive et ergonomique pour la **gestion et le suivi des cours en ligne**, en respectant les **bonnes pratiques d’interface homme-machine (IHM)**.  
Elle permet aux étudiants d’accéder aux ressources pédagogiques, de s’inscrire à des cours et de suivre leur progression, tandis que les enseignants peuvent gérer leurs contenus et leurs classes.

---

## 🧩 Structure du projet

```
/projet-elearning/
│
├── frontend/                # Interface utilisateur (HTML, CSS, JS)
│   ├── index.html
│   ├── pages/
│   ├── css/
│   ├── js/
│   └── images/
│
├── backend/                 # API et logique serveur (Node.js / Express.js)
│   ├── server.js
│   └─── index.js
│
└── README.md
```

---

## 🧠 Objectifs du projet

- Créer une **application de e-learning** complète et réactive.  
- Appliquer les **principes d’ergonomie logicielle et d’IHM** :  
  - Cohérence des éléments graphiques.  
  - Lisibilité, contrastes et hiérarchie visuelle.  
  - Navigation intuitive et retours visuels clairs.  
  - Accessibilité et responsive design.  
- Séparer clairement la logique front-end et back-end.  
- Favoriser une architecture modulaire et maintenable.

---

## ⚙️ Technologies utilisées

### 🎨 Frontend
- **HTML5 / CSS3 / JavaScript (Vanilla JS)**  
- **Bootstrap 5 / Flexbox / Grid Layout**  
- **Principes d’IHM :** feedback utilisateur, cohérence, affordance  
- **Responsive Design** (compatibilité mobile & desktop)

### 🖥️ Backend
- **Node.js 20+**
- **Express.js**
- **MongoDB** (ou **MySQL**, selon la configuration)
- **Dotenv** pour les variables d’environnement
- **CORS**, **Body-parser**, **Nodemon**

---

## 🚀 Installation et exécution

### 1️⃣ Cloner le projet
```bash
git clone https://github.com/<TON_UTILISATEUR_GITHUB>/projet-elearning.git
cd projet-elearning
```

### 2️⃣ Installer et lancer le backend
```bash
cd backend
npm install
npm start
```

➡️ Serveur : **http://localhost:3000**

### 3️⃣ Lancer le frontend
Ouvre simplement :
```
frontend/index.html
```
ou via **Live Server** dans VS Code.

➡️ Frontend : **http://localhost:5500** (par défaut)

---

## 🔗 Communication Frontend ↔ Backend

```js
fetch('http://localhost:3000/api/cours')
  .then(res => res.json())
  .then(data => afficherCours(data));
```

---

## 🧱 Bonnes pratiques d’IHM appliquées

- ✅ **Lisibilité :** typographie claire, contrastes respectés.  
- ✅ **Feedback utilisateur :** messages visuels (succès/erreur).  
- ✅ **Cohérence :** composants graphiques uniformes.  
- ✅ **Navigation fluide :** menus, boutons et interactions intuitives.  
- ✅ **Accessibilité :** balises ARIA, alternatives textuelles, navigation clavier.  
- ✅ **Responsivité :** design adaptatif sur mobile, tablette et desktop.

---

## 🧑‍💻 Auteur

**KHILA Ali**  
Ingénieur en Génie Informatique  
💼 Full Stack Developer — Java • Angular • Node.js • Express  
📧 ali.khila@enicar.ucar.tn
🌐 [LinkedIn](www.linkedin.com/in/ali-khila-3187701a1)  
🐙 [GitHub](https://github.com/alikhila1)

---

## 🪪 Licence

Projet distribué sous licence **MIT** — libre d’utilisation et de modification.

---

## 💡 Astuce Git

```gitignore
# Node.js
backend/node_modules/
backend/.env
npm-debug.log

# IDE
.vscode/
.idea/
.DS_Store
```

---

✨ *Une plateforme e-learning moderne, ergonomique et accessible, conçue selon les bonnes pratiques d’IHM.*
