import React, { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import TopPipelineBar from './components/layout/TopPipelineBar';
import RightSuggestionsPanel from './components/layout/RightSuggestionsPanel';
import MainWorkspace from './components/layout/MainWorkspace';

import { useStepNavigation } from './hooks/useStepNavigation';
import { mockAnalysis } from './data/mockAnalysis';
import { defaultPersona } from './data/mockAvatars';
import { defaultCriteria } from './data/mockCriteria';
import { defaultFlow } from './data/mockFlow';

export default function AppLayout() {
  const { currentStep, nextStep, prevStep, goToStep } = useStepNavigation(0);

  // Global State
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [analysisData, setAnalysisData] = useState(mockAnalysis);
  const [learningFlow, setLearningFlow] = useState(defaultFlow);
  const [personaConfig, setPersonaConfig] = useState(defaultPersona);
  const [selectedAvatar, setSelectedAvatar] = useState(null);
  const [generationComplete, setGenerationComplete] = useState(false);
  const [criteria, setCriteria] = useState(defaultCriteria);
  const [publishTarget, setPublishTarget] = useState("");

  const stateProps = {
    currentStep, nextStep, prevStep, goToStep,
    uploadedFiles, setUploadedFiles,
    analysisData, setAnalysisData,
    learningFlow, setLearningFlow,
    personaConfig, setPersonaConfig,
    selectedAvatar, setSelectedAvatar,
    generationComplete, setGenerationComplete,
    criteria, setCriteria,
    publishTarget, setPublishTarget
  };

  return (
    <div className="appShell">
      <Sidebar />
      <div className="mainArea">
        <TopPipelineBar currentStep={currentStep} />
        <MainWorkspace {...stateProps} />
      </div>
      <RightSuggestionsPanel />
    </div>
  );
}
