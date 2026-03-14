import React, { useState } from 'react';
import { SectionHeader } from '../common/SectionHeader';
import { Card } from '../common/Card';
import { CheckCircle2, Edit2, Plus } from 'lucide-react';

export default function DocumentAnalysisStep({ analysisData, setAnalysisData }) {
  
  const renderEditableCard = (title, items, isArray = true) => (
    <Card className="stagger-1 animate-fade-in-up" style={{ marginBottom: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h4 style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-primary)', margin: 0 }}>{title}</h4>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span style={{ fontSize: '12px', background: 'rgba(34, 197, 94, 0.15)', color: 'var(--success)', padding: '4px 8px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <CheckCircle2 size={12} /> High Confidence
          </span>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}><Edit2 size={14} /></button>
        </div>
      </div>
      
      {isArray ? (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {items.map((item, idx) => (
            <span key={idx} style={{ 
              background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', 
              borderRadius: '6px', padding: '6px 12px', fontSize: '13px', color: 'var(--text-secondary)'
            }}>
              {item}
            </span>
          ))}
          <button style={{ 
            background: 'none', border: '1px dashed var(--border)', borderRadius: '6px', 
            padding: '6px 12px', fontSize: '13px', color: 'var(--accent-blue)', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer'
          }}>
            <Plus size={14} /> Add
          </button>
        </div>
      ) : (
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.5', margin: 0 }}>{items}</p>
      )}
    </Card>
  );

  return (
    <div className="animate-fade-in-up">
      <SectionHeader 
        title="AI Document Analysis" 
        description="Review and refine the insights extracted from your uploaded documents."
      />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
        {renderEditableCard("Detected Industry", analysisData.industry)}
        {renderEditableCard("Primary Topic", analysisData.primaryTopic, false)}
        {renderEditableCard("Document Context", analysisData.context, false)}
        {renderEditableCard("Learning Objectives", analysisData.objectives)}
        {renderEditableCard("Detected Skills", analysisData.skills)}
        {renderEditableCard("Characters for Roleplay", analysisData.characters)}
      </div>
    </div>
  );
}
