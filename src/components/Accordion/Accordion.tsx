import React, { useCallback, useState } from 'react';
import { cn } from '../../utils/cn';

export type AccordionItem = {
  id: string;
  title: string;
  content: React.ReactNode;
  disabled?: boolean;
};

export interface AccordionProps {
  items: AccordionItem[];
  /** Allow multiple panels open at once */
  allowMultiple?: boolean;
  /** Initially open panel ids */
  defaultOpenIds?: string[];
  className?: string;
}

const ChevronIcon = ({ open }: { open: boolean }) => (
  <svg
    className={cn('size-5 shrink-0 text-gray-500 transition-transform duration-200', open && 'rotate-180')}
    viewBox="0 0 20 20"
    fill="currentColor"
    aria-hidden
  >
    <path
      fillRule="evenodd"
      d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.94a.75.75 0 111.08 1.04l-4.24 4.5a.75.75 0 01-1.08 0l-4.24-4.5a.75.75 0 01.02-1.06z"
      clipRule="evenodd"
    />
  </svg>
);

export const Accordion: React.FC<AccordionProps> = ({
  items,
  allowMultiple = false,
  defaultOpenIds = [],
  className,
}) => {
  const [openIds, setOpenIds] = useState<Set<string>>(() => new Set(defaultOpenIds));

  const toggle = useCallback(
    (id: string, disabled?: boolean) => {
      if (disabled) return;
      setOpenIds((prev) => {
        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
        } else if (allowMultiple) {
          next.add(id);
        } else {
          return new Set([id]);
        }
        return next;
      });
    },
    [allowMultiple],
  );

  return (
    <div className={cn('w-full max-w-2xl divide-y divide-gray-200 rounded-lg border border-gray-200 bg-white shadow-sm', className)}>
      {items.map((item) => {
        const isOpen = openIds.has(item.id);
        const panelId = `accordion-panel-${item.id}`;
        const buttonId = `accordion-button-${item.id}`;

        return (
          <div key={item.id}>
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                disabled={item.disabled}
                onClick={() => toggle(item.id, item.disabled)}
                className={cn(
                  'flex w-full items-center justify-between gap-3 px-4 py-4 text-left text-sm font-semibold text-gray-900',
                  'hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-600',
                  item.disabled && 'cursor-not-allowed opacity-50',
                )}
              >
                <span>{item.title}</span>
                <ChevronIcon open={isOpen} />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className={cn(!isOpen && 'hidden')}
            >
              <div className="px-4 pb-4 text-sm leading-6 text-gray-600">{item.content}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
