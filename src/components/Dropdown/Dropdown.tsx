import React, { useState, useRef, useEffect, useId } from 'react';
import './Dropdown.css';

export interface DropdownOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface DropdownProps {
  /** Array of dropdown options */
  options: DropdownOption[];
  /** Currently selected value */
  value?: string;
  /** Placeholder text when no value selected */
  placeholder?: string;
  /** Label text */
  label?: string;
  /** Helper text below the dropdown */
  helperText?: string;
  /** Error message */
  errorMessage?: string;
  /** Error state */
  error?: boolean;
  /** Disabled state */
  disabled?: boolean;
  /** Required field */
  required?: boolean;
  /** Enable search/filter functionality */
  searchable?: boolean;
  /** Change handler */
  onChange?: (value: string) => void;
  /** Blur handler */
  onBlur?: () => void;
  /** Focus handler */
  onFocus?: () => void;
  /** Custom className */
  className?: string;
  /** Input name */
  name?: string;
  /** ID for the dropdown */
  id?: string;
}

// Arrow Drop Down Icon (from Figma) - Natural size is 10x5
const ArrowDropDownIcon = () => (
  <svg width="10" height="5" viewBox="0 0 10 5" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 5L0 0H10L5 5Z" fill="currentColor"/>
  </svg>
);

// Arrow Drop Up Icon (from Figma) - Natural size is 10x5
const ArrowDropUpIcon = () => (
  <svg width="10" height="5" viewBox="0 0 10 5" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M0 5L5 0L10 5H0Z" fill="currentColor"/>
  </svg>
);

