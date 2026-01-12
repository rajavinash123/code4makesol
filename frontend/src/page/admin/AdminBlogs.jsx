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

  const deleteBlog = async (id) => {
    if (!window.confirm('Delete this blog?')) return;
    try {
      const res = await fetch(`/api/blogs/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
      if (!res.ok) throw await res.json();
      await fetchBlogs();
    } catch (e) { console.error(e); }
  };

  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({ title: '', content: '' });

  const startEdit = (b) => { setEditId(b.id); setEditForm({ title: b.title||'', content: b.content||'' }); };
  const cancelEdit = () => { setEditId(null); setEditForm({ title:'', content:'' }); };
  const saveEdit = async (id) => {
    try {
      const res = await fetch(`/api/blogs/${id}`, { method: 'PUT', headers: { 'Content-Type':'application/json', Authorization: `Bearer ${localStorage.getItem('token')}` }, body: JSON.stringify(editForm) });
      if (!res.ok) throw await res.json();
      setEditId(null); setEditForm({ title:'', content:'' });
      await fetchBlogs();
    } catch (e) { console.error(e); }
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
          <thead><tr><th>Title</th><th>Author</th><th>Created</th><th>Actions</th></tr></thead>
          <tbody>
            {blogs.map(b=> (
              <tr key={b.id} className="border-t">
                <td className="py-2">{editId===b.id ? <input value={editForm.title} onChange={e=>setEditForm({...editForm,title:e.target.value})} className="p-1 border rounded w-full"/> : b.title}</td>
                <td>{b.author}</td>
                <td>{new Date(b.createdAt).toLocaleString()}</td>
                <td>
                  {editId===b.id ? (
                    <>
                      <button onClick={()=>saveEdit(b.id)} className="bg-green-600 text-white px-2 py-1 rounded mr-2">Save</button>
                      <button onClick={cancelEdit} className="bg-gray-300 px-2 py-1 rounded">Cancel</button>
                    </>
                  ) : (
                    <>
                      <button onClick={()=>startEdit(b)} className="bg-blue-600 text-white px-2 py-1 rounded mr-2">Edit</button>
                      <button onClick={()=>deleteBlog(b.id)} className="bg-red-600 text-white px-2 py-1 rounded">Delete</button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminBlogs;
