import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../context/AuthContext';

export default function PostDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState('');
  const [posting, setPosting] = useState(false);
  const [error, setError] = useState('');

  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');

  const fetchAll = async () => {
    const [postRes, commentsRes] = await Promise.all([
      api.get(`/posts/${id}`),
      api.get(`/posts/${id}/comments`),
    ]);
    setPost(postRes.data);
    setEditTitle(postRes.data.title);
    setEditContent(postRes.data.content);
    setComments(commentsRes.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const isAuthor = user && post && user.id === post.authorId;

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setPosting(true);
    try {
      const res = await api.post(`/posts/${id}/comments`, { content: commentText });
      setComments([...comments, res.data]);
      setCommentText('');
    } finally {
      setPosting(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    await api.delete(`/posts/${id}/comments/${commentId}`);
    setComments(comments.filter((c) => c.id !== commentId));
  };

  const handleSaveEdit = async () => {
    setError('');
    try {
      const res = await api.put(`/posts/${id}`, { title: editTitle, content: editContent });
      setPost(res.data);
      setEditing(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save changes.');
    }
  };

  const handleDeletePost = async () => {
    if (!window.confirm('Delete this post? This cannot be undone.')) return;
    await api.delete(`/posts/${id}`);
    navigate('/');
  };

  if (loading) return <p className="text-sm text-gray-400 text-center py-16">Loading post…</p>;
  if (!post) return <p className="text-sm text-gray-400 text-center py-16">Post not found.</p>;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <Link to="/" className="text-sm text-brand-600 hover:underline">
        ← Back to all posts
      </Link>

      <article className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mt-4">
        {error && (
          <div className="mb-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
            {error}
          </div>
        )}

        {editing ? (
          <div className="space-y-3">
            <input
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
            <textarea
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              rows={8}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none"
            />
            <div className="flex gap-2">
              <button
                onClick={handleSaveEdit}
                className="bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium rounded-lg px-4 py-2"
              >
                Save changes
              </button>
              <button
                onClick={() => setEditing(false)}
                className="border border-gray-300 text-gray-600 text-sm rounded-lg px-4 py-2 hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <>
            <h1 className="text-2xl font-bold text-gray-900">{post.title}</h1>
            <p className="text-sm text-gray-500 mt-1">
              by {post.authorName} · {new Date(post.createdAt).toLocaleDateString()}
              {post.updatedAt !== post.createdAt && ' (edited)'}
            </p>
            <p className="text-gray-700 mt-4 whitespace-pre-wrap leading-relaxed">{post.content}</p>

            {isAuthor && (
              <div className="flex gap-2 mt-5 pt-4 border-t border-gray-100">
                <button
                  onClick={() => setEditing(true)}
                  className="text-sm text-gray-500 hover:text-brand-600"
                >
                  Edit
                </button>
                <button
                  onClick={handleDeletePost}
                  className="text-sm text-gray-500 hover:text-red-600"
                >
                  Delete
                </button>
              </div>
            )}
          </>
        )}
      </article>

      <div className="mt-8">
        <h2 className="font-semibold text-gray-900 mb-3">
          {comments.length} {comments.length === 1 ? 'Comment' : 'Comments'}
        </h2>

        {user ? (
          <form onSubmit={handleAddComment} className="flex gap-2 mb-5">
            <input
              type="text"
              placeholder="Add a comment…"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
            <button
              type="submit"
              disabled={posting}
              className="bg-brand-600 hover:bg-brand-700 disabled:opacity-60 text-white text-sm font-medium rounded-lg px-4 py-2"
            >
              Post
            </button>
          </form>
        ) : (
          <p className="text-sm text-gray-400 mb-5">
            <Link to="/login" className="text-brand-600 hover:underline">
              Log in
            </Link>{' '}
            to leave a comment.
          </p>
        )}

        <div className="space-y-3">
          {comments.map((c) => (
            <div key={c.id} className="bg-white rounded-lg border border-gray-200 p-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-800">{c.authorName}</p>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400">{new Date(c.createdAt).toLocaleDateString()}</span>
                  {user && user.id === c.authorId && (
                    <button
                      onClick={() => handleDeleteComment(c.id)}
                      className="text-xs text-gray-400 hover:text-red-600"
                    >
                      Delete
                    </button>
                  )}
                </div>
              </div>
              <p className="text-sm text-gray-600 mt-1">{c.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
