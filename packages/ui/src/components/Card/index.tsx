import React from 'react';
import './Card.scss';

/**
 * Card Component Props
 * 
 * Flexible container component for grouping related content.
 */
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Card title */
  title?: string;
  /** Card subtitle or description */
  subtitle?: string;
  /** Footer content */
  footer?: React.ReactNode;
  /** Enable hover effect */
  hoverable?: boolean;
  /** Add padding to card content */
  padding?: 'none' | 'sm' | 'md' | 'lg';
  /** Children content */
  children: React.ReactNode;
}

/**
 * Card Component
 * 
 * A versatile container component for displaying grouped content.
 * Supports headers, footers, and customizable padding.
 * 
 * @example
 * ```tsx
 * <Card title="User Profile" subtitle="Manage your account" hoverable>
 *   <p>Card content goes here</p>
 * </Card>
 * ```
 */
export const Card: React.FC<CardProps> = ({
  title,
  subtitle,
  footer,
  hoverable = false,
  padding = 'md',
  className = '',
  children,
  ...props
}) => {
  const cardClass = [
    'card',
    hoverable && 'card--hoverable',
    `card--padding-${padding}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={cardClass} {...props}>
      {(title || subtitle) && (
        <div className="card__header">
          {title && <h3 className="card__title">{title}</h3>}
          {subtitle && <p className="card__subtitle">{subtitle}</p>}
        </div>
      )}
      <div className="card__content">{children}</div>
      {footer && <div className="card__footer">{footer}</div>}
    </div>
  );
};
