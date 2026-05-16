import React from 'react';
import './Radio.css';

export interface RadioProps {
  /** Selected state */
  checked?: boolean;
  /** Disabled state */
  disabled?: boolean;
  /** Label shown beside the radio */
  label?: React.ReactNode;
  /** Input id */
  id?: string;
  /** Radio group name */
  name?: string;
  /** Input value */
  value?: string;
  /** Change handler */
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  /** Visual-only state for Storybook/design review */
  state?: 'default' | 'hover' | 'focus' | 'disabled';
  /** Custom className */
  className?: string;
}

export const Radio: React.FC<RadioProps> = ({
  checked = false,
  disabled = false,
  label,
  id,
  name,
  value,
  onChange,
  state,
  className = '',
}) => {
  const inputId = React.useId();
  const resolvedId = id || inputId;
  const effectiveState = disabled ? 'disabled' : state;

  const classes = [
    'ds-radio',
    checked && 'ds-radio--checked',
    effectiveState && `ds-radio--state-${effectiveState}`,
    disabled && 'ds-radio--disabled',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <label className={classes} htmlFor={resolvedId}>
      <input
        id={resolvedId}
        name={name}
        value={value}
        type="radio"
        className="ds-radio__input"
        checked={checked}
        disabled={disabled}
        onChange={onChange}
      />
      <span className="ds-radio__circle" aria-hidden="true">
        <span className="ds-radio__dot" />
      </span>
      {label && <span className="ds-radio__label">{label}</span>}
    </label>
  );
};
