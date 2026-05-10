interface TestimonialCardProps {
  name: string;
  quote: string;
  avatar: string;
  rating: number;
}

export default function TestimonialCard({ name, quote, avatar, rating }: TestimonialCardProps) {
  return (
    <article className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-glass transition hover:-translate-y-1 hover:shadow-2xl">
      <div className="flex items-center gap-4">
        <img src={avatar} alt={name} className="h-14 w-14 rounded-full object-cover ring-2 ring-brand-500/20" />
        <div>
          <p className="font-semibold text-white">{name}</p>
          <div className="mt-1 flex items-center gap-1 text-brand-200">
            {Array.from({ length: rating }).map((_, index) => (
              <span key={index} aria-hidden="true">★</span>
            ))}
            <span className="sr-only">{rating} out of 5 stars</span>
          </div>
        </div>
      </div>
      <p className="mt-6 text-sm leading-7 text-slate-300">“{quote}”</p>
    </article>
  );
}
