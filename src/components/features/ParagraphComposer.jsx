import React, { useState } from 'react';
import { useEssay } from '../../contexts/EssayContext';
import { useAuth } from '../../contexts/AuthContext';
import { PenTool, Wand2, Copy, Save } from 'lucide-react';
import Button from '../ui/Button';
import Card from '../ui/Card';
import Textarea from '../ui/Textarea';

export default function ParagraphComposer() {
  const { user } = useAuth();
  const { currentEssay, updateEssay } = useEssay();
  const [selectedPoint, setSelectedPoint] = useState('');
  const [additionalPrompt, setAdditionalPrompt] = useState('');
  const [generatedParagraph, setGeneratedParagraph] = useState('');
  const [generating, setGenerating] = useState(false);

  const outlinePoints = currentEssay.outlineStructure 
    ? Object.entries(currentEssay.outlineStructure).flatMap(([section, data]) =>
        data.points.map(point => ({ section, point }))
      )
    : [];

  const generateParagraph = async () => {
    if (!selectedPoint) return;
    
    setGenerating(true);
    
    // Simulate AI paragraph generation
    setTimeout(() => {
      const mockParagraph = `This is a well-structured paragraph about "${selectedPoint}". The AI has crafted compelling content that supports your essay's main argument. This paragraph includes relevant examples, clear explanations, and smooth transitions that will enhance the overall flow of your essay. The content is tailored to your specific topic and maintains an appropriate academic tone throughout.

${additionalPrompt ? `Additionally, as requested: ${additionalPrompt}` : ''}

This generated content serves as a strong foundation that you can further customize and refine to match your personal writing style and specific requirements.`;
      
      setGeneratedParagraph(mockParagraph);
      setGenerating(false);
    }, 2000);
  };

  const saveParagraph = () => {
    if (!generatedParagraph || !selectedPoint) return;
    
    const updatedDraftContent = {
      ...currentEssay.draftContent,
      [selectedPoint]: generatedParagraph
    };
    
    updateEssay(currentEssay.essayId, { draftContent: updatedDraftContent });
    alert('Paragraph saved to draft!');
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedParagraph);
    alert('Paragraph copied to clipboard!');
  };

  const canGenerate = user?.subscriptionTier !== 'free';

  return (
    <div className="space-y-6">
      {/* Generator Section */}
      <Card>
        <div className="p-6">
          <div className="flex items-center space-x-3 mb-4">
            <PenTool className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-semibold text-text-primary">Paragraph Composer</h2>
          </div>
          
          <p className="text-text-secondary mb-6">
            Select an outline point and generate a well-structured paragraph with AI assistance.
          </p>

          {!canGenerate && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4 mb-6">
              <p className="text-yellow-800 text-sm">
                Paragraph composition is available for Basic and Pro subscribers. 
                <button className="text-primary underline ml-1">Upgrade now</button>
              </p>
            </div>
          )}

          <div className="space-y-4">
            {/* Outline Point Selection */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Select Outline Point
              </label>
              {outlinePoints.length > 0 ? (
                <select
                  value={selectedPoint}
                  onChange={(e) => setSelectedPoint(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  disabled={!canGenerate}
                >
                  <option value="">Choose a point from your outline...</option>
                  {outlinePoints.map((item, index) => (
                    <option key={index} value={item.point}>
                      {item.section}: {item.point}
                    </option>
                  ))}
                </select>
              ) : (
                <p className="text-text-secondary italic">
                  Generate an outline first to see available points.
                </p>
              )}
            </div>

            {/* Additional Prompt */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Additional Instructions (Optional)
              </label>
              <Textarea
                value={additionalPrompt}
                onChange={(e) => setAdditionalPrompt(e.target.value)}
                placeholder="Add specific requirements, tone, or examples you'd like included..."
                rows={3}
                disabled={!canGenerate}
              />
            </div>

            {/* Generate Button */}
            <Button
              onClick={generateParagraph}
              disabled={!selectedPoint || generating || !canGenerate}
              className="w-full sm:w-auto"
            >
              <Wand2 className="w-4 h-4 mr-2" />
              {generating ? 'Generating...' : 'Generate Paragraph'}
            </Button>
          </div>
        </div>
      </Card>

      {/* Generated Paragraph */}
      {generatedParagraph && (
        <Card>
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-text-primary">Generated Paragraph</h3>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm" onClick={copyToClipboard}>
                  <Copy className="w-4 h-4 mr-2" />
                  Copy
                </Button>
                <Button size="sm" onClick={saveParagraph}>
                  <Save className="w-4 h-4 mr-2" />
                  Save to Draft
                </Button>
              </div>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-text-primary leading-relaxed whitespace-pre-line">
                {generatedParagraph}
              </p>
            </div>
            
            <div className="mt-4 p-4 bg-blue-50 rounded-lg">
              <p className="text-blue-800 text-sm">
                <strong>Tip:</strong> Review and edit this generated content to match your personal writing style 
                and ensure it flows well with the rest of your essay.
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Saved Paragraphs */}
      {currentEssay.draftContent && Object.keys(currentEssay.draftContent).length > 0 && (
        <Card>
          <div className="p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Draft Paragraphs</h3>
            <div className="space-y-4">
              {Object.entries(currentEssay.draftContent).map(([point, content]) => (
                <div key={point} className="border-l-4 border-primary pl-4">
                  <h4 className="font-medium text-text-primary mb-2">{point}</h4>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {content.substring(0, 200)}...
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}