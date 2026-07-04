# Blog Platform with Comments

A full-stack blogging platform where users can register, write posts, edit
or delete their own posts, and comment on any post.

**This zip comes pre-installed** — `node_modules` and `.env` files are
already set up in both `backend/` and `frontend/`. You do NOT need to run
`npm install`. You only need **Node.js** installed on your computer (see
"Prerequisites" below).

**Stack**
- **Frontend:** React (Vite) + Tailwind CSS + React Router
- **Backend:** Node.js + Express + JWT auth + bcrypt
- **Database:** JSON file storage (`backend/data/`) — zero setup required.
  Swap for MySQL/PostgreSQL/MongoDB later once comfortable.

**Features**
- ✅ User registration, login, and authentication (JWT-based)
- ✅ Create, edit, and delete your own blog posts
- ✅ Comment on any post (must be logged in)
- ✅ Delete your own comments
- ✅ Only the original author can edit/delete their post or comment
- ✅ RESTful backend API with a JSON "database"
- ✅ Responsive design (mobile + desktop)

---

## Prerequisites

You need **Node.js** installed on your computer (this can't be bundled in
a zip — it's a system program, not a project file).
1. Go to **nodejs.org**
2. Download the **LTS** version for your OS ("Prebuilt Installer", not Docker)
3. Run the installer with default options
4. Restart VS Code (or your terminal) afterward
5. Verify with `node -v` and `npm -v` in a terminal

---

## How to Run This in VS Code

### 1. Open the project
Unzip the file, then in VS Code: **File → Open Folder…** and select the
`blogplatform` folder (the one containing `backend/` and `frontend/`
directly inside it).

### 2. Start the backend
Open a terminal (`` Ctrl+` ``):
```bash
cd backend
npm start
```
You should see:
```
Server running on http://localhost:5003
```
(Uses `npm start` instead of `npm run dev`/nodemon, since nodemon's shortcut
files can behave inconsistently across operating systems when pre-installed.
`npm start` runs the same server directly with plain Node — just without
auto-restart on file changes.)

### 3. Start the frontend
Open a **second terminal** (split terminal icon, or `` Ctrl+Shift+` ``):
```bash
cd frontend
npm run dev
```
You should see a local URL, typically:
```
Local:   http://localhost:5175/
```

### 4. Use the app
Open `http://localhost:5175` in your browser.

**Log in as the pre-seeded demo author:**
- Email: `author@example.com`
- Password: `author123`

Or click **Sign up** to create your own account, then click **Write a
post** to publish your first entry. Anyone logged in can comment on any
post; only the original author can edit/delete their own post or comment.

---

## Project Structure

```
blogplatform/
├── backend/
│   ├── data/               # JSON "database" files (users, posts, comments)
│   ├── middleware/auth.js  # verifies JWT
│   ├── routes/
│   │   ├── auth.js         # register/login
│   │   ├── posts.js        # public list + author-only CRUD
│   │   └── comments.js     # nested under /api/posts/:postId/comments
│   ├── utils/db.js         # JSON file read/write + seed data
│   └── server.js
└── frontend/
    └── src/
        ├── pages/           # Home, PostDetail, NewPost, Login, Register
        ├── components/      # Navbar, PostCard
        ├── context/         # AuthContext
        └── App.jsx
```

---

## How It Works (for learning)

- **Auth:** JWT issued on register/login, stored in `localStorage`, and
  attached to every request via an axios interceptor
  (`frontend/src/api.js`).
- **Ownership checks:** Every post and comment stores an `authorId`. The
  backend compares this against the logged-in user's id (from the verified
  JWT) before allowing an edit or delete — see `backend/routes/posts.js`
  and `backend/routes/comments.js`.
- **Comments are nested resources:** routes like
  `GET /api/posts/:postId/comments` model the real-world relationship
  between a post and its comments, a common REST API pattern.
- **Post deletion cascades:** deleting a post also removes all of its
  comments, so the data stays consistent.

---

## Ports Used
- Backend: `http://localhost:5003`
- Frontend: `http://localhost:5175`

(Different from other example projects so you can run several side-by-side
without port conflicts.)

---

## Next Steps / Extending This Project
- Swap the JSON file storage for **MongoDB** (via Mongoose) or
  **PostgreSQL/MySQL** (via Prisma or Sequelize).
- Add rich text formatting or Markdown support for post content.
- Add tags/categories and a search bar.
- Add likes/reactions on posts or comments.
- Deploy: frontend to Vercel/Netlify, backend to Render/Railway.
