import React from 'react';

export function SectionHeader({ title, description }) {
  return (
    <div style={{ marginBottom: '32px' }}>
      <h1 style={{ fontSize: '28px', color: 'var(--text-primary)', marginBottom: '8px', letterSpacing: '-0.02em' }}>
        {title}
      </h1>
      {description && (
        <p style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
          {description}
        </p>
      )}
    </div>
  );
}
