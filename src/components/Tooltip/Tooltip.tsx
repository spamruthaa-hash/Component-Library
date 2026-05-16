import React, { useState } from 'react';
import './Tooltip.css';

export interface TooltipProps {
  /** Tooltip content text */
  content: React.ReactNode;
  /** Element that triggers the tooltip */
  children: React.ReactNode;
  /** Direction of the tooltip arrow */
  direction?: 'top' | 'bottom' | 'left' | 'right';
  /** Custom className */
  className?: string;
}

// Arrow SVG component
const Arrow = () => (
  <svg width="16" height="5" viewBox="0 0 16 5" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 0L16 5H0L8 0Z" fill="currentColor"/>
  </svg>
);

export const Tooltip: React.FC<TooltipProps> = ({
  content,
  children,
  direction = 'top',
  className = '',
}) => {
  const [isVisible, setIsVisible] = useState(false);

  const wrapperClasses = [
    'ds-tooltip-wrapper',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const tooltipClasses = [
    'ds-tooltip',
    `ds-tooltip--${direction}`,
    isVisible && 'ds-tooltip--visible',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div 
      className={wrapperClasses}
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
      onFocus={() => setIsVisible(true)}
      onBlur={() => setIsVisible(false)}
    >
      <div className="ds-tooltip-trigger">
        {children}
      </div>
      {isVisible && (
        <div className={tooltipClasses} role="tooltip">
          <div className="ds-tooltip__content">
            {content}
          </div>
          <div className="ds-tooltip__arrow" aria-hidden="true">
            <Arrow />
          </div>
        </div>
      )}
    </div>
  );
};
