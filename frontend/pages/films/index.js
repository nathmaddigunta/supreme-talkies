import { useEffect, useState } from 'react';
import Link from 'next/link';
import Layout from '../../components/Layout';
import StatusBadge from '../../components/StatusBadge';
import useProtected from '../../hooks/useProtected';
import { getFilms } from '../../lib/api';

const STATUSES = ['', 'Pre Production', 'Shooting', 'Post Production', 'Ready To Release', 'Released'];

export default function FilmsPage() {
  useProtected();
  const [films, setFilms] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchFilms = async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (status) params.set('status', status);
    const data = await getFilms(params.toString());
    setFilms(Array.isArray(data) ? data : []);
    setLoading(false);
  };

  useEffect(() => { fetchFilms(); }, [search, status]);

  return (
    <Layout>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h2 className="text-xl font-semibold">All Films <span className="text-orange-500">({films.length})</span></h2>
        <Link href="/films/add">
          <button className="bg-orange-500 hover:bg-orange-600 text-black font-bold px-4 py-2 rounded text-sm transition-colors">
            + Add Film
          </button>
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          placeholder="Search by title..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="max-w-xs"
        />
        <select value={status} onChange={e => setStatus(e.target.value)} className="max-w-xs">
          {STATUSES.map(s => <option key={s} value={s}>{s || 'All Statuses'}</option>)}
        </select>
      </div>

      {/* Film List */}
      {loading ? (
        <div className="flex items-center justify-center h-48 text-gray-500">Loading...</div>
      ) : films.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-48 text-gray-500">
          <p className="text-4xl mb-2">🎬</p>
          <p>No films found.</p>
          <Link href="/films/add"><span className="text-orange-400 text-sm mt-1 cursor-pointer hover:underline">Add your first film</span></Link>
        </div>
      ) : (
        <div className="space-y-3">
          {films.map(film => (
            <Link key={film._id} href={`/films/${film._id}`}>
              <div className="bg-[#1A1A1A] border border-[#2A2A2A] hover:border-orange-500/40 rounded-xl p-4 flex items-center gap-4 cursor-pointer transition-colors group">
                {film.posterUrl ? (
                  <img src={film.posterUrl} alt={film.title} className="w-12 h-16 object-cover rounded" />
                ) : (
                  <div className="w-12 h-16 bg-[#2A2A2A] rounded flex items-center justify-center text-2xl">🎬</div>
                )}
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-white group-hover:text-orange-400 transition-colors truncate">{film.title}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">{film.genre}</p>
                  <div className="flex gap-4 mt-1 text-xs text-gray-600">
                    {film.tentativeReleaseDate && <span>Tentative: {new Date(film.tentativeReleaseDate).toLocaleDateString()}</span>}
                    {film.fixedReleaseDate && <span className="text-orange-400">Release: {new Date(film.fixedReleaseDate).toLocaleDateString()}</span>}
                  </div>
                </div>
                <StatusBadge status={film.status} />
              </div>
            </Link>
          ))}
        </div>
      )}
    </Layout>
  );
}
