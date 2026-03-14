import React from 'react';
import { mockSuggestions } from '../../data/mockSuggestions';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function RightSuggestionsPanel() {
  return (
    <aside className="rightPanel">
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
        <Sparkles size={18} color="var(--accent-violet)" />
        <h3 style={{ fontSize: '16px', fontWeight: '600' }}>AI Suggestions</h3>
      </div>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {mockSuggestions.map((suggestion, index) => (
          <div key={index} className="card" style={{ 
            padding: '12px 16px', 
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
              width: '24px', height: '24px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <ArrowRight size={14} color="var(--text-secondary)" />
            </div>
          </div>
        ))}
      </div>
      
      <div style={{ marginTop: '32px', padding: '16px', background: 'rgba(139, 92, 246, 0.05)', border: '1px solid rgba(139, 92, 246, 0.2)', borderRadius: 'var(--radius-md)' }}>
        <p style={{ fontSize: '12px', color: 'var(--accent-violet)', fontWeight: '500', margin: 0, textAlign: 'center' }}>
          Suggestions update contextually based on your current step.
        </p>
      </div>
    </aside>
  );
}
