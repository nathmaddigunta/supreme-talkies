import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Layout from '../../components/Layout';
import StatusBadge from '../../components/StatusBadge';
import Modal from '../../components/Modal';
import Toast from '../../components/Toast';
import useProtected from '../../hooks/useProtected';
import { getFilm, deleteFilm } from '../../lib/api';
import Link from 'next/link';

export default function FilmDetail() {
  useProtected();
  const router = useRouter();
  const { id } = router.query;
  const [film, setFilm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [toast, setToast] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!id) return;
    getFilm(id).then(data => { setFilm(data); setLoading(false); });
  }, [id]);

  const handleDelete = async () => {
    setDeleting(true);
    await deleteFilm(id);
    setToast({ message: 'Film deleted', type: 'success' });
    setTimeout(() => router.push('/films'), 1000);
  };

  const ytEmbed = (url) => {
    if (!url) return null;
    const match = url.match(/(?:v=|youtu\.be\/)([^&?]+)/);
    return match ? `https://www.youtube.com/embed/${match[1]}` : null;
  };

  if (loading) return <Layout><div className="h-64 flex items-center justify-center text-gray-500">Loading...</div></Layout>;
  if (!film || film.message) return <Layout><p className="text-gray-500">Film not found.</p></Layout>;

  const embedUrl = ytEmbed(film.trailerUrl);

  return (
    <Layout>
      {/* Banner */}
      {film.bannerUrl && (
        <div className="relative h-48 rounded-xl overflow-hidden mb-6">
          <img src={film.bannerUrl} className="w-full h-full object-cover opacity-60" alt="banner" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111] to-transparent" />
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-6">
        {/* Poster */}
        <div className="shrink-0">
          {film.posterUrl
            ? <img src={film.posterUrl} className="w-40 h-56 object-cover rounded-xl" alt="poster" />
            : <div className="w-40 h-56 bg-[#1A1A1A] rounded-xl flex items-center justify-center text-5xl">🎬</div>
          }
        </div>

        {/* Info */}
        <div className="flex-1">
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <div>
              <h1 className="text-2xl font-bold">{film.title}</h1>
              <p className="text-orange-400 text-sm mt-1">{film.genre}</p>
            </div>
            <StatusBadge status={film.status} />
          </div>

          <div className="grid grid-cols-2 gap-2 mt-4 text-sm text-gray-400">
            {film.tentativeReleaseDate && <div><span className="text-gray-600 block text-xs">Tentative</span>{new Date(film.tentativeReleaseDate).toLocaleDateString()}</div>}
            {film.fixedReleaseDate && <div><span className="text-gray-600 block text-xs">Fixed Release</span><span className="text-orange-400">{new Date(film.fixedReleaseDate).toLocaleDateString()}</span></div>}
          </div>

          {film.synopsis && (
            <p className="mt-4 text-gray-400 text-sm leading-relaxed">{film.synopsis}</p>
          )}
        </div>
      </div>

      {/* Cast */}
      {film.cast?.length > 0 && (
        <section className="mt-8">
          <h3 className="text-orange-500 text-xs font-semibold uppercase tracking-widest mb-3">Cast</h3>
          <div className="flex flex-wrap gap-2">
            {film.cast.map((c, i) => (
              <span key={i} className="bg-[#1A1A1A] border border-[#2A2A2A] px-3 py-1 rounded-full text-sm">
                {c.name}{c.role ? <span className="text-gray-500"> · {c.role}</span> : ''}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Crew */}
      {film.crew && Object.values(film.crew).some(Boolean) && (
        <section className="mt-8">
          <h3 className="text-orange-500 text-xs font-semibold uppercase tracking-widest mb-3">Crew</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {[['Director', film.crew.director], ['Writer', film.crew.writer], ['DOP', film.crew.dop],
              ['Editor', film.crew.editor], ['Music Director', film.crew.musicDirector]].map(([label, val]) =>
              val ? (
                <div key={label} className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg px-3 py-2">
                  <p className="text-xs text-gray-600 uppercase tracking-wide">{label}</p>
                  <p className="text-sm mt-0.5">{val}</p>
                </div>
              ) : null
            )}
          </div>
        </section>
      )}

      {/* Trailer */}
      {embedUrl && (
        <section className="mt-8">
          <h3 className="text-orange-500 text-xs font-semibold uppercase tracking-widest mb-3">Trailer</h3>
          <div className="aspect-video max-w-2xl rounded-xl overflow-hidden">
            <iframe src={embedUrl} className="w-full h-full" allowFullScreen title="Trailer" />
          </div>
        </section>
      )}

      {/* Actions */}
      <div className="flex gap-3 mt-10 pt-6 border-t border-[#2A2A2A]">
        <Link href={`/films/${id}/edit`}>
          <button className="bg-orange-500 hover:bg-orange-600 text-black font-bold px-5 py-2 rounded transition-colors text-sm">
            Update Details
          </button>
        </Link>
        <button
          onClick={() => setModal(true)}
          disabled={deleting}
          className="border border-red-800 hover:bg-red-900/30 text-red-400 px-5 py-2 rounded transition-colors text-sm disabled:opacity-50"
        >
          Delete Film
        </button>
      </div>

      {modal && (
        <Modal
          title="Delete Film"
          message={`Are you sure you want to delete "${film.title}"? This action cannot be undone.`}
          onConfirm={handleDelete}
          onCancel={() => setModal(false)}
        />
      )}
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}
    </Layout>
  );
}
