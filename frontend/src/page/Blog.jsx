import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from '../api';
import { items } from "../component/Data";

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    api.getBlogs()
      .then((data) => { if (mounted) setBlogs(data); })
      .catch((err) => { if (mounted) setError(err.message || 'Failed to load'); })
      .finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, []);

  if (loading) return <div className="p-8 text-center">Loading blogs...</div>;
  if (error) return <div className="p-8 text-center text-red-600">{error}</div>;

  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-5">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900">Blog</h1>
          <p className="mt-3 text-gray-600">Latest updates from JSR Services</p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((blog) => (
            <div key={blog.id} className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden">
              {blog.image && <img src={blog.image} alt={blog.title} className="h-48 w-full object-cover" />}
              <div className="p-6">
                <p className="text-sm text-gray-500">{new Date(blog.createdAt).toLocaleDateString()}</p>
                <h2 className="mt-2 text-xl font-semibold text-gray-900">{blog.title}</h2>
                <p className="mt-3 text-gray-600 text-sm">{blog.content?.slice(0, 120)}...</p>
                <Link to={`/blog/${blog.id}`} className="inline-block mt-4 text-indigo-600 font-medium hover:underline">Read More →</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
