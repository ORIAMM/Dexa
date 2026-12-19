import type { MouseEventHandler, ReactNode } from 'react';

type ButtonProps = {
  children: ReactNode;
  variant?: 'solid' | 'outline';
  onClick?: MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
};

export default function Button({ children, variant = 'solid', onClick, disabled = false }: ButtonProps) {
  const style = variant === 'outline'
    ? 'border-accent bg-white text-accent hover:bg-accent/5'
    : 'border-accent bg-accent text-white hover:bg-accent/85';

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`min-h-11 rounded-md border px-4 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50 ${style}`}
    >
      {children}
    </button>
  );
}
