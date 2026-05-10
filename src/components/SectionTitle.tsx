interface SectionTitleProps {
  title: string;
  subtitle: string;
  align?: 'center' | 'left';
}

export default function SectionTitle({ title, subtitle, align = 'center' }: SectionTitleProps) {
  return (
    <div className={`mx-auto max-w-3xl ${align === 'left' ? 'text-left' : 'text-center'}`}>
      <p className="text-sm font-semibold uppercase tracking-[0.26em] text-brand-200">{title}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
      <p className="mt-4 text-base leading-7 text-slate-300">{subtitle}</p>
    </div>
  );
}
