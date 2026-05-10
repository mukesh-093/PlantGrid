import { type Dispatch, type SetStateAction } from 'react';
import { FiSearch, FiShoppingCart, FiUser, FiMenu, FiX } from 'react-icons/fi';

interface LinkItem {
  label: string;
  href: string;
}

interface NavbarProps {
  links: LinkItem[];
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
}

export default function Navbar({ links, open, setOpen }: NavbarProps) {
  return (
    <header className="relative z-30 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8 lg:px-16">
        <a href="#home" className="text-lg font-semibold tracking-tight text-white">
          PlantGrid
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a key={link.label} href={link.href} className="text-sm text-slate-300 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-300">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button aria-label="Search" className="rounded-full p-2 text-slate-300 transition hover:bg-white/5 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-300">
            <FiSearch size={18} />
          </button>
          <button aria-label="Cart" className="rounded-full p-2 text-slate-300 transition hover:bg-white/5 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-300">
            <FiShoppingCart size={18} />
          </button>
          <button aria-label="Account" className="rounded-full p-2 text-slate-300 transition hover:bg-white/5 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-300">
            <FiUser size={18} />
          </button>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full border border-slate-700 p-2 text-slate-300 transition hover:bg-white/5 hover:text-white md:hidden"
          aria-label="Open menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX size={20} /> : <FiMenu size={20} />}
        </button>
      </div>

      <div className={`md:hidden ${open ? 'block' : 'hidden'} border-t border-white/10 bg-slate-950/95 px-6 py-6`}> 
        <div className="space-y-4">
          {links.map((link) => (
            <a key={link.label} href={link.href} className="block rounded-2xl bg-slate-900/80 px-4 py-3 text-sm text-slate-200 transition hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-300">
              {link.label}
            </a>
          ))}
        </div>
        <div className="mt-5 flex items-center justify-between gap-3">
          <button aria-label="Search" className="rounded-2xl bg-slate-900/80 px-4 py-3 text-slate-200 transition hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-300">
            <FiSearch size={18} /> Search
          </button>
          <button aria-label="Cart" className="rounded-2xl bg-slate-900/80 px-4 py-3 text-slate-200 transition hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-300">
            <FiShoppingCart size={18} /> Cart
          </button>
        </div>
      </div>
    </header>
  );
}
