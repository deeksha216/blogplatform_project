import { Link } from 'react-router-dom';

export default function PostCard({ post }) {
  const preview = post.content.length > 180 ? post.content.slice(0, 180) + '…' : post.content;

  return (
    <Link
      to={`/posts/${post.id}`}
      className="block bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition"
    >
      <h2 className="text-lg font-bold text-gray-900">{post.title}</h2>
      <p className="text-sm text-gray-500 mt-1">
        by {post.authorName} · {new Date(post.createdAt).toLocaleDateString()}
      </p>
      <p className="text-sm text-gray-600 mt-3">{preview}</p>
      <p className="text-xs text-brand-600 font-medium mt-3">
        {post.commentCount} {post.commentCount === 1 ? 'comment' : 'comments'}
      </p>
    </Link>
  );
}
