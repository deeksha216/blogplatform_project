import { useState, useEffect } from 'react';
import api from '../api';
import PostCard from '../components/PostCard';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/posts')
      .then((res) => setPosts(res.data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Latest Posts</h1>
        <p className="text-sm text-gray-500 mt-1">Read what the community is writing about.</p>
      </div>

      {loading ? (
        <p className="text-sm text-gray-400 text-center py-16">Loading posts…</p>
      ) : posts.length === 0 ? (
        <p className="text-sm text-gray-400 text-center py-16">No posts yet. Be the first to write one!</p>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
