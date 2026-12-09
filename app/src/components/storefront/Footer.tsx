import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { Crown } from 'lucide-react';

function Clock({ city, tz }: { city: string; tz: string }) {
  const [time, setTime] = useState('');
  useEffect(() => {
    const tick = () =>
      setTime(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: tz }).format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [tz]);
  return (
    <div className="text-left">
      <p className="text-[10px] tracking-label uppercase text-white/45">{city}</p>
      <p className="mt-1 font-display text-xl text-cream tabular-nums">{time}</p>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-line bg-[var(--navy)]">
      <div className="mx-auto grid max-w-[1500px] gap-10 px-5 py-14 md:grid-cols-4 md:px-10">
        <div>
          <div className="flex items-center gap-3">
            <Crown className="h-5 w-5 text-gold" strokeWidth={1.5} />
            <span className="font-display text-lg tracking-[0.22em] uppercase">Atelier Estates</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">
            Private brokerage for the world’s most distinguished residences. Twelve markets. One standard.
          </p>
        </div>
        <div>
          <p className="text-[10px] tracking-label uppercase text-gold">Collection</p>
          <ul className="mt-4 space-y-2.5 text-sm text-white/65">
            <li><Link className="hover:text-gold-bright" to="/listings?type=villa">Villas</Link></li>
            <li><Link className="hover:text-gold-bright" to="/listings?type=penthouse">Penthouses</Link></li>
            <li><Link className="hover:text-gold-bright" to="/listings?type=estate">Estates</Link></li>
            <li><Link className="hover:text-gold-bright" to="/listings?type=chateau">Châteaux</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-[10px] tracking-label uppercase text-gold">House</p>
          <ul className="mt-4 space-y-2.5 text-sm text-white/65">
            <li><Link className="hover:text-gold-bright" to="/advisors">Advisors</Link></li>
            <li><Link className="hover:text-gold-bright" to="/admin">Admin Suite</Link></li>
            <li><a className="hover:text-gold-bright" href="mailto:private@atelier-estates.com">private@atelier-estates.com</a></li>
            <li><a className="hover:text-gold-bright" href="tel:+41445550132">+41 44 555 0132</a></li>
          </ul>
        </div>
        <div className="grid grid-cols-3 gap-4 md:grid-cols-1">
          <Clock city="Geneva" tz="Europe/Zurich" />
          <Clock city="Dubai" tz="Asia/Dubai" />
          <Clock city="New York" tz="America/New_York" />
        </div>
      </div>
      <div className="border-t border-line py-5 text-center text-[11px] tracking-label uppercase text-white/35">
        © 2026 Atelier Estates · Private Brokerage · Discretion Assured
      </div>
    </footer>
  );
}
