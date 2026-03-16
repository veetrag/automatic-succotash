import React from 'react';
import { mockSuggestions } from '../../data/mockSuggestions';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function RightSuggestionsPanel() {
  return (
    <aside className="rightPanel">
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
        <Sparkles size={18} color="var(--primary)" />
        <h3 style={{ fontSize: '16px', fontWeight: '600' }}>AI Suggestions</h3>
      </div>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {mockSuggestions.map((suggestion, index) => (
          <div key={index} className="card" style={{ 
            padding: '16px 18px', 
            borderRadius: '18px',
            border: '1px solid var(--border)',
            background: '#FFFFFF',
            boxShadow: '0 2px 8px rgba(15, 23, 42, 0.03)',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px'
          }}>
            <p style={{ fontSize: '13px', lineHeight: '1.4', color: 'var(--text-primary)', margin: 0 }}>
              {suggestion}
            </p>
            <div style={{
              width: '20px', height: '20px', borderRadius: '50%', background: 'var(--bg-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <ArrowRight size={12} color="var(--text-secondary)" />
            </div>
          </div>
        ))}
      </div>
      
      <div style={{ marginTop: '32px', padding: '16px', background: '#FFFFFF', border: '1px dashed var(--border)', borderRadius: '14px', textAlign: 'center' }}>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: 0 }}>
          AI suggestions for improving this analysis.
        </p>
      </div>
    </aside>
  );
}
