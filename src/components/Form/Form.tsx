import React, { type FormHTMLAttributes } from 'react';
import { cn } from '../../utils/cn';

export interface FormProps extends FormHTMLAttributes<HTMLFormElement> {
  children: React.ReactNode;
}

export interface FormSectionProps {
  title?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

export interface FormFieldProps {
  label: string;
  htmlFor?: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}

export interface FormActionsProps {
  children: React.ReactNode;
  className?: string;
  align?: 'start' | 'end' | 'between';
}

const actionsAlign: Record<NonNullable<FormActionsProps['align']>, string> = {
  start: 'justify-start',
  end: 'justify-end',
  between: 'justify-between',
};

/** Tailwind-styled form layout wrapper */
export const Form: React.FC<FormProps> = ({ children, className, ...props }) => (
  <form className={cn('w-full max-w-lg space-y-8', className)} {...props}>
    {children}
  </form>
);

export const FormSection: React.FC<FormSectionProps> = ({ title, description, children, className }) => (
  <fieldset className={cn('space-y-6 border-0 p-0', className)}>
    {(title || description) && (
      <legend className="mb-4 block w-full">
        {title ? <span className="text-base font-semibold text-gray-900">{title}</span> : null}
        {description ? <p className="mt-1 text-sm text-gray-600">{description}</p> : null}
      </legend>
    )}
    <div className="space-y-5">{children}</div>
  </fieldset>
);

export const FormField: React.FC<FormFieldProps> = ({
  label,
  htmlFor,
  required,
  hint,
  error,
  children,
  className,
}) => (
  <div className={cn('space-y-1.5', className)}>
    <label htmlFor={htmlFor} className="block text-sm font-medium text-gray-900">
      {label}
      {required ? <span className="ml-0.5 text-red-600">*</span> : null}
    </label>
    {children}
    {error ? (
      <p className="text-sm text-red-600" role="alert">
        {error}
      </p>
    ) : hint ? (
      <p className="text-sm text-gray-500">{hint}</p>
    ) : null}
  </div>
);

export const FormActions: React.FC<FormActionsProps> = ({ children, className, align = 'end' }) => (
  <div className={cn('flex flex-wrap items-center gap-3 pt-2', actionsAlign[align], className)}>{children}</div>
);
