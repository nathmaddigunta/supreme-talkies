import { useEffect } from 'react';

export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, []);

  const color = type === 'success' ? 'border-orange-500 bg-[#1A1A1A]' : 'border-red-500 bg-[#1A1A1A]';
  return (
    <div className={`fixed bottom-6 right-6 z-[100] border-l-4 px-5 py-3 rounded shadow-xl text-sm ${color}`}>
      {message}
    </div>
  );
}
