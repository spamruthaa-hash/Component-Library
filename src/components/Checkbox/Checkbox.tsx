import React from 'react';
import './Checkbox.css';

export interface CheckboxProps {
  /** Checked state */
  checked?: boolean;
  /** Intermediate state, used when only part of a group is selected */
  indeterminate?: boolean;
  /** Disabled state */
  disabled?: boolean;
  /** Label shown beside the checkbox */
  label?: React.ReactNode;
  /** Input id */
  id?: string;
  /** Input name */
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

export const Checkbox: React.FC<CheckboxProps> = ({
  checked = false,
  indeterminate = false,
  disabled = false,
  label,
  id,
  name,
  value,
  onChange,
  state,
  className = '',
}) => {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const inputId = React.useId();
  const resolvedId = id || inputId;
  const effectiveState = disabled ? 'disabled' : state;

  React.useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate;
    }
  }, [indeterminate]);

  const classes = [
    'ds-checkbox',
    indeterminate && 'ds-checkbox--indeterminate',
    checked && !indeterminate && 'ds-checkbox--checked',
    effectiveState && `ds-checkbox--state-${effectiveState}`,
    disabled && 'ds-checkbox--disabled',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <label className={classes} htmlFor={resolvedId}>
      <input
        ref={inputRef}
        id={resolvedId}
        name={name}
        value={value}
        type="checkbox"
        className="ds-checkbox__input"
        checked={checked}
        disabled={disabled}
        onChange={onChange}
        aria-checked={indeterminate ? 'mixed' : checked}
      />
      <span className="ds-checkbox__box" aria-hidden="true">
        {checked && !indeterminate && (
          <svg className="ds-checkbox__icon" viewBox="0 0 16 16" fill="none">
            <path d="M3.5 8.2L6.4 11L12.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
        {indeterminate && <span className="ds-checkbox__dash" />}
      </span>
      {label && <span className="ds-checkbox__label">{label}</span>}
    </label>
  );
};
