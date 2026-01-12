import React from 'react';
import './Input.scss';

/**
 * Input Component Props
 * 
 * Extends native input attributes with additional styling options.
 */
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Label text */
  label?: string;
  /** Error message to display */
  error?: string;
  /** Helper text */
  helperText?: string;
  /** Full width input */
  fullWidth?: boolean;
}

/**
 * Input Component
 * 
 * A styled input field with label, error, and helper text support.
 * Implements accessible form patterns with proper ARIA attributes.
 * 
 * @example
 * ```tsx
 * <Input
 *   label="Email"
 *   type="email"
 *   placeholder="Enter your email"
 *   error={errors.email}
 * />
 * ```
 */
export const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  fullWidth = false,
  className = '',
  id,
  ...props
}) => {
  // Generate unique ID if not provided
  const inputId = id || `input-${React.useId()}`;
  const errorId = `${inputId}-error`;
  const helperId = `${inputId}-helper`;

  const containerClass = ['input-container', fullWidth && 'input-container--full-width']
    .filter(Boolean)
    .join(' ');

  const inputClass = ['input', error && 'input--error', className].filter(Boolean).join(' ');

  return (
    <div className={containerClass}>
      {label && (
        <label htmlFor={inputId} className="input__label">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={inputClass}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : helperText ? helperId : undefined}
        {...props}
      />
      {error && (
        <span id={errorId} className="input__error" role="alert">
          {error}
        </span>
      )}
      {helperText && !error && (
        <span id={helperId} className="input__helper">
          {helperText}
        </span>
      )}
    </div>
  );
};
