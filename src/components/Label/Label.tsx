import React from 'react';
import './Label.css';

export interface LabelProps {
  /** Label text */
  children: React.ReactNode;
  /** Type/status of the label */
  type?: 'in-progress' | 'paused' | 'completed';
  /** Custom className */
  className?: string;
}

// Icon components
const InProgressIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <mask id="mask0_106_16070" style={{maskType:'alpha'}} maskUnits="userSpaceOnUse" x="0" y="0" width="14" height="14">
      <rect width="14" height="14" fill="#D9D9D9"/>
    </mask>
    <g mask="url(#mask0_106_16070)">
      <path d="M2.47919 10.675C2.10974 10.2375 1.81321 9.75625 1.5896 9.23125C1.36599 8.70625 1.22502 8.15694 1.16669 7.58333H2.36252C2.42085 8.00139 2.5278 8.40243 2.68335 8.78646C2.83891 9.17048 3.04308 9.52778 3.29585 9.85833L2.47919 10.675ZM1.16669 6.41666C1.24446 5.84305 1.3903 5.29375 1.60419 4.76875C1.81808 4.24375 2.10974 3.7625 2.47919 3.325L3.29585 4.14166C3.04308 4.47222 2.83891 4.82951 2.68335 5.21354C2.5278 5.59757 2.42085 5.99861 2.36252 6.41666H1.16669ZM6.38752 12.8042C5.81391 12.7458 5.26703 12.6073 4.7469 12.3885C4.22676 12.1698 3.74308 11.8806 3.29585 11.5208L4.11252 10.675C4.4528 10.9278 4.81252 11.1368 5.19169 11.3021C5.57085 11.4674 5.96947 11.5792 6.38752 11.6375V12.8042ZM4.14169 3.325L3.29585 2.47916C3.7528 2.11944 4.24377 1.83021 4.76877 1.61146C5.29377 1.39271 5.84308 1.25416 6.41669 1.19583V2.3625C5.99863 2.42083 5.59759 2.53264 5.21356 2.69791C4.82953 2.86319 4.47224 3.07222 4.14169 3.325ZM7.55419 12.8042V11.6375C7.98197 11.5792 8.38787 11.4698 8.7719 11.3094C9.15592 11.149 9.51808 10.9375 9.85835 10.675L10.7042 11.5208C10.2472 11.8903 9.75384 12.1819 9.22398 12.3958C8.69412 12.6097 8.13752 12.7458 7.55419 12.8042ZM9.88752 3.325C9.54724 3.07222 9.18266 2.86319 8.79377 2.69791C8.40488 2.53264 8.00141 2.42083 7.58335 2.3625V1.19583C8.15697 1.25416 8.7087 1.39271 9.23856 1.61146C9.76842 1.83021 10.257 2.11944 10.7042 2.47916L9.88752 3.325ZM11.5209 10.675L10.7042 9.85833C10.957 9.52778 11.1611 9.17048 11.3167 8.78646C11.4722 8.40243 11.5792 8.00139 11.6375 7.58333H12.8334C12.7556 8.15694 12.6097 8.70625 12.3959 9.23125C12.182 9.75625 11.8903 10.2375 11.5209 10.675ZM11.6375 6.41666C11.5792 5.99861 11.4722 5.59757 11.3167 5.21354C11.1611 4.82951 10.957 4.47222 10.7042 4.14166L11.5209 3.325C11.8903 3.7625 12.1868 4.24375 12.4104 4.76875C12.634 5.29375 12.775 5.84305 12.8334 6.41666H11.6375Z" fill="currentColor"/>
    </g>
  </svg>
);

const PausedIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="3" width="2" height="8" rx="0.5" fill="currentColor"/>
    <rect x="8" y="3" width="2" height="8" rx="0.5" fill="currentColor"/>
  </svg>
);

const CompletedIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 7.5L5.5 11L12 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const Label: React.FC<LabelProps> = ({
  children,
  type = 'in-progress',
  className = '',
}) => {
  const classes = [
    'ds-label',
    `ds-label--${type}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const renderIcon = () => {
    switch (type) {
      case 'paused':
        return <PausedIcon />;
      case 'completed':
        return <CompletedIcon />;
      case 'in-progress':
      default:
        return <InProgressIcon />;
    }
  };

  return (
    <span className={classes}>
      <span className="ds-label__icon" aria-hidden="true">
        {renderIcon()}
      </span>
      <span className="ds-label__text">{children}</span>
    </span>
  );
};
