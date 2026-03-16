import React from 'react';

export function SectionHeader({ title, description, subtitle = "AI Experience Generation" }) {
  return (
    <div style={{ marginBottom: '28px' }}>
      {subtitle && (
        <span style={{ fontSize: '12px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>
          {subtitle}
        </span>
      )}
      <h1 style={{ fontSize: '32px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '10px', letterSpacing: '-0.02em' }}>
        {title}
      </h1>
      {description && (
        <p style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: '1.5', maxWidth: '600px' }}>
          {description}
        </p>
      )}
    </div>
  );
}
