import { ButtonHTMLAttributes } from 'react';
import { twMerge } from 'tailwind-merge';

const Button = ({ className, ...rest }: ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button
    className={twMerge(
      'inline-flex items-center justify-center rounded-2xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-glow transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60',
      className
    )}
    {...rest}
  />
);

export default Button;
