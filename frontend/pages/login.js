import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { loginAdmin } from '../lib/api';

export default function Login() {
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const res = await loginAdmin(form.email, form.password);
      if (res.token) login(res.token);
      else setError(res.message || 'Login failed');
    } catch { setError('Server error'); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-[#111] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <h1 className="text-orange-500 text-2xl font-bold tracking-widest uppercase">Supreme Talkies</h1>
          <p className="text-gray-500 text-xs mt-1 tracking-wider">INTERNAL PRODUCTION TRACKER</p>
        </div>
        <form onSubmit={submit} className="space-y-4 bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-6">
          <div>
            <label>Email</label>
            <input type="email" required value={form.email} onChange={e => setForm(f=>({...f,email:e.target.value}))} />
          </div>
          <div>
            <label>Password</label>
            <input type="password" required value={form.password} onChange={e => setForm(f=>({...f,password:e.target.value}))} />
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button
            type="submit" disabled={loading}
            className="w-full bg-orange-500 hover:bg-orange-600 text-black font-bold py-3 rounded transition-colors disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}
