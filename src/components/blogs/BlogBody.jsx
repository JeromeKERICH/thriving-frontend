// src/pages/Blogs.jsx
import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function Blogs() {
  const [posts, setPosts] = useState([]);
  const [meta, setMeta] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      const res = await axios.get('/api/blogs?limit=9&page=1');
      if (!cancelled) {
        setPosts(res.data.data);
        setMeta(res.data.meta);
        setLoading(false);
      }
    }
    load();
    return () => cancelled = true;
  }, []);

  return (
    <section className="py-10 bg-gradient-to-b from-[#f8fafc] to-[#f0f4f8]">
      <div className="max-w-7xl mx-auto px-4">
        <header className="text-center mb-12">
          <h2 className="text-4xl font-serif font-bold">Thriving <span className="text-[#FFA500]">Articles</span></h2>
          <p className="text-gray-600 mt-2">Insights, stories, and advice to help you thrive.</p>
        </header>

        {loading ? <p className="text-center">Loading...</p> : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {posts.map(post => (
              <article key={post._id} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="h-48 overflow-hidden">
                  <img src={post.coverImage || '/images/placeholder.jpg'} alt={post.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-serif font-bold mb-2">
                    <Link to={`/blog/${post.slug}`} className="hover:text-[#5F9EA0]">{post.title}</Link>
                  </h3>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-500">{new Date(post.publishedAt).toLocaleDateString()}</div>
                    <Link to={`/blog/${post.slug}`} className="text-[#5F9EA0] font-medium">Read more →</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
