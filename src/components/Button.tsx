import React from 'react';

interface ButtonProps {
  color?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'light' | 'dark';
  name: string; 
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  color = 'primary',
  name,
  onClick,
  type = 'button',
  className = '',
  disabled = false,
}) => {
  const buttonClass = `btn btn-${color} ${className} ${disabled ? 'disabled' : ''}`;

  return (
    <button type={type} className={buttonClass} onClick={onClick} disabled={disabled}>
      {name}
    </button>
  );
};

export default Button;
