import React from 'react';
import './Toggle.css';

export interface ToggleProps {
  /** On/off state */
  checked?: boolean;
  /** Disabled state */
  disabled?: boolean;
  /** Label shown beside the toggle */
  label?: React.ReactNode;
  /** Input id */
  id?: string;
  /** Input name */
  name?: string;
  /** Change handler */
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  /** Visual-only state for Storybook/design review */
  state?: 'default' | 'hover' | 'focus' | 'disabled';
  /** Custom className */
  className?: string;
}

export const Toggle: React.FC<ToggleProps> = ({
  checked = false,
  disabled = false,
  label,
  id,
  name,
  onChange,
  state,
  className = '',
}) => {
  const inputId = React.useId();
  const resolvedId = id || inputId;
  const effectiveState = disabled ? 'disabled' : state;

  const classes = [
    'ds-toggle',
    checked && 'ds-toggle--checked',
    effectiveState && `ds-toggle--state-${effectiveState}`,
    disabled && 'ds-toggle--disabled',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <label className={classes} htmlFor={resolvedId}>
      <input
        id={resolvedId}
        name={name}
        type="checkbox"
        role="switch"
        className="ds-toggle__input"
        checked={checked}
        disabled={disabled}
        onChange={onChange}
      />
      <span className="ds-toggle__track" aria-hidden="true">
        <span className="ds-toggle__thumb" />
      </span>
      {label && <span className="ds-toggle__label">{label}</span>}
    </label>
  );
};
