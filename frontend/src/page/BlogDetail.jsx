import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api';

const BlogDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    api.getBlogs()
      .then((data) => {
        if (!mounted) return;
        const found = data.find((b) => String(b.id) === String(id));
        if (!found) return setError('Not found');
        setPost(found);
      })
      .catch((err) => setError(err.message || 'Failed to load'))
      .finally(() => mounted && setLoading(false));
    return () => { mounted = false; };
  }, [id]);

  if (loading) return <div className="p-8 text-center">Loading post...</div>;
  if (error) return <div className="p-8 text-center text-red-600">{error}</div>;
  if (!post) return null;

  return (
    <div className="max-w-3xl mx-auto my-12 bg-white p-6 rounded shadow">
      <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
      <p className="text-sm text-gray-500 mb-6">{new Date(post.createdAt).toLocaleString()}</p>
      {post.image && <img src={post.image} alt={post.title} className="w-full mb-6 object-cover" />}
      <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: post.content }} />
    </div>
  );
};

export default BlogDetail;
