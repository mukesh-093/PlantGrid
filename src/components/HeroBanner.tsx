import Button from './Button';

export default function HeroBanner() {
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-10 rounded-[2rem] border border-white/10 bg-slate-950/85 p-8 shadow-glass backdrop-blur-xl md:flex-row md:items-center md:justify-between md:p-12">
      <div className="max-w-2xl space-y-6">
        <p className="inline-flex rounded-full bg-brand-600/15 px-4 py-2 text-sm font-semibold uppercase tracking-[0.28em] text-brand-200">
          Fresh arrivals
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Bring a breath of fresh green into every room.
        </h1>
        <p className="text-base leading-7 text-slate-300 sm:text-lg">
          Explore a calming collection of air-purifying and statement plants designed for homes, studios, and offices.
        </p>
        <div className="flex flex-wrap gap-4">
          <Button>Shop now</Button>
          <Button variant="secondary">Explore collection</Button>
        </div>
      </div>
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/70 p-1 shadow-2xl shadow-slate-950/20">
        <img
          src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80"
          alt="Decorative house plants in a modern living space"
          className="h-80 w-full rounded-[1.75rem] object-cover sm:h-[28rem]"
        />
      </div>
    </div>
  );
}
