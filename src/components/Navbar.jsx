import { useState } from 'react';
import { profile } from '../data/profile';

const links = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-[#0b101b]/95 backdrop-blur-md">
      <div className="page-width flex min-h-18 items-center justify-between gap-6">
        <a href="#home" className="font-semibold tracking-tight text-white" onClick={() => setIsOpen(false)}>
          <span className="mr-2 font-mono text-violet-400">&lt;/&gt;</span>
          {profile.name}
        </a>
        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-slate-300 transition-colors hover:text-white">
              {link.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="rounded-lg border border-white/15 px-3 py-2 text-sm text-white md:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? 'Close' : 'Menu'}
        </button>
      </div>
      {isOpen && (
        <nav id="mobile-nav" aria-label="Mobile navigation" className="page-width flex flex-col gap-4 border-t border-white/10 py-5 md:hidden">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setIsOpen(false)} className="text-slate-200">
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
