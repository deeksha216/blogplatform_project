// Simple JSON-file based data store — no external database server required.
// Swap this out for MongoDB/PostgreSQL/MySQL later; the interface below
// (getX/saveX) is intentionally small so that's an easy seam to replace.

const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const DATA_DIR = path.join(__dirname, '..', 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const POSTS_FILE = path.join(DATA_DIR, 'posts.json');
const COMMENTS_FILE = path.join(DATA_DIR, 'comments.json');

function ensureFile(filePath, defaultData) {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify(defaultData, null, 2));
  }
}

// Seed one demo author + a couple of sample posts so the blog isn't empty
// on first run.
let seedAuthorId = 'u_demo_author';
const SEED_USERS = [
  {
    id: seedAuthorId,
    name: 'Alex Rivera',
    email: 'author@example.com',
    password: bcrypt.hashSync('author123', 10),
    createdAt: new Date().toISOString(),
  },
];

const SEED_POSTS = [
  {
    id: 'post_1',
    authorId: seedAuthorId,
    authorName: 'Alex Rivera',
    title: 'Welcome to the Blog Platform',
    content:
      'This is a sample post to show how the blog works. You can create your own posts, edit them, delete them, and leave comments on any post. Try logging in with the demo account (author@example.com / author123) or create your own account to start writing.',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'post_2',
    authorId: seedAuthorId,
    authorName: 'Alex Rivera',
    title: 'Tips for Writing Your First Post',
    content:
      'Keep it simple, be genuine, and don\'t worry about making it perfect. The best blog posts often start as a single idea you want to share. Once you publish, feel free to come back and edit it any time — only you (the author) can edit or delete your own posts.',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

ensureFile(USERS_FILE, SEED_USERS);
ensureFile(POSTS_FILE, SEED_POSTS);
ensureFile(COMMENTS_FILE, []);

function readJSON(filePath) {
  const raw = fs.readFileSync(filePath, 'utf-8');
  return raw ? JSON.parse(raw) : [];
}

function writeJSON(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

module.exports = {
  getUsers: () => readJSON(USERS_FILE),
  saveUsers: (data) => writeJSON(USERS_FILE, data),
  getPosts: () => readJSON(POSTS_FILE),
  savePosts: (data) => writeJSON(POSTS_FILE, data),
  getComments: () => readJSON(COMMENTS_FILE),
  saveComments: (data) => writeJSON(COMMENTS_FILE, data),
};
