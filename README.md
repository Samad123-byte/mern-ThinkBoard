# 🧠 ThinkBoard – MERN Note Taking App

A simple and modern **note-taking application** built using the **MERN stack**.

---

## 🚀 Tech Stack

### Frontend

* React
* Tailwind CSS
* DaisyUI
* Axios

### Backend

* Node.js
* Express.js
* MongoDB

### Security

* Upstash Redis Rate Limiter

---

## ✨ Features

* Create notes
* View notes
* Edit notes
* Delete notes
* Fast MERN stack application
* Clean UI with Tailwind CSS and DaisyUI
* API rate limiting using Upstash Redis
* Prevents API abuse or excessive requests

---

## 📂 Project Structure

```
mern-thinkboard/
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── server.js
│
├── frontend/
│   ├── src/
│   ├── components/
│   └── pages/
│
└── .gitignore
```

---

## ⚙️ Installation

### Clone the repository

```bash
git clone https://github.com/your-username/mern-ThinkBoard.git
```

### Install dependencies

Backend

```bash
cd backend
npm install
```

Frontend

```bash
cd frontend
npm install
```

---

## 🔑 Environment Variables

Create a `.env` file inside the **backend** folder.

Example:

```
MONGO_URI=your_mongodb_connection
UPSTASH_REDIS_REST_URL=your_upstash_url
UPSTASH_REDIS_REST_TOKEN=your_upstash_token
```

---

## ▶️ Run the Project

Backend

```bash
npm run dev
```

Frontend

```bash
npm run dev
```

---

## 🛡 API Protection

The backend uses **Upstash Redis Rate Limiter** to prevent:

* API spam
* Too many requests from a single user
* Misuse of the API
