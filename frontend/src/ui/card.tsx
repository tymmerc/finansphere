import { ReactNode } from 'react';

interface CardProps {
  title?: string;
  description?: string;
  children: ReactNode;
  actions?: ReactNode;
}

const Card = ({ title, description, children, actions }: CardProps) => (
  <div className="rounded-3xl border border-white/5 bg-secondary/50 p-6 shadow-glow/20">
    {(title || actions) && (
      <div className="mb-4 flex items-start justify-between gap-2">
        <div>
          {title && <h3 className="text-lg font-semibold text-white">{title}</h3>}
          {description && <p className="text-sm text-white/70">{description}</p>}
        </div>
        {actions}
      </div>
    )}
    {children}
  </div>
);

export default Card;
