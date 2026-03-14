import React from 'react';
import SimulationDetailsStep from '../steps/SimulationDetailsStep';
import UploadDocumentsStep from '../steps/UploadDocumentsStep';
import DocumentAnalysisStep from '../steps/DocumentAnalysisStep';
import ExperienceDesignStep from '../steps/ExperienceDesignStep';
import PersonaVoiceStep from '../steps/PersonaVoiceStep';
import AvatarGenerationStep from '../steps/AvatarGenerationStep';
import GenerateExperienceStep from '../steps/GenerateExperienceStep';
import EvaluationCriteriaStep from '../steps/EvaluationCriteriaStep';
import PublishStep from '../steps/PublishStep';
import ResultScreen from '../preview/ResultScreen';

export default function MainWorkspace(props) {
  const { currentStep } = props;

  const renderStep = () => {
    switch(currentStep) {
      case 0: return <SimulationDetailsStep {...props} />;
      case 1: return <UploadDocumentsStep {...props} />;
      case 2: return <DocumentAnalysisStep {...props} />;
      case 3: return <ExperienceDesignStep {...props} />;
      case 4: return <PersonaVoiceStep {...props} />;
      case 5: return <AvatarGenerationStep {...props} />;
      case 6: return <GenerateExperienceStep {...props} />;
      case 7: return <EvaluationCriteriaStep {...props} />;
      case 8: return <PublishStep {...props} />;
      case 9: return <ResultScreen {...props} />;
      default: return <div>Unknown Step</div>;
    }
  };

  return (
    <main className="workspace">
      {renderStep()}

      {currentStep < 9 && (
        <div style={{ marginTop: '40px', display: 'flex', gap: '16px', borderTop: '1px solid var(--border)', paddingTop: '20px', justifyContent: 'flex-end' }}>
          <button className="secondaryButton" onClick={props.prevStep} disabled={currentStep === 0}>Back</button>
          <button className="primaryButton" onClick={props.nextStep}>
            {currentStep === 8 ? 'Publish Experience' : 'Continue'}
          </button>
        </div>
      )}
    </main>
  );
}
