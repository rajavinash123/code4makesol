import React, { useEffect, useState } from 'react';
import api from '../../api';

const AdminBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [form, setForm] = useState({ title: '', content: '' });

  useEffect(()=>{ fetchBlogs(); }, []);
  const fetchBlogs = async ()=>{ try{ const res = await api.getBlogs(); setBlogs(res||[]); }catch(e){console.error(e);} };

  const submit = async (e) => {
    e.preventDefault();
    try{
      const res = await fetch('/api/blogs', { method:'POST', headers: { 'Content-Type':'application/json', Authorization: `Bearer ${localStorage.getItem('token')}` }, body: JSON.stringify(form) });
      if(!res.ok) throw await res.json();
      setForm({ title:'', content:'' }); fetchBlogs();
    }catch(err){ console.error(err); }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Blogs</h1>
      <div className="bg-white p-4 rounded shadow mb-6">
        <form onSubmit={submit} className="grid grid-cols-1 gap-3">
          <input value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="Title" className="p-2 border rounded" required />
          <textarea value={form.content} onChange={e=>setForm({...form,content:e.target.value})} placeholder="Content" className="p-2 border rounded" required />
          <div>
            <button className="bg-black text-white px-4 py-2 rounded">Add Blog</button>
          </div>
        </form>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <table className="w-full text-left">
          <thead><tr><th>Title</th><th>Author</th><th>Created</th></tr></thead>
          <tbody>
            {blogs.map(b=> (
              <tr key={b.id} className="border-t"><td className="py-2">{b.title}</td><td>{b.author}</td><td>{new Date(b.createdAt).toLocaleString()}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminBlogs;
