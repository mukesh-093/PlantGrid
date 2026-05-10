import { type ButtonHTMLAttributes, type PropsWithChildren } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
}

export default function Button({
  variant = 'primary',
  children,
  className = '',
  ...props
}: PropsWithChildren<ButtonProps>) {
  const base = 'inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2';
  const styles =
    variant === 'secondary'
      ? 'border border-slate-700 bg-slate-950/90 text-slate-100 hover:border-brand-500 hover:bg-slate-900'
      : 'bg-brand-500 text-slate-950 hover:bg-brand-600';

  return (
    <button className={`${base} ${styles} ${className}`} {...props}>
      {children}
    </button>
  );
}
