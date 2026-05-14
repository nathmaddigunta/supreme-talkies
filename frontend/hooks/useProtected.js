import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '../context/AuthContext';

export default function useProtected() {
  const { isAuth } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (!isAuth && typeof window !== 'undefined') {
      const stored = localStorage.getItem('st_token');
      if (!stored) router.replace('/login');
    }
  }, [isAuth]);
}
