import { useState } from 'react';
import { useRouter } from 'next/router';
import Layout from '../../components/Layout';
import FilmForm from '../../components/FilmForm';
import Toast from '../../components/Toast';
import useProtected from '../../hooks/useProtected';
import { createFilm } from '../../lib/api';

export default function AddFilm() {
  useProtected();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const handleSubmit = async (formData) => {
    setLoading(true);
    try {
      const res = await createFilm(formData);
      if (res._id) {
        setToast({ message: 'Film added successfully!', type: 'success' });
        setTimeout(() => router.push('/films'), 1000);
      } else {
        setToast({ message: res.message || 'Failed to add film', type: 'error' });
      }
    } catch {
      setToast({ message: 'Server error', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-3xl">
        <h2 className="text-xl font-semibold mb-6">Add New Film</h2>
        <FilmForm onSubmit={handleSubmit} loading={loading} />
      </div>
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}
    </Layout>
  );
}