// Checkmark Icon for selected menu items (from Figma)
const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16.6667 5L7.50004 14.1667L3.33337 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const Dropdown: React.FC<DropdownProps> = ({
  options,
  value,
  placeholder = 'Select...',
  label,
  helperText,
  errorMessage,
  error = false,
  disabled = false,
  required = false,
  searchable = false,
  onChange,
  onBlur,
  onFocus,
  className = '',
  name,
  id,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const generatedId = useId();
  const dropdownId = id || generatedId;

  const selectedOption = options.find(opt => opt.value === value);
  const displayText = selectedOption ? selectedOption.label : placeholder;

  // Filter options based on search text
  const filteredOptions = searchable && searchText
    ? options.filter(option =>
        option.label.toLowerCase().includes(searchText.toLowerCase())
      )
    : options;

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchText('');
        // Blur input if searchable to dismiss active input field
        if (searchable && inputRef.current) {
          inputRef.current.blur();
        }
        // Blur button if standard dropdown
        if (!searchable && buttonRef.current) {
          buttonRef.current.blur();
        }
        onBlur?.();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen, searchable, onBlur]);

  // Focus input when searchable dropdown opens
  useEffect(() => {
    if (isOpen && searchable && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen, searchable]);

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;

    switch (e.key) {
      case 'Enter':
        e.preventDefault();
        if (isOpen && highlightedIndex >= 0 && highlightedIndex < filteredOptions.length) {
          const option = filteredOptions[highlightedIndex];
          if (!option.disabled) {
            handleSelect(option.value);
          }
        } else if (!searchable) {
          setIsOpen(!isOpen);
        }
        break;
      case ' ':
        if (!searchable) {
          e.preventDefault();
          if (isOpen && highlightedIndex >= 0) {
            const option = filteredOptions[highlightedIndex];
            if (!option.disabled) {
              handleSelect(option.value);
            }
          } else {
            setIsOpen(!isOpen);
          }
        }
        break;
      case 'Escape':
        setIsOpen(false);
        setSearchText('');
        if (searchable) {
          inputRef.current?.blur();
        } else {
          buttonRef.current?.focus();
        }
        break;
      case 'ArrowDown':
        e.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
        } else {
          const nextIndex = highlightedIndex < filteredOptions.length - 1 ? highlightedIndex + 1 : 0;
          setHighlightedIndex(nextIndex);
        }
        break;
      case 'ArrowUp':
        e.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
        } else {
          const prevIndex = highlightedIndex > 0 ? highlightedIndex - 1 : filteredOptions.length - 1;
          setHighlightedIndex(prevIndex);
        }
        break;
      case 'Tab':
        setIsOpen(false);
        setSearchText('');
        break;
    }
  };

  const handleSelect = (selectedValue: string) => {
    onChange?.(selectedValue);
    setIsOpen(false);
    setSearchText('');
    if (searchable) {
      inputRef.current?.blur();
    } else {
      buttonRef.current?.focus();
    }
  };

  const handleToggle = () => {
    if (disabled) return;
    const newIsOpen = !isOpen;
    setIsOpen(newIsOpen);
    
    if (newIsOpen) {
      onFocus?.();
      // Highlight current selection or first option
      const currentIndex = value ? filteredOptions.findIndex(opt => opt.value === value) : 0;
      setHighlightedIndex(currentIndex);
    } else {
      onBlur?.();
      setSearchText('');
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchText(e.target.value);
    setHighlightedIndex(0); // Reset to first filtered option
    if (!isOpen) {
      setIsOpen(true);
    }
  };

  const wrapperClasses = [
    'ds-dropdown-wrapper',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const containerClasses = [
    'ds-dropdown-container',
    error && 'ds-dropdown-container--error',
    disabled && 'ds-dropdown-container--disabled',
    isOpen && 'ds-dropdown-container--open',
    searchable && 'ds-dropdown-container--searchable',
  ]
    .filter(Boolean)
    .join(' ');

  const buttonClasses = [
    'ds-dropdown-button',
    !selectedOption && 'ds-dropdown-button--placeholder',
  ]
    .filter(Boolean)
    .join(' ');

  const inputClasses = [
    'ds-dropdown-input',
    !value && !searchText && 'ds-dropdown-input--placeholder',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={wrapperClasses} ref={dropdownRef}>
      {label && (
        <label htmlFor={dropdownId} className="ds-dropdown-label">
          {label}
          {required && <span className="ds-dropdown-required">*</span>}
        </label>
      )}
      
      <div className={containerClasses}>
        {searchable ? (
          // Searchable variant with input
          <>
            <input
              ref={inputRef}
              id={dropdownId}
              type="text"
              className={inputClasses}
              placeholder={displayText}
              value={searchText}
              onChange={handleSearchChange}
              onKeyDown={handleKeyDown}
              onFocus={() => {
                setIsOpen(true);
                onFocus?.();
              }}
              disabled={disabled}
              aria-haspopup="listbox"
              aria-expanded={isOpen}
              aria-labelledby={label ? `${dropdownId}-label` : undefined}
              aria-invalid={error}
              aria-describedby={
                error && errorMessage ? `${dropdownId}-error` : helperText ? `${dropdownId}-helper` : undefined
              }
            />
            <button
              type="button"
              className="ds-dropdown-icon-button"
              onClick={(e) => {
                e.preventDefault();
                handleToggle();
                if (!isOpen) {
                  inputRef.current?.focus();
                }
              }}
              disabled={disabled}
              tabIndex={-1}
              aria-label={isOpen ? "Close dropdown" : "Open dropdown"}
            >
              <span className="ds-dropdown-icon" aria-hidden="true">
                {isOpen ? <ArrowDropUpIcon /> : <ArrowDropDownIcon />}
              </span>
            </button>
          </>
        ) : (
          // Standard dropdown with button
          <button
            ref={buttonRef}
            id={dropdownId}
            type="button"
            className={buttonClasses}
            onClick={handleToggle}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            aria-haspopup="listbox"
            aria-expanded={isOpen}
            aria-labelledby={label ? `${dropdownId}-label` : undefined}
            aria-invalid={error}
            aria-describedby={
              error && errorMessage ? `${dropdownId}-error` : helperText ? `${dropdownId}-helper` : undefined
            }
          >
            <span className="ds-dropdown-text">{displayText}</span>
            <span className="ds-dropdown-icon" aria-hidden="true">
              {isOpen ? <ArrowDropUpIcon /> : <ArrowDropDownIcon />}
            </span>
          </button>
        )}

        {isOpen && (
          <ul
            ref={listRef}
            className="ds-dropdown-menu"
            role="listbox"
            aria-labelledby={dropdownId}
          >
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option, index) => (
                <li
                  key={option.value}
                  className={[
                    'ds-dropdown-option',
                    option.value === value && 'ds-dropdown-option--selected',
                    index === highlightedIndex && 'ds-dropdown-option--highlighted',
                    option.disabled && 'ds-dropdown-option--disabled',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  role="option"
                  aria-selected={option.value === value}
                  aria-disabled={option.disabled}
                  onClick={() => !option.disabled && handleSelect(option.value)}
                  onMouseEnter={() => setHighlightedIndex(index)}
                >
                  <span className="ds-dropdown-option-icon">
                    {option.value === value && <CheckIcon />}
                  </span>
                  <span className="ds-dropdown-option-text">{option.label}</span>
                </li>
              ))
            ) : (
              <li className="ds-dropdown-option ds-dropdown-option--no-results">
                <span className="ds-dropdown-option-icon"></span>
                <span className="ds-dropdown-option-text">No results found</span>
              </li>
            )}
          </ul>
        )}
      </div>

      {/* Hidden select for form submission */}
      {name && (
        <select
          name={name}
          value={value || ''}
          onChange={() => {}}
          style={{ display: 'none' }}
          disabled={disabled}
          required={required}
          tabIndex={-1}
        >
          <option value=""></option>
          {options.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      )}

      {error && errorMessage && (
        <p id={`${dropdownId}-error`} className="ds-dropdown-message ds-dropdown-message--error">
          {errorMessage}
        </p>
      )}
      {!error && helperText && (
        <p id={`${dropdownId}-helper`} className="ds-dropdown-message ds-dropdown-message--helper">
          {helperText}
        </p>
      )}
    </div>
  );
};
