import React from 'react';
import './Icon.css';

export interface IconProps {
  /** Icon content - can be SVG, React component, or any ReactNode */
  children: React.ReactNode;
  /** Size of the icon container */
  size?: 'S' | 'M';
  /** Interactive state - controls visual feedback */
  state?: 'default' | 'hover' | 'focus' | 'click' | 'disabled';
  /** Whether the icon is disabled (affects cursor and interaction) */
  disabled?: boolean;
  /** Click handler */
  onClick?: () => void;
  /** Custom className */
  className?: string;
  /** Accessible label for screen readers */
  ariaLabel?: string;
  /** Button type when used as interactive button */
  buttonType?: 'button' | 'submit' | 'reset';
}

export const Icon: React.FC<IconProps> = ({
  children,
  size = 'M',
  state = 'default',
  disabled = false,
  onClick,
  className = '',
  ariaLabel,
  buttonType = 'button',
}) => {
  const isInteractive = Boolean(onClick);
  const effectiveState = disabled ? 'disabled' : state;

  const classes = [
    'ds-icon',
    `ds-icon--size-${size}`,
    `ds-icon--state-${effectiveState}`,
    disabled && 'ds-icon--disabled',
    isInteractive && 'ds-icon--interactive',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  // If onClick is provided, render as button for accessibility
  if (isInteractive) {
    return (
      <button
        type={buttonType}
        className={classes}
        onClick={onClick}
        disabled={disabled}
        aria-label={ariaLabel}
      >
        <span className="ds-icon__content">{children}</span>
      </button>
    );
  }

  // Otherwise, render as a simple container
  return (
    <div className={classes} aria-label={ariaLabel} role={ariaLabel ? 'img' : undefined}>
      <span className="ds-icon__content">{children}</span>
    </div>
  );
};
