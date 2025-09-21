import React, { useState } from 'react';
import { useEssay } from '../../contexts/EssayContext';
import { useAuth } from '../../contexts/AuthContext';
import { Lightbulb, Plus, Trash2, Edit2, Save, X } from 'lucide-react';
import Button from '../ui/Button';
import Card from '../ui/Card';
import Input from '../ui/Input';
import Textarea from '../ui/Textarea';

export default function OutlineGenerator() {
  const { user } = useAuth();
  const { currentEssay, updateEssay } = useEssay();
  const [generating, setGenerating] = useState(false);
  const [editingPoint, setEditingPoint] = useState(null);
  const [newPointText, setNewPointText] = useState('');

  const generateOutline = async () => {
    setGenerating(true);
    
    // Simulate AI outline generation
    setTimeout(() => {
      const mockOutline = {
        introduction: {
          title: "Introduction",
          points: [
            "Hook: Engaging opening statement",
            "Background information",
            "Thesis statement"
          ]
        },
        body: {
          title: "Body Paragraphs",
          points: [
            "Main Point 1: Supporting argument with evidence",
            "Main Point 2: Additional supporting argument",
            "Main Point 3: Counter-argument and rebuttal"
          ]
        },
        conclusion: {
          title: "Conclusion",
          points: [
            "Restate thesis",
            "Summarize main points",
            "Call to action or final thought"
          ]
        }
      };
      
      updateEssay(currentEssay.essayId, { outlineStructure: mockOutline });
      setGenerating(false);
    }, 2000);
  };

  const addPoint = (section) => {
    if (!newPointText.trim()) return;
    
    const updatedOutline = { ...currentEssay.outlineStructure };
    updatedOutline[section].points.push(newPointText.trim());
    updateEssay(currentEssay.essayId, { outlineStructure: updatedOutline });
    setNewPointText('');
  };

  const editPoint = (section, index, newText) => {
    const updatedOutline = { ...currentEssay.outlineStructure };
    updatedOutline[section].points[index] = newText;
    updateEssay(currentEssay.essayId, { outlineStructure: updatedOutline });
    setEditingPoint(null);
  };

  const deletePoint = (section, index) => {
    const updatedOutline = { ...currentEssay.outlineStructure };
    updatedOutline[section].points.splice(index, 1);
    updateEssay(currentEssay.essayId, { outlineStructure: updatedOutline });
  };

  const canGenerate = user?.subscriptionTier !== 'free' || !currentEssay.outlineStructure;

  return (
    <div className="space-y-6">
      {/* Generate Section */}
      <Card>
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <Lightbulb className="w-6 h-6 text-accent" />
              <h2 className="text-xl font-semibold text-text-primary">AI Outline Generator</h2>
            </div>
            {!currentEssay.outlineStructure && (
              <Button
                onClick={generateOutline}
                disabled={generating || !canGenerate}
              >
                {generating ? 'Generating...' : 'Generate Outline'}
              </Button>
            )}
          </div>
          
          <p className="text-text-secondary mb-4">
            Generate a structured outline for your essay topic: "{currentEssay.topic}"
          </p>
          
          {!canGenerate && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4">
              <p className="text-yellow-800 text-sm">
                Free users get one outline generation per essay. Upgrade to Basic or Pro for unlimited generations.
              </p>
            </div>
          )}
        </div>
      </Card>

      {/* Outline Display */}
      {currentEssay.outlineStructure && (
        <div className="space-y-4">
          {Object.entries(currentEssay.outlineStructure).map(([section, data]) => (
            <Card key={section}>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-text-primary mb-4 capitalize">
                  {data.title}
                </h3>
                
                <div className="space-y-3">
                  {data.points.map((point, index) => (
                    <div key={index} className="flex items-start space-x-3 group">
                      <div className="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-medium mt-0.5">
                        {index + 1}
                      </div>
                      
                      {editingPoint === `${section}-${index}` ? (
                        <div className="flex-1 flex items-center space-x-2">
                          <Input
                            defaultValue={point}
                            onKeyPress={(e) => {
                              if (e.key === 'Enter') {
                                editPoint(section, index, e.target.value);
                              }
                            }}
                            className="flex-1"
                          />
                          <Button
                            size="sm"
                            onClick={(e) => {
                              const input = e.target.closest('div').querySelector('input');
                              editPoint(section, index, input.value);
                            }}
                          >
                            <Save className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setEditingPoint(null)}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      ) : (
                        <div className="flex-1 flex items-center justify-between">
                          <p className="text-text-primary">{point}</p>
                          <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center space-x-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setEditingPoint(`${section}-${index}`)}
                            >
                              <Edit2 className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => deletePoint(section, index)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                  
                  {/* Add new point */}
                  <div className="flex items-center space-x-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-gray-200 text-gray-600 rounded-full flex items-center justify-center">
                      <Plus className="w-4 h-4" />
                    </div>
                    <div className="flex-1 flex items-center space-x-2">
                      <Input
                        placeholder="Add new point..."
                        value={newPointText}
                        onChange={(e) => setNewPointText(e.target.value)}
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            addPoint(section);
                          }
                        }}
                      />
                      <Button
                        size="sm"
                        onClick={() => addPoint(section)}
                        disabled={!newPointText.trim()}
                      >
                        Add
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}