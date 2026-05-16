import React from 'react';
import './Input.css';

export interface InputProps {
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  error?: boolean;
  placeholder?: string;
  label?: string;
  helperText?: string;
  errorMessage?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
  id?: string;
  name?: string;
  required?: boolean;
  /** Optional leading icon element */
  leadingIcon?: React.ReactNode;
  /** Optional trailing icon element */
  trailingIcon?: React.ReactNode;
  /** Custom className */
  className?: string;
}

export const Input: React.FC<InputProps> = ({
  type = 'text',
  size = 'medium',
  disabled = false,
  error = false,
  placeholder,
  label,
  helperText,
  errorMessage,
  value,
  onChange,
  onBlur,
  onFocus,
  id,
  name,
  required = false,
  leadingIcon,
  trailingIcon,
  className = '',
}) => {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
  const hasIcons = leadingIcon || trailingIcon;

  const wrapperClasses = [
    'ds-input-wrapper',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const containerClasses = [
    'ds-input-container',
    `ds-input-container--${size}`,
    error && 'ds-input-container--error',
    disabled && 'ds-input-container--disabled',
    hasIcons && 'ds-input-container--with-icons',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={wrapperClasses}>
      {label && (
        <label htmlFor={inputId} className="ds-input-label">
          {label}
          {required && <span className="ds-input-required">*</span>}
        </label>
      )}
      <div className={containerClasses}>
        {leadingIcon && (
          <span className="ds-input-icon ds-input-icon--leading" aria-hidden="true">
            {leadingIcon}
          </span>
        )}
        <input
          id={inputId}
          name={name}
          type={type}
          className={`ds-input ds-input--${size} ${error ? 'ds-input--error' : ''}`}
          disabled={disabled}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          onFocus={onFocus}
          required={required}
          aria-invalid={error}
          aria-describedby={
            error && errorMessage ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined
          }
        />
        {trailingIcon && (
          <span className="ds-input-icon ds-input-icon--trailing" aria-hidden="true">
            {trailingIcon}
          </span>
        )}
      </div>
      {error && errorMessage && (
        <p id={`${inputId}-error`} className="ds-input-message ds-input-message--error">
          {errorMessage}
        </p>
      )}
      {!error && helperText && (
        <p id={`${inputId}-helper`} className="ds-input-message ds-input-message--helper">
          {helperText}
        </p>
      )}
    </div>
  );
};
