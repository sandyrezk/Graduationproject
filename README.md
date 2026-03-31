# 🚀 PREP EDGE — Task Management Web Application

A modern and responsive task management web application built with **Angular** and **Firebase** to help users efficiently organize, track, and manage their daily tasks.

---

## 📌 Overview

**PREP EDGE** is designed to provide a simple yet powerful productivity experience. It allows users to create, manage, and monitor tasks بسهولة مع واجهة استخدام سلسة وسريعة.

---

## 🛠️ Tech Stack

* **Frontend:** Angular
* **Backend & Database:** Firebase (Firestore)
* **Authentication:** Firebase Auth
* **Deployment (optional):** Firebase Hosting

---

## ✨ Features

* ✅ Clean, modern, and responsive UI
* ✅ User authentication (Register / Login)
* ✅ Create, update, and delete tasks
* ✅ Real-time database updates with Firebase
* ✅ Smooth and optimized performance
* ✅ Organized and scalable project structure

---

## 📸 Screenshots

> Add screenshots or GIFs here to showcase your UI
> (Example: Dashboard, Task Creation, Login Page)

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/your-username/prep-edge.git
cd prep-edge
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the development server

```bash
ng serve
```

Open your browser and go to:

```
http://localhost:4200
```

---

## 🔑 Firebase Configuration

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable:

   * Authentication (Email/Password)
   * Firestore Database
4. Copy your Firebase configuration
5. Add it to:

```
src/environments/environment.ts
```

Example:

```ts
export const environment = {
  production: false,
  firebaseConfig: {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "XXXXXX",
    appId: "XXXXXX"
  }
};
```

---

## 📁 Project Structure

```
src/
 ├── app/
 │   ├── components/
 │   ├── pages/
 │   ├── services/
 │   ├── models/
 │   └── app.module.ts
 ├── assets/
 └── environments/
```

---

## 🎯 Future Improvements

* ⏰ Task deadlines and reminders
* 📌 Task prioritization
* 🌙 Dark mode
* 🔔 Notifications system
* 📱 Mobile optimization enhancements

---

## 👩‍💻 Author

**Sandy Rezk**
Frontend Developer

---

## ⭐ Project Status

✔ Completed as a Graduation Project
🏆 Achieved **Excellent Grade**

---

## 💡 Final Note

This project demonstrates strong skills in **Angular**, **Firebase**, UI/UX design, and frontend architecture, along with effective teamwork and problem-solving abilities.

---

⭐ If you like this project, consider giving it a star on GitHub!

