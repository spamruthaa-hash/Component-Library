import React from 'react';
import { cn } from '../../utils/cn';

export type BreadcrumbItem = {
  label: string;
  href?: string;
  /** Marks the current page (no link) */
  current?: boolean;
};

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  /** Separator between items */
  separator?: 'slash' | 'chevron';
  className?: string;
  'aria-label'?: string;
}

const SlashSeparator = () => (
  <span className="text-gray-400" aria-hidden>
    /
  </span>
);

const ChevronSeparator = () => (
  <svg className="size-4 shrink-0 text-gray-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
    <path
      fillRule="evenodd"
      d="M7.21 14.77a.75.75 0 01.02-1.06L10.94 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
      clipRule="evenodd"
    />
  </svg>
);

export const Breadcrumb: React.FC<BreadcrumbProps> = ({
  items,
  separator = 'slash',
  className,
  'aria-label': ariaLabel = 'Breadcrumb',
}) => {
  const Sep = separator === 'chevron' ? ChevronSeparator : SlashSeparator;

  return (
    <nav aria-label={ariaLabel} className={cn('flex', className)}>
      <ol className="flex flex-wrap items-center gap-2 text-sm">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          const isCurrent = item.current ?? isLast;

          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-2">
              {index > 0 ? <Sep /> : null}
              {isCurrent || !item.href ? (
                <span
                  className={cn('font-medium', isCurrent ? 'text-gray-900' : 'text-gray-500')}
                  aria-current={isCurrent ? 'page' : undefined}
                >
                  {item.label}
                </span>
              ) : (
                <a
                  href={item.href}
                  className="font-medium text-gray-500 hover:text-brand-600 focus:outline-none focus-visible:underline"
                >
                  {item.label}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
