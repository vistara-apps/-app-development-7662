import React, { useState } from 'react';
import { useEssay } from '../../contexts/EssayContext';
import { useAuth } from '../../contexts/AuthContext';
import { CheckCircle, AlertTriangle, Info, Lightbulb } from 'lucide-react';
import Button from '../ui/Button';
import Card from '../ui/Card';
import Textarea from '../ui/Textarea';

export default function GrammarChecker() {
  const { user } = useAuth();
  const { currentEssay, updateEssay } = useEssay();
  const [textToCheck, setTextToCheck] = useState('');
  const [analysisResults, setAnalysisResults] = useState(null);
  const [checking, setChecking] = useState(false);

  const runAnalysis = async () => {
    if (!textToCheck.trim()) return;
    
    setChecking(true);
    
    // Simulate AI grammar and style analysis
    setTimeout(() => {
      const mockResults = {
        errors: [
          {
            type: 'grammar',
            severity: 'error',
            message: 'Subject-verb disagreement detected',
            suggestion: 'Change "was" to "were"',
            position: { start: 45, end: 48 }
          },
          {
            type: 'style',
            severity: 'warning',
            message: 'Passive voice detected',
            suggestion: 'Consider using active voice for stronger impact',
            position: { start: 120, end: 135 }
          }
        ],
        suggestions: [
          {
            type: 'clarity',
            message: 'This sentence could be clearer',
            suggestion: 'Consider breaking this long sentence into two shorter ones',
            position: { start: 200, end: 280 }
          },
          {
            type: 'conciseness',
            message: 'Wordy phrase detected',
            suggestion: 'Replace "in order to" with "to"',
            position: { start: 300, end: 311 }
          }
        ],
        metrics: {
          readabilityScore: 7.2,
          toneAnalysis: 'Academic, formal',
          wordCount: textToCheck.split(' ').length,
          sentenceCount: textToCheck.split('.').length - 1
        }
      };
      
      setAnalysisResults(mockResults);
      setChecking(false);
    }, 2000);
  };

  const applySuggestion = (suggestion) => {
    // In a real implementation, this would apply the suggestion to the text
    alert(`Applied suggestion: ${suggestion.suggestion}`);
  };

  const canCheck = user?.subscriptionTier !== 'free';

  return (
    <div className="space-y-6">
      {/* Input Section */}
      <Card>
        <div className="p-6">
          <div className="flex items-center space-x-3 mb-4">
            <CheckCircle className="w-6 h-6 text-green-500" />
            <h2 className="text-xl font-semibold text-text-primary">Grammar & Style Checker</h2>
          </div>
          
          <p className="text-text-secondary mb-6">
            Paste your text below to analyze grammar, style, tone, and clarity.
          </p>

          {!canCheck && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4 mb-6">
              <p className="text-yellow-800 text-sm">
                Advanced grammar and style checking is available for Basic and Pro subscribers. 
                <button className="text-primary underline ml-1">Upgrade now</button>
              </p>
            </div>
          )}

          <div className="space-y-4">
            <Textarea
              value={textToCheck}
              onChange={(e) => setTextToCheck(e.target.value)}
              placeholder="Paste your essay text here for analysis..."
              rows={8}
              disabled={!canCheck}
            />
            
            <div className="flex justify-between items-center">
              <div className="text-sm text-text-secondary">
                {textToCheck.length} characters, {textToCheck.split(' ').filter(w => w).length} words
              </div>
              <Button
                onClick={runAnalysis}
                disabled={!textToCheck.trim() || checking || !canCheck}
              >
                {checking ? 'Analyzing...' : 'Check Grammar & Style'}
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Analysis Results */}
      {analysisResults && (
        <div className="space-y-6">
          {/* Metrics Overview */}
          <Card>
            <div className="p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4">Analysis Overview</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{analysisResults.metrics.readabilityScore}</div>
                  <div className="text-sm text-text-secondary">Readability Score</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent">{analysisResults.metrics.wordCount}</div>
                  <div className="text-sm text-text-secondary">Words</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-500">{analysisResults.metrics.sentenceCount}</div>
                  <div className="text-sm text-text-secondary">Sentences</div>
                </div>
                <div className="text-center">
                  <div className="text-sm font-medium text-text-primary">{analysisResults.metrics.toneAnalysis}</div>
                  <div className="text-sm text-text-secondary">Tone</div>
                </div>
              </div>
            </div>
          </Card>

          {/* Errors */}
          {analysisResults.errors.length > 0 && (
            <Card>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
                  <AlertTriangle className="w-5 h-5 text-red-500 mr-2" />
                  Grammar & Style Issues ({analysisResults.errors.length})
                </h3>
                <div className="space-y-3">
                  {analysisResults.errors.map((error, index) => (
                    <div key={index} className="border-l-4 border-red-400 pl-4 py-2">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-medium text-text-primary">{error.message}</p>
                          <p className="text-sm text-text-secondary mt-1">{error.suggestion}</p>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => applySuggestion(error)}
                        >
                          Apply Fix
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          )}

          {/* Suggestions */}
          {analysisResults.suggestions.length > 0 && (
            <Card>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
                  <Lightbulb className="w-5 h-5 text-yellow-500 mr-2" />
                  Improvement Suggestions ({analysisResults.suggestions.length})
                </h3>
                <div className="space-y-3">
                  {analysisResults.suggestions.map((suggestion, index) => (
                    <div key={index} className="border-l-4 border-yellow-400 pl-4 py-2">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-medium text-text-primary">{suggestion.message}</p>
                          <p className="text-sm text-text-secondary mt-1">{suggestion.suggestion}</p>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => applySuggestion(suggestion)}
                        >
                          Apply
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          )}

          {/* Tips */}
          <Card>
            <div className="p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
                <Info className="w-5 h-5 text-blue-500 mr-2" />
                Writing Tips
              </h3>
              <div className="space-y-2 text-sm text-text-secondary">
                <p>• Consider varying your sentence length for better flow</p>
                <p>• Use transitional phrases to connect ideas between paragraphs</p>
                <p>• Maintain consistent verb tense throughout your essay</p>
                <p>• Replace weak verbs with stronger, more specific alternatives</p>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}