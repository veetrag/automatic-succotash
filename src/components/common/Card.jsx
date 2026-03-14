import React from 'react';

export function Card({ children, elevated = false, className = '', style = {} }) {
  const baseClass = elevated ? 'cardElevated' : 'card';
  return (
    <div className={`${baseClass} ${className}`} style={style}>
      {children}
    </div>
  );
}
