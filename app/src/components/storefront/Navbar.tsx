import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { Crown } from 'lucide-react';

const links = [
  { to: '/', label: 'Collection' },
  { to: '/listings', label: 'Residences' },
  { to: '/advisors', label: 'Advisors' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const solid = scrolled || location.pathname !== '/';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        solid ? 'bg-[var(--ink)]/92 backdrop-blur-md border-b border-line' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1500px] items-center justify-between px-5 md:px-10">
        <Link to="/" className="flex items-center gap-3 group">
          <Crown className="h-5 w-5 text-gold transition-transform duration-300 group-hover:rotate-12" strokeWidth={1.5} />
          <span className="font-display text-lg tracking-[0.22em] uppercase">Atelier Estates</span>
        </Link>
        <nav className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-[11px] tracking-label uppercase transition-colors duration-200 border-b pb-1 ${
                  isActive ? 'text-gold-bright border-gold' : 'text-white/65 border-transparent hover:text-white hover:border-white/40'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            to="/listings"
            className="hidden md:inline-block border border-gold/60 px-5 py-2 text-[11px] tracking-label uppercase text-gold-bright transition-colors duration-200 hover:bg-gold hover:text-[var(--ink)]"
          >
            Private Viewings
          </Link>
          <Link
            to="/admin"
            className="text-[11px] tracking-label uppercase text-white/50 transition-colors hover:text-gold-bright"
          >
            Admin
          </Link>
        </div>
      </div>
    </header>
  );
}
