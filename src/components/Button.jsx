import React from 'react';

const Button = ({ 
  type = 'button', 
  children, 
  onClick, 
  variant = 'primary', 
  fullWidth = false 
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`btn btn-${variant} ${fullWidth ? 'btn-full' : ''}`}
    >
      {children}
    </button>
  );
};

export default Button;