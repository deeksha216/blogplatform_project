const express = require('express');
const db = require('../utils/db');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

function uuidv4() {
  return 'c_' + Date.now() + '_' + Math.random().toString(36).slice(2, 9);
}

// GET /api/posts/:postId/comments - public list of comments on a post
router.get('/:postId/comments', (req, res) => {
  const comments = db
    .getComments()
    .filter((c) => c.postId === req.params.postId)
    .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  res.json(comments);
});

// POST /api/posts/:postId/comments - add a comment (must be logged in)
router.post('/:postId/comments', authMiddleware, (req, res) => {
  const { content } = req.body;
  if (!content || !content.trim()) {
    return res.status(400).json({ message: 'Comment content is required.' });
  }

  const post = db.getPosts().find((p) => p.id === req.params.postId);
  if (!post) return res.status(404).json({ message: 'Post not found.' });

  const comments = db.getComments();
  const newComment = {
    id: uuidv4(),
    postId: req.params.postId,
    authorId: req.user.id,
    authorName: req.user.name,
    content: content.trim(),
    createdAt: new Date().toISOString(),
  };

  comments.push(newComment);
  db.saveComments(comments);
  res.status(201).json(newComment);
});

// DELETE /api/posts/:postId/comments/:commentId - remove a comment (author only)
router.delete('/:postId/comments/:commentId', authMiddleware, (req, res) => {
  const comments = db.getComments();
  const index = comments.findIndex((c) => c.id === req.params.commentId && c.postId === req.params.postId);
  if (index === -1) return res.status(404).json({ message: 'Comment not found.' });

  if (comments[index].authorId !== req.user.id) {
    return res.status(403).json({ message: 'You can only delete your own comments.' });
  }

  const [removed] = comments.splice(index, 1);
  db.saveComments(comments);
  res.json({ message: 'Comment deleted.', id: removed.id });
});

module.exports = router;
