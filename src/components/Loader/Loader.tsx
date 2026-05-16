import React from 'react';
import { cn } from '../../utils/cn';

export interface LoaderProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'brand' | 'neutral' | 'white';
  label?: string;
  className?: string;
}

const sizeClass = {
  sm: 'size-4 border-2',
  md: 'size-8 border-[3px]',
  lg: 'size-12 border-4',
} as const;

const variantClass = {
  brand: 'border-gray-200 border-t-brand-600',
  neutral: 'border-gray-200 border-t-gray-600',
  white: 'border-white/30 border-t-white',
} as const;

/** Tailwind-style spinning loader */
export const Loader: React.FC<LoaderProps> = ({
  size = 'md',
  variant = 'brand',
  label = 'Loading',
  className,
}) => (
  <div
    role="status"
    aria-live="polite"
    aria-busy="true"
    className={cn('inline-flex flex-col items-center gap-2', className)}
  >
    <span
      className={cn(
        'inline-block animate-spin rounded-full',
        sizeClass[size],
        variantClass[variant],
      )}
    />
    <span className="sr-only">{label}</span>
  </div>
);
