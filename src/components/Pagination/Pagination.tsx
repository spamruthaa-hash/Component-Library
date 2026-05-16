import React from 'react';
import { cn } from '../../utils/cn';

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  /** Sibling pages shown on each side of current */
  siblingCount?: number;
  className?: string;
  labels?: {
    previous?: string;
    next?: string;
  };
}

const ChevronLeft = () => (
  <svg className="size-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
    <path
      fillRule="evenodd"
      d="M11.78 5.22a.75.75 0 010 1.06L8.06 10l3.72 3.72a.75.75 0 11-1.06 1.06l-4.25-4.25a.75.75 0 010-1.06l4.25-4.25a.75.75 0 011.06 0z"
      clipRule="evenodd"
    />
  </svg>
);

const ChevronRight = () => (
  <svg className="size-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
    <path
      fillRule="evenodd"
      d="M8.22 5.22a.75.75 0 011.06 0l4.25 4.25a.75.75 0 010 1.06l-4.25 4.25a.75.75 0 11-1.06-1.06L11.94 10 8.22 6.28a.75.75 0 010-1.06z"
      clipRule="evenodd"
    />
  </svg>
);

function getPageRange(current: number, total: number, siblings: number): (number | 'ellipsis')[] {
  if (total <= 1) return [1];

  const pages = new Set<number>([1, total, current]);
  for (let i = current - siblings; i <= current + siblings; i += 1) {
    if (i >= 1 && i <= total) pages.add(i);
  }

  const sorted = [...pages].sort((a, b) => a - b);
  const result: (number | 'ellipsis')[] = [];

  sorted.forEach((page, i) => {
    const prev = sorted[i - 1];
    if (prev !== undefined && page - prev > 1) result.push('ellipsis');
    result.push(page);
  });

  return result;
}

const pageButtonClass = (active: boolean) =>
  cn(
    'inline-flex size-9 items-center justify-center rounded-md text-sm font-medium transition-colors',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2',
    active
      ? 'bg-brand-600 text-white'
      : 'text-gray-700 hover:bg-gray-100',
  );

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  siblingCount = 1,
  className,
  labels = {},
}) => {
  const { previous = 'Previous', next = 'Next' } = labels;
  const pages = getPageRange(currentPage, totalPages, siblingCount);
  const canPrev = currentPage > 1;
  const canNext = currentPage < totalPages;

  return (
    <nav aria-label="Pagination" className={cn('flex items-center justify-center', className)}>
      <ul className="inline-flex items-center gap-1">
        <li>
          <button
            type="button"
            onClick={() => canPrev && onPageChange(currentPage - 1)}
            disabled={!canPrev}
            aria-label={previous}
            className={cn(
              'inline-flex items-center gap-1 rounded-md px-2.5 py-2 text-sm font-medium text-gray-700',
              'hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600',
              'disabled:cursor-not-allowed disabled:opacity-40',
            )}
          >
            <ChevronLeft />
            <span className="hidden sm:inline">{previous}</span>
          </button>
        </li>
        {pages.map((page, index) =>
          page === 'ellipsis' ? (
            <li key={`ellipsis-${index}`} className="px-2 text-sm text-gray-400" aria-hidden>
              …
            </li>
          ) : (
            <li key={page}>
              <button
                type="button"
                onClick={() => onPageChange(page)}
                aria-label={`Page ${page}`}
                aria-current={page === currentPage ? 'page' : undefined}
                className={pageButtonClass(page === currentPage)}
              >
                {page}
              </button>
            </li>
          ),
        )}
        <li>
          <button
            type="button"
            onClick={() => canNext && onPageChange(currentPage + 1)}
            disabled={!canNext}
            aria-label={next}
            className={cn(
              'inline-flex items-center gap-1 rounded-md px-2.5 py-2 text-sm font-medium text-gray-700',
              'hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600',
              'disabled:cursor-not-allowed disabled:opacity-40',
            )}
          >
            <span className="hidden sm:inline">{next}</span>
            <ChevronRight />
          </button>
        </li>
      </ul>
    </nav>
  );
};
