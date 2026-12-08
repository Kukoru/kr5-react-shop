import React from 'react';

function FormField({ label, name, type = 'text', value, error, onChange, placeholder = '', as = 'input' }) {
  const fieldId = `order-${name}`;
  const errorId = `${fieldId}-error`;

  const commonProps = {
    id: fieldId,
    name,
    value,
    onChange,
    placeholder,
    'aria-invalid': !!error,
    'aria-describedby': error ? errorId : undefined,
    className: `form-field__control ${error ? 'form-field__control--error' : ''}`
  };

  return (
    <div className="form-field">
      <label className="form-field__label" htmlFor={fieldId}>
        {label}
      </label>
      {as === 'textarea' ? (
        <textarea {...commonProps} rows="4"></textarea>
      ) : (
        <input {...commonProps} type={type} />
      )}
      {error && (
        <p className="form-field__error" id={errorId}>
          {error}
        </p>
      )}
    </div>
  );
}

export default FormField;