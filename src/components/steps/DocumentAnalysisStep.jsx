import React, { useState } from 'react';
import { SectionHeader } from '../common/SectionHeader';
import { Card } from '../common/Card';
import { CheckCircle2, Edit2, Plus, AlertCircle, HelpCircle } from 'lucide-react';

export default function DocumentAnalysisStep({ analysisData, setAnalysisData }) {
  
  const getBadgeConfig = (title) => {
    switch (title) {
      case "Detected Industry":
      case "Detected Skills":
        return { label: "High confidence", className: "badgeSuccess", icon: <CheckCircle2 size={12} /> };
      case "Primary Topic":
        return { label: "Strong match", className: "badgeSuccess", icon: <CheckCircle2 size={12} /> };
      case "Learning Objectives":
        return { label: "Medium confidence", className: "badgeWarning", icon: <AlertCircle size={12} /> };
      case "Characters for Roleplay":
        return { label: "Needs review", className: "badgeWarning", icon: <AlertCircle size={12} /> };
      case "Document Context":
        return { label: "AI suggested", className: "badgeNeutral", icon: <HelpCircle size={12} /> };
      default:
        return { label: "Inferred from content", className: "badgeNeutral", icon: <HelpCircle size={12} /> };
    }
  };

  const renderEditableCard = (title, items, isArray = true) => {
    const badge = getBadgeConfig(title);
    
    return (
      <Card className="stagger-1 animate-fade-in-up" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h4 style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-primary)', margin: 0 }}>{title}</h4>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <span className={badge.className} style={{ fontSize: '12px', padding: '4px 8px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>
              {badge.icon} {badge.label}
            </span>
            <button style={{ width: '28px', height: '28px', background: 'none', border: 'none', cursor: 'pointer', color: '#6B7280', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Edit2 size={14} /></button>
          </div>
        </div>
        
        {isArray ? (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {items.map((item, idx) => (
              <span key={idx} style={{ 
                height: '34px', padding: '0 12px', background: '#F3F6F8', border: '1px solid #D9E4EA', color: '#374151', borderRadius: '10px', display: 'inline-flex', alignItems: 'center', fontSize: '13px'
              }}>
                {item}
              </span>
            ))}
            <button style={{ 
              height: '34px', padding: '0 12px', background: '#FFFFFF', border: '1px dashed #f9aec9', color: '#d22d75', borderRadius: '10px', display: 'inline-flex', alignItems: 'center', gap: '4px', cursor: 'pointer', fontSize: '13px'
            }}>
              <Plus size={14} /> Add
            </button>
          </div>
        ) : (
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.5', margin: 0 }}>{items}</p>
        )}
      </Card>
    );
  };

  return (
    <div className="animate-fade-in-up">
      <SectionHeader 
        title="AI Document Analysis" 
        description="Review and refine the insights extracted from your uploaded documents."
      />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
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
