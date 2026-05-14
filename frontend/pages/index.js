import { useEffect } from 'react';
import { useRouter } from 'next/router';

export default function Home() {
  const router = useRouter();
  useEffect(() => {
    const token = localStorage.getItem('st_token');
    router.replace(token ? '/films' : '/login');
  }, []);
  return null;
}
