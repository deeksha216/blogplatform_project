const express = require('express');
const db = require('../utils/db');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

function uuidv4() {
  return 'post_' + Date.now() + '_' + Math.random().toString(36).slice(2, 9);
}

// GET /api/posts - public list of all posts (most recent first)
router.get('/', (req, res) => {
  const posts = db.getPosts();
  const comments = db.getComments();

  const withCommentCounts = posts.map((p) => ({
    ...p,
    commentCount: comments.filter((c) => c.postId === p.id).length,
  }));

  withCommentCounts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  res.json(withCommentCounts);
});

// GET /api/posts/:id - single post detail
router.get('/:id', (req, res) => {
  const post = db.getPosts().find((p) => p.id === req.params.id);
  if (!post) return res.status(404).json({ message: 'Post not found.' });
  res.json(post);
});

// Everything below requires login
router.use(authMiddleware);

// POST /api/posts - create a new post
router.post('/', (req, res) => {
  const { title, content } = req.body;

  if (!title || !title.trim() || !content || !content.trim()) {
    return res.status(400).json({ message: 'Title and content are required.' });
  }

  const posts = db.getPosts();
  const newPost = {
    id: uuidv4(),
    authorId: req.user.id,
    authorName: req.user.name,
    title: title.trim(),
    content: content.trim(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  posts.push(newPost);
  db.savePosts(posts);
  res.status(201).json(newPost);
});

// PUT /api/posts/:id - update a post (author only)
router.put('/:id', (req, res) => {
  const posts = db.getPosts();
  const index = posts.findIndex((p) => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Post not found.' });

  if (posts[index].authorId !== req.user.id) {
    return res.status(403).json({ message: 'You can only edit your own posts.' });
  }

  const { title, content } = req.body;
  posts[index] = {
    ...posts[index],
    ...(title !== undefined && { title: title.trim() }),
    ...(content !== undefined && { content: content.trim() }),
    updatedAt: new Date().toISOString(),
  };

  db.savePosts(posts);
  res.json(posts[index]);
});

// DELETE /api/posts/:id - delete a post (author only)
router.delete('/:id', (req, res) => {
  const posts = db.getPosts();
  const index = posts.findIndex((p) => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Post not found.' });

  if (posts[index].authorId !== req.user.id) {
    return res.status(403).json({ message: 'You can only delete your own posts.' });
  }

  const [removed] = posts.splice(index, 1);
  db.savePosts(posts);

  // Also clean up comments belonging to the deleted post
  const comments = db.getComments().filter((c) => c.postId !== removed.id);
  db.saveComments(comments);

  res.json({ message: 'Post deleted.', id: removed.id });
});

module.exports = router;
