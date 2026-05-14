import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Layout from '../../../components/Layout';
import FilmForm from '../../../components/FilmForm';
import Toast from '../../../components/Toast';
import useProtected from '../../../hooks/useProtected';
import { getFilm, updateFilm } from '../../../lib/api';

export default function EditFilm() {
  useProtected();
  const router = useRouter();
  const { id } = router.query;
  const [film, setFilm] = useState(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!id) return;
    getFilm(id).then(setFilm);
  }, [id]);

  const handleSubmit = async (formData) => {
    setLoading(true);
    try {
      const res = await updateFilm(id, formData);
      if (res._id) {
        setToast({ message: 'Film updated!', type: 'success' });
        setTimeout(() => router.push(`/films/${id}`), 1000);
      } else {
        setToast({ message: res.message || 'Update failed', type: 'error' });
      }
    } catch {
      setToast({ message: 'Server error', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  if (!film) return <Layout><div className="h-64 flex items-center justify-center text-gray-500">Loading...</div></Layout>;

  return (
    <Layout>
      <div className="max-w-3xl">
        <h2 className="text-xl font-semibold mb-6">Edit: <span className="text-orange-400">{film.title}</span></h2>
        <FilmForm initial={film} onSubmit={handleSubmit} loading={loading} />
      </div>
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}
    </Layout>
  );
}
