import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function TrendingSidebar() {
  const [list, setList] = useState([]);
  useEffect(()=>{ axios.get('/api/blogs/trending/top').then(r=>setList(r.data)).catch(()=>{}); }, []);
  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <h4 className="font-semibold mb-3">Trending</h4>
      <ul className="space-y-3">
        {list.map(item => (
          <li key={item._id} className="flex items-center space-x-3">
            <img src={item.coverImage || '/images/placeholder.jpg'} className="w-12 h-12 rounded object-cover"/>
            <div>
              <Link to={`/blog/${item.slug}`} className="font-medium hover:text-[#5F9EA0]">{item.title}</Link>
              <div className="text-xs text-gray-500">{item.readTime}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
