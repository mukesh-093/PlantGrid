import { FiInstagram, FiFacebook, FiTwitter } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 px-6 py-12 sm:px-8 lg:px-16">
      <div className="mx-auto grid max-w-7xl gap-10 xl:grid-cols-[1.2fr_0.9fr_0.9fr]">
        <div className="space-y-4">
          <p className="text-lg font-semibold text-white">Plantly</p>
          <p className="max-w-sm text-sm leading-7 text-slate-400">
            Small-batch plants and curated care for every room. Fast shipping, thoughtful design, and happy homes.
          </p>
          <div className="flex items-center gap-3 text-slate-300">
            <a href="#" className="rounded-full bg-white/5 p-3 transition hover:bg-brand-500/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-300">
              <FiInstagram size={18} />
            </a>
            <a href="#" className="rounded-full bg-white/5 p-3 transition hover:bg-brand-500/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-300">
              <FiFacebook size={18} />
            </a>
            <a href="#" className="rounded-full bg-white/5 p-3 transition hover:bg-brand-500/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-300">
              <FiTwitter size={18} />
            </a>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">Quick links</p>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><a href="#home" className="transition hover:text-white">Home</a></li>
              <li><a href="#trending" className="transition hover:text-white">Trending</a></li>
              <li><a href="#top-selling" className="transition hover:text-white">Top Selling</a></li>
              <li><a href="#reviews" className="transition hover:text-white">Reviews</a></li>
            </ul>
          </div>
          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">Stay in touch</p>
            <form className="flex flex-col gap-3">
              <label className="sr-only" htmlFor="newsletter-email">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-2xl border border-white/10 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
              />
              <button type="submit" className="inline-flex items-center justify-center rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-brand-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-300">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
      <p className="mt-10 text-center text-xs text-slate-500">© 2026 Plantly. Crafted for modern indoor plant lovers.</p>
    </footer>
  );
}
