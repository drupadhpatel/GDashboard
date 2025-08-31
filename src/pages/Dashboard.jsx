import { useEffect, useMemo, useState } from 'react';
import { getProfiles, getStats, createProfile } from '../api/client.js';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, PieChart, Pie, Cell } from 'recharts';
import { useAuth } from '../context/AuthContext.jsx';
import './dashboard.css';

function StatCard({ title, value }) {
  return (
    <div className="stat-card">
      <div className="stat-title">{title}</div>
      <div className="stat-value">{value}</div>
    </div>
  );
}

export default function Dashboard() {
  const { signOut } = useAuth();
  const [stats, setStats] = useState(null);
  const [profiles, setProfiles] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ name: '', email: '', phone: '', instagram: '', youtube: '' });

  useEffect(() => {
    (async () => {
      const s = await getStats();
      const p = await getProfiles();
      setStats(s);
      setProfiles(p);
    })();
  }, []);

  const pieData = useMemo(() => (stats?.topProducts || []).map(p => ({ name: p.name, value: p.value, color: p.color })), [stats]);

  const submitProfile = async () => {
    const created = await createProfile({
      name: form.name,
      email: form.email,
      phone: form.phone,
      socials: { instagram: form.instagram, youtube: form.youtube },
    });
    setProfiles(prev => [...prev, created]);
    setShowModal(false);
    setStep(0);
    setForm({ name: '', email: '', phone: '', instagram: '', youtube: '' });
  };

  return (
    <div className="db-root">
      <aside className="sidebar">
        <div className="logo">Board.</div>
        <nav>
          <a className="active">Dashboard</a>
          <a>Transactions</a>
          <a>Schedules</a>
          <a>Users</a>
          <a>Settings</a>
        </nav>
        <div className="help">Help<br/>Contact Us</div>
      </aside>
      <main className="content">
        <header className="topbar">
          <h2>Dashboard</h2>
          <input className="search" placeholder="Search..." />
          <div className="icons">
            🔔 
            <img alt="avatar" src="https://i.pravatar.cc/28" />
            <button onClick={signOut} className="signout-btn">Sign Out</button>
          </div>
        </header>
        <section className="stats-grid">
          <StatCard title="Total Revenues" value={`$${stats?.totalRevenue?.toLocaleString?.() || '—'}`} />
          <StatCard title="Total Transactions" value={stats?.totalTransactions || '—'} />
          <StatCard title="Total Likes" value={stats?.totalLikes || '—'} />
          <StatCard title="Total Users" value={stats?.totalUsers || '—'} />
        </section>

        <section className="cards-grid">
          <div className="card">
            <div className="card-header">Activities <span className="legend"><span className="dot user"/> User <span className="dot guest"/> Guest</span></div>
            <div style={{ height: 260 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats?.activities || []}>
                  <XAxis dataKey="week" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="user" fill="#4F46E5" radius={[4,4,0,0]} />
                  <Bar dataKey="guest" fill="#F59E0B" radius={[4,4,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card">
            <div className="card-header">Top products</div>
            <div className="pie-wrap">
              <ResponsiveContainer width="50%" height={220}>
                <PieChart>
                  <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={80}>
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <ul className="legend-list">
                {pieData.map(p => (
                  <li key={p.name}><span className="dot" style={{ background: p.color }} /> {p.name} <b>{p.value}%</b></li>
                ))}
              </ul>
            </div>
          </div>

          <button className="add-card" onClick={() => setShowModal(true)}>+ Add Profile</button>
        </section>

        {showModal && (
          <div className="modal-backdrop" onClick={() => setShowModal(false)}>
            <div className="modal" onClick={(e)=> e.stopPropagation()}>
              <div className="modal-header">Add New Profile <button className="close" onClick={()=>setShowModal(false)}>×</button></div>
              <div className="tabs">
                <button className={step===0?'active':''} onClick={()=>setStep(0)}>Basic</button>
                <button className={step===1?'active':''} onClick={()=>setStep(1)}>Social</button>
              </div>
              {step===0 && (
                <div className="form-grid">
                  <label>Enter Name*</label>
                  <input value={form.name} onChange={e=>setForm(f=>({...f, name:e.target.value}))} placeholder="Eg. ramesh" />
                  <label>Enter Email*</label>
                  <input value={form.email} onChange={e=>setForm(f=>({...f, email:e.target.value}))} placeholder="Eg. ramesh@xyz.com" />
                  <label>Enter Phone*</label>
                  <input value={form.phone} onChange={e=>setForm(f=>({...f, phone:e.target.value}))} placeholder="Eg. 9123456789" />
                  <div className="actions">
                    <button className="primary" onClick={()=>setStep(1)}>Next</button>
                  </div>
                </div>
              )}
              {step===1 && (
                <div className="form-grid">
                  <label>Instagram Link (Optional)</label>
                  <input value={form.instagram} onChange={e=>setForm(f=>({...f, instagram:e.target.value}))} placeholder="Eg. instagram.com/username" />
                  <label>Youtube Link (Optional)</label>
                  <input value={form.youtube} onChange={e=>setForm(f=>({...f, youtube:e.target.value}))} placeholder="Eg. youtube/username" />
                  <div className="actions">
                    <button onClick={()=>setStep(0)}>Back</button>
                    <button className="primary" onClick={submitProfile}>Done</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        <section className="profiles">
          <h3>Profiles</h3>
          <ul>
            {profiles.map(p => (
              <li key={p.id}><b>{p.name}</b> — {p.email}</li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}



