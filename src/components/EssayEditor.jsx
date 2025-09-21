import React, { useState } from 'react';
import { useEssay } from '../contexts/EssayContext';
import { useAuth } from '../contexts/AuthContext';
import { 
  ArrowLeft, 
  FileText, 
  PenTool, 
  CheckCircle, 
  Shield,
  Lightbulb,
  Plus,
  Trash2,
  Save,
  Download
} from 'lucide-react';
import Button from './ui/Button';
import Card from './ui/Card';
import Tabs from './ui/Tabs';
import OutlineGenerator from './features/OutlineGenerator';
import ParagraphComposer from './features/ParagraphComposer';
import GrammarChecker from './features/GrammarChecker';
import PlagiarismChecker from './features/PlagiarismChecker';

export default function EssayEditor() {
  const { user } = useAuth();
  const { currentEssay, setCurrentEssay, updateEssay } = useEssay();
  const [activeTab, setActiveTab] = useState('outline');

  const tabs = [
    { id: 'outline', label: 'Outline', icon: Lightbulb },
    { id: 'compose', label: 'Compose', icon: PenTool },
    { id: 'grammar', label: 'Grammar', icon: CheckCircle },
    { id: 'plagiarism', label: 'Plagiarism', icon: Shield },
  ];

  const handleBack = () => {
    setCurrentEssay(null);
  };

  const handleSave = () => {
    // Auto-save is handled by individual components
    alert('Essay saved successfully!');
  };

  const handleExport = () => {
    const content = currentEssay.finalContent || 'No content to export';
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentEssay.title}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'outline':
        return <OutlineGenerator />;
      case 'compose':
        return <ParagraphComposer />;
      case 'grammar':
        return <GrammarChecker />;
      case 'plagiarism':
        return <PlagiarismChecker />;
      default:
        return null;
    }
  };

  const isFeatureAvailable = (feature) => {
    if (user?.subscriptionTier === 'pro') return true;
    if (user?.subscriptionTier === 'basic') {
      return ['outline', 'compose', 'grammar'].includes(feature);
    }
    return feature === 'outline'; // Free tier
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            onClick={handleBack}
            className="p-2"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-text-primary">{currentEssay.title}</h1>
            <p className="text-text-secondary text-sm mt-1">{currentEssay.topic}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 mt-4 sm:mt-0">
          <Button variant="outline" onClick={handleSave}>
            <Save className="w-4 h-4 mr-2" />
            Save
          </Button>
          <Button variant="outline" onClick={handleExport}>
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6">
        <Tabs
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          isFeatureAvailable={isFeatureAvailable}
          userTier={user?.subscriptionTier}
        />
      </div>

      {/* Tab Content */}
      <div className="min-h-[600px]">
        {renderTabContent()}
      </div>
    </div>
  );
}