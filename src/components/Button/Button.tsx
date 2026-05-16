import React from 'react';
import './Button.css';

/** Visual state override for Storybook/docs previews only */
export type ButtonForceState = 'default' | 'hover' | 'focus' | 'click' | 'disabled';

type ButtonBaseProps = {
  /** Category defines the semantic meaning and color */
  category?: 'primary' | 'warning' | 'error' | 'success';
  /** Type defines the visual weight */
  type?: 'primary' | 'secondary' | 'tertiary' | 'link';
  /** Size of the button */
  size?: 'S' | 'M' | 'L';
  /** Disabled state */
  disabled?: boolean;
  /** Button label text or icon (for icon-only buttons) */
  children: React.ReactNode;
  /** Click handler */
  onClick?: () => void;
  /** HTML button type */
  buttonType?: 'button' | 'submit' | 'reset';
  /** Full width button */
  fullWidth?: boolean;
  /** Custom className */
  className?: string;
  /** Pin a visual state (Storybook previews). Omit in production — use native hover/focus/active. */
  forceState?: ButtonForceState;
};

/** At most one icon side: leading, trailing, or none (icon-only uses children). */
export type ButtonProps = ButtonBaseProps &
  (
    | { leadingIcon?: React.ReactNode; trailingIcon?: never }
    | { leadingIcon?: never; trailingIcon?: React.ReactNode }
    | { leadingIcon?: never; trailingIcon?: never }
  );

export const Button: React.FC<ButtonProps> = ({
  category = 'primary',
  type = 'primary',
  size = 'M',
  disabled = false,
  children,
  onClick,
  buttonType = 'button',
  leadingIcon,
  trailingIcon,
  fullWidth = false,
  className = '',
  forceState,
}) => {
  const isIconOnly =
    !leadingIcon &&
    !trailingIcon &&
    (React.isValidElement(children) ||
      (Array.isArray(children) &&
        children.length === 1 &&
        React.isValidElement(children[0])));

  const classes = [
    'ds-button',
    `ds-button--category-${category}`,
    `ds-button--type-${type}`,
    `ds-button--size-${size}`,
    isIconOnly && 'ds-button--icon-only',
    disabled && 'ds-button--disabled',
    fullWidth && 'ds-button--full-width',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const isForcedDisabled = forceState === 'disabled';
  const iconContent = Array.isArray(children) && children.length === 1 ? children[0] : children;

  return (
    <button
      type={buttonType}
      className={classes}
      disabled={disabled || isForcedDisabled}
      onClick={onClick}
      data-force-state={forceState && forceState !== 'default' ? forceState : undefined}
    >
      {isIconOnly ? (
        <span className="ds-button__icon">{iconContent}</span>
      ) : (
        <>
          {leadingIcon ? (
            <span className="ds-button__icon ds-button__icon--leading">{leadingIcon}</span>
          ) : null}
          <span className="ds-button__label">{children}</span>
          {trailingIcon ? (
            <span className="ds-button__icon ds-button__icon--trailing">{trailingIcon}</span>
          ) : null}
        </>
      )}
    </button>
  );
};
