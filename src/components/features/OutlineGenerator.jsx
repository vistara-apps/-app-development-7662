import React, { useState } from 'react'
import { Wand2, Plus, Trash2, GripVertical } from 'lucide-react'
import Button from '../ui/Button'
import Card from '../ui/Card'
import Input from '../ui/Input'
import Textarea from '../ui/Textarea'
import { generateOutline } from '../../services/aiService'

const OutlineGenerator = ({ essay, onUpdateEssay }) => {
  const [isGenerating, setIsGenerating] = useState(false)
  const [outline, setOutline] = useState(essay.outline || [])

  const handleGenerateOutline = async () => {
    if (!essay.topic.trim()) {
      alert('Please enter an essay topic first')
      return
    }

    setIsGenerating(true)
    try {
      const generatedOutline = await generateOutline(essay.topic)
      setOutline(generatedOutline)
      onUpdateEssay({ outline: generatedOutline })
    } catch (error) {
      console.error('Error generating outline:', error)
      alert('Failed to generate outline. Please try again.')
    }
    setIsGenerating(false)
  }

  const addSection = () => {
    const newSection = {
      id: Date.now().toString(),
      title: '',
      description: '',
      subpoints: []
    }
    const updatedOutline = [...outline, newSection]
    setOutline(updatedOutline)
    onUpdateEssay({ outline: updatedOutline })
  }

  const updateSection = (sectionId, updates) => {
    const updatedOutline = outline.map(section =>
      section.id === sectionId ? { ...section, ...updates } : section
    )
    setOutline(updatedOutline)
    onUpdateEssay({ outline: updatedOutline })
  }

  const deleteSection = (sectionId) => {
    const updatedOutline = outline.filter(section => section.id !== sectionId)
    setOutline(updatedOutline)
    onUpdateEssay({ outline: updatedOutline })
  }

  const addSubpoint = (sectionId) => {
    const updatedOutline = outline.map(section =>
      section.id === sectionId
        ? {
            ...section,
            subpoints: [...(section.subpoints || []), { id: Date.now().toString(), text: '' }]
          }
        : section
    )
    setOutline(updatedOutline)
    onUpdateEssay({ outline: updatedOutline })
  }

  return (
    <div className="space-y-6">
      {/* Generate Outline Section */}
      <Card className="p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
          <div>
            <h3 className="text-xl font-semibold text-text-primary mb-2">AI Outline Generator</h3>
            <p className="text-text-secondary">
              Generate a structured outline based on your essay topic
            </p>
          </div>
          <Button
            onClick={handleGenerateOutline}
            disabled={isGenerating || !essay.topic.trim()}
            className="flex items-center space-x-2 mt-4 sm:mt-0"
          >
            <Wand2 className="w-4 h-4" />
            <span>{isGenerating ? 'Generating...' : 'Generate Outline'}</span>
          </Button>
        </div>
      </Card>

      {/* Outline Sections */}
      <div className="space-y-4">
        {outline.map((section, index) => (
          <Card key={section.id} className="p-6">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 mt-2">
                <GripVertical className="w-5 h-5 text-text-secondary cursor-move" />
              </div>
              
              <div className="flex-1 space-y-4">
                <div className="flex items-center space-x-4">
                  <span className="flex-shrink-0 w-8 h-8 bg-accent/10 text-accent rounded-full flex items-center justify-center text-sm font-medium">
                    {index + 1}
                  </span>
                  <Input
                    value={section.title}
                    onChange={(e) => updateSection(section.id, { title: e.target.value })}
                    placeholder="Section title..."
                    className="flex-1"
                  />
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => deleteSection(section.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                
                <Textarea
                  value={section.description}
                  onChange={(e) => updateSection(section.id, { description: e.target.value })}
                  placeholder="Brief description of this section..."
                  rows={2}
                />
                
                {/* Subpoints */}
                <div className="pl-12 space-y-2">
                  {(section.subpoints || []).map((subpoint, subIndex) => (
                    <div key={subpoint.id} className="flex items-center space-x-2">
                      <span className="text-text-secondary">•</span>
                      <Input
                        value={subpoint.text}
                        onChange={(e) => {
                          const updatedSubpoints = section.subpoints.map(sp =>
                            sp.id === subpoint.id ? { ...sp, text: e.target.value } : sp
                          )
                          updateSection(section.id, { subpoints: updatedSubpoints })
                        }}
                        placeholder="Subpoint..."
                        className="flex-1"
                      />
                    </div>
                  ))}
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => addSubpoint(section.id)}
                    className="flex items-center space-x-1"
                  >
                    <Plus className="w-3 h-3" />
                    <span>Add subpoint</span>
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
        
        <Button
          onClick={addSection}
          variant="secondary"
          className="w-full flex items-center justify-center space-x-2 py-4"
        >
          <Plus className="w-4 h-4" />
          <span>Add Section</span>
        </Button>
      </div>
    </div>
  )
}

export default OutlineGenerator