import React from 'react';

export function Button({ 
  children, 
  variant = 'primary', 
  onClick, 
  disabled, 
  className = '',
  style = {}
}) {
  const baseClass = variant === 'primary' ? 'primaryButton' : 'secondaryButton';
  return (
    <button 
      className={`${baseClass} ${className}`}
      onClick={onClick}
      disabled={disabled}
      style={style}
    >
      {children}
    </button>
  );
}
