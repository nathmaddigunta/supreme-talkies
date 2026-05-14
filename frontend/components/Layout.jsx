import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAuth } from '../context/AuthContext';

export default function Layout({ children }) {
  const { logout } = useAuth();
  const router = useRouter();

  const navLink = (href, label) => (
    <Link href={href}>
      <span
        className={`cursor-pointer px-3 py-2 rounded text-sm font-medium transition-colors
          ${router.pathname.startsWith(href)
            ? 'bg-orange-500 text-black'
            : 'text-gray-400 hover:text-orange-400'}`}
      >
        {label}
      </span>
    </Link>
  );

  return (
    <div className="min-h-screen bg-[#111] text-white flex flex-col">
      {/* Top Nav */}
      <header className="border-b border-[#2A2A2A] px-6 py-3 flex items-center justify-between sticky top-0 bg-[#111] z-50">
        <div className="flex items-center gap-2">
          <span className="text-orange-500 font-bold text-lg tracking-widest uppercase">
            Supreme Talkies
          </span>
          <span className="text-[#2A2A2A] text-xs ml-1">// INTERNAL</span>
        </div>
        <nav className="flex items-center gap-2">
          {navLink('/films', 'All Films')}
          {navLink('/films/add', 'Add Film')}
          <button
            onClick={logout}
            className="ml-4 text-sm text-gray-500 hover:text-red-400 transition-colors"
          >
            Logout
          </button>
        </nav>
      </header>

      {/* Content */}
      <main className="flex-1 px-6 py-6 max-w-7xl mx-auto w-full">
        {children}
      </main>
    </div>
  );
}
