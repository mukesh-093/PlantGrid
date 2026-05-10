import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import SectionTitle from './components/SectionTitle';
import PlantCard from './components/PlantCard';
import TestimonialCard from './components/TestimonialCard';
import Footer from './components/Footer';
import { navLinks, trendingPlants, topSellingPlants, testimonials } from './data';

function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar links={navLinks} open={drawerOpen} setOpen={setDrawerOpen} />

      <main className="relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-brand-500/20 via-transparent to-transparent pointer-events-none" />
        <section id="home" className="relative px-6 pt-6 sm:px-8 lg:px-16">
          <HeroBanner />
        </section>

        <section id="trending" className="relative px-6 pb-16 sm:px-8 lg:px-16">
          <SectionTitle title="Trending Plants" subtitle="Curated favorites for modern interiors" />
          <div className="grid gap-6 pt-8 lg:grid-cols-3">
            {trendingPlants.map((plant) => (
              <PlantCard key={plant.name} {...plant} accent />
            ))}
          </div>
        </section>

        <section id="top-selling" className="bg-slate-900 px-6 py-16 sm:px-8 lg:px-16">
          <div className="mx-auto max-w-7xl">
            <SectionTitle title="Top Selling Plants" subtitle="Best sellers with calming texture and air-purifying power" align="left" />
            <div className="grid gap-6 pt-8 md:grid-cols-2 xl:grid-cols-4">
              {topSellingPlants.map((plant) => (
                <PlantCard key={plant.name} {...plant} />
              ))}
            </div>
          </div>
        </section>

        <section id="reviews" className="px-6 py-16 sm:px-8 lg:px-16">
          <SectionTitle title="Customer Reviews" subtitle="Plant lovers share their experience" />
          <div className="grid gap-6 pt-8 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.name} {...testimonial} />
            ))}
          </div>
        </section>

        <section id="oxygen" className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-500/20 via-slate-900 to-slate-950 px-6 py-16 sm:px-8 lg:px-16">
          <div className="mx-auto max-w-7xl grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div className="space-y-6">
              <p className="inline-flex rounded-full bg-brand-600/15 px-4 py-2 text-sm font-semibold uppercase tracking-[0.24em] text-brand-200">
                O₂ Plants
              </p>
              <h2 className="max-w-xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Boost home air quality with a curated oxygen plant.
              </h2>
              <p className="max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
                Discover the perfect large-leaf specimen designed to refresh your living room, bedroom, or workspace with ease.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#" className="inline-flex items-center justify-center rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-brand-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-300">
                  Shop O₂ Plant
                </a>
                <a href="#top-selling" className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-950/80 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-brand-500 hover:text-brand-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-300">
                  View all plants
                </a>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-glass backdrop-blur-xl">
              <img
                src="https://images.unsplash.com/photo-1524594154906-b43d4f8576f5?auto=format&fit=crop&w=900&q=80"
                alt="Tall oxygen plant in a modern room"
                className="h-72 w-full rounded-[1.75rem] object-cover shadow-2xl shadow-slate-950/20"
              />
              <div className="mt-6 space-y-3">
                <p className="text-xs uppercase tracking-[0.26em] text-brand-200">House favorite</p>
                <h3 className="text-2xl font-semibold text-white">Ficus Alii</h3>
                <p className="text-sm leading-6 text-slate-300">
                  A stylish oxygen plant that brings sculptural height, soft foliage, and dependable low-light growth.
                </p>
                <div className="flex items-center justify-between pt-4 text-white/80">
                  <span className="text-sm font-medium">From $52</span>
                  <span className="rounded-full bg-brand-500/15 px-3 py-1 text-xs uppercase tracking-[0.28em] text-brand-200">In stock</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
