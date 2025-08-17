import React, { useState, forwardRef } from 'react'
import { Eye, EyeOff, X, Loader2 } from 'lucide-react'
import { cn, generateId, getAriaLabel } from '../utils'
import type { InputFieldProps } from '../types'

const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  (
    {
      value = '',
      onChange,
      label,
      placeholder,
      helperText,
      errorMessage,
      disabled = false,
      invalid = false,
      loading = false,
      variant = 'outlined',
      size = 'md',
      type = 'text',
      clearable = false,
      className,
      id,
      name,
      required = false,
      autoComplete,
      autoFocus = false,
      readOnly = false,
      maxLength,
      minLength,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false)
    const [isFocused, setIsFocused] = useState(false)
    const inputId = id || generateId('input')
    const helperId = helperText ? `${inputId}-helper` : undefined
    const errorId = errorMessage ? `${inputId}-error` : undefined

    const isPassword = type === 'password'
    const inputType = isPassword && showPassword ? 'text' : type
    const hasError = invalid || !!errorMessage
    const hasValue = value && value.length > 0

    // Size classes
    const sizeClasses = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-4 py-2 text-base',
      lg: 'px-4 py-3 text-lg',
    }

    // Variant classes
    const variantClasses = {
      filled: cn(
        'input-filled',
        hasError
          ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
          : 'border-gray-300 dark:border-gray-600',
        isFocused && !hasError && 'border-primary-500 bg-white dark:bg-gray-700'
      ),
      outlined: cn(
        'input-outlined',
        hasError
          ? 'border-red-500'
          : isFocused
          ? 'border-primary-500'
          : 'border-gray-300 dark:border-gray-600'
      ),
      ghost: cn(
        'input-ghost',
        hasError
          ? 'border-red-500'
          : isFocused
          ? 'border-primary-500'
          : 'border-transparent'
      ),
    }

    const inputClasses = cn(
      // Base styles
      'input-base w-full rounded-md transition-all duration-200 ease-in-out',
      'placeholder:text-gray-400 dark:placeholder:text-gray-500',
      'disabled:cursor-not-allowed disabled:opacity-50',
      
      // Size
      sizeClasses[size],
      
      // Variant
      variantClasses[variant],
      
      // States
      hasError && 'pr-10',
      (clearable && hasValue) || isPassword ? 'pr-10' : '',
      loading && 'pr-10',
      
      className
    )

    const labelClasses = cn(
      'block text-sm font-medium mb-1',
      hasError
        ? 'text-red-700 dark:text-red-400'
        : 'text-gray-700 dark:text-gray-300',
      disabled && 'opacity-50'
    )

    const handleClear = () => {
      if (onChange) {
        const event = {
          target: { value: '' },
        } as React.ChangeEvent<HTMLInputElement>
        onChange(event)
      }
    }

    const togglePasswordVisibility = () => {
      setShowPassword(!showPassword)
    }

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className={labelClasses}>
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}
        
        <div className="relative">
          <input
            ref={ref}
            id={inputId}
            name={name}
            type={inputType}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            disabled={disabled || loading}
            required={required}
            autoComplete={autoComplete}
            autoFocus={autoFocus}
            readOnly={readOnly}
            maxLength={maxLength}
            minLength={minLength}
            className={inputClasses}
            aria-label={getAriaLabel(label, required)}
            aria-describedby={cn(helperId, errorId)}
            aria-invalid={hasError}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            {...props}
          />

          {/* Loading Spinner */}
          {loading && (
            <div className="absolute inset-y-0 right-0 flex items-center pr-3">
              <Loader2 className="h-4 w-4 animate-spin text-gray-400" />
            </div>
          )}

          {/* Clear Button */}
          {!loading && clearable && hasValue && !disabled && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              aria-label="Clear input"
            >
              <X className="h-4 w-4" />
            </button>
          )}

          {/* Password Toggle */}
          {!loading && isPassword && !clearable && (
            <button
              type="button"
              onClick={togglePasswordVisibility}
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          )}

          {/* Error Icon */}
          {!loading && hasError && !clearable && !isPassword && (
            <div className="absolute inset-y-0 right-0 flex items-center pr-3">
              <svg
                className="h-4 w-4 text-red-500"
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
          )}
        </div>

        {/* Helper Text */}
        {helperText && !hasError && (
          <p
            id={helperId}
            className={cn(
              'mt-1 text-sm text-gray-500 dark:text-gray-400',
              disabled && 'opacity-50'
            )}
          >
            {helperText}
          </p>
        )}

        {/* Error Message */}
        {errorMessage && (
          <p
            id={errorId}
            className="mt-1 text-sm text-red-600 dark:text-red-400"
            role="alert"
          >
            {errorMessage}
          </p>
        )}
      </div>
    )
  }
)

InputField.displayName = 'InputField'

export default InputField
