interface PlantCardProps {
  name: string;
  type?: string;
  price: string;
  image: string;
  accent?: boolean;
}

export default function PlantCard({ name, type, price, image, accent }: PlantCardProps) {
  return (
    <article className={`group overflow-hidden rounded-[2rem] border ${accent ? 'border-brand-500/20 bg-brand-500/10' : 'border-white/10 bg-slate-900/80'} shadow-glass transition duration-300 hover:-translate-y-1 hover:shadow-2xl`}>
      <div className="relative h-72 overflow-hidden">
        <img src={image} alt={name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
      </div>
      <div className="space-y-3 p-6">
        {type ? <p className="text-sm uppercase tracking-[0.24em] text-brand-200">{type}</p> : null}
        <h3 className="text-xl font-semibold text-white">{name}</h3>
        <div className="flex items-center justify-between pt-4 text-sm text-slate-300">
          <span>{price}</span>
          <button className="rounded-full bg-white/10 px-4 py-2 text-slate-100 transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-300">
            Add
          </button>
        </div>
      </div>
    </article>
  );
}
