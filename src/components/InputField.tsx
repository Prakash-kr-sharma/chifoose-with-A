import React from 'react';

interface InputFieldProps {
  type?: 'text' | 'password' | 'email';
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  placeholder?: string;
}

const InputField: React.FC<InputFieldProps> = ({
  type = 'text',
  label,
  value,
  onChange,
  error,
  placeholder,
}) => {
  return (
    <div className="mb-3">
      <label htmlFor={label} className="form-label">
        {label}
      </label>

      <input
        type={type}
        className={`form-control ${error ? 'is-invalid' : ''}`}
        id={label}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required
      />
      {error && <div className="invalid-feedback">{error}</div>}
    </div>
  );
};

export default InputField;
