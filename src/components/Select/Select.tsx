import React from 'react';
import './Select.css';

export interface SelectProps {
  /** Selected state */
  selected?: boolean;
  /** Disabled state */
  disabled?: boolean;
  /** Accessible label for icon-only usage */
  ariaLabel?: string;
  /** Click handler */
  onClick?: () => void;
  /** Visual-only state for Storybook/design review */
  state?: 'default' | 'hover' | 'focus' | 'disabled';
  /** Custom className */
  className?: string;
}

export const Select: React.FC<SelectProps> = ({
  selected = false,
  disabled = false,
  ariaLabel = selected ? 'Selected' : 'Not selected',
  onClick,
  state,
  className = '',
}) => {
  const isInteractive = Boolean(onClick);
  const effectiveState = disabled ? 'disabled' : state;
  const classes = [
    'ds-select',
    selected && 'ds-select--selected',
    effectiveState && `ds-select--state-${effectiveState}`,
    disabled && 'ds-select--disabled',
    isInteractive && 'ds-select--interactive',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <svg className="ds-select__icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4 10L8.5 14.5L16 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  if (isInteractive) {
    return (
      <button
        type="button"
        className={classes}
        aria-label={ariaLabel}
        aria-pressed={selected}
        disabled={disabled}
        onClick={onClick}
      >
        {content}
      </button>
    );
  }

  return (
    <span className={classes} role="img" aria-label={ariaLabel}>
      {content}
    </span>
  );
};
