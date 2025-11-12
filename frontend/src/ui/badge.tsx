import { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'success' | 'warning';
}

const styles: Record<Required<BadgeProps>['variant'], string> = {
  default: 'bg-secondary/70 text-secondary-foreground',
  success: 'bg-emerald-500/20 text-emerald-200',
  warning: 'bg-amber-500/30 text-amber-100',
};

const Badge = ({ children, variant = 'default' }: BadgeProps) => (
  <span className={twMerge('rounded-full px-3 py-1 text-xs font-medium', styles[variant])}>{children}</span>
);

export default Badge;
