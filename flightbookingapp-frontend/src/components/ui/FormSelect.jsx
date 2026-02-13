import React from 'react';

const FormSelect = ({ 
  label, 
  options = [], 
  register, 
  error, 
  className = '',
  placeholder = 'Select an option',
  ...props 
}) => {
  return (
    <div className={className}>
      {label && (
        <label className="block text-sm font-semibold text-neutral-700 mb-2">
          {label}
        </label>
      )}
      <select
        className={`input ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}`}
        {...register}
        {...props}
      >
        <option value="">{placeholder}</option>
        {options.map((option, index) => (
          <option key={index} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <p className="mt-1 text-sm text-red-600 animate-fade-in">{error.message}</p>
      )}
    </div>
  );
};

export default FormSelect;