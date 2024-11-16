import React from 'react';

interface LabelProps {
  text: string;
  htmlFor: string;
  className?: string;
  required?: boolean;
  color?: string;
}

const Label: React.FC<LabelProps> = ({
  text,
  htmlFor,
  className = '',
  required = false,
  color = 'text-dark',
}) => {
  return (
    <label
      htmlFor={htmlFor}
      className={`form-label ${color} ${className}`}
    >
      {text} {required && <span className="text-danger">*</span>}
    </label>
  );
};

export default Label;
