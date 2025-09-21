import React, { useState } from 'react'
import { Wand2, Copy, RefreshCw } from 'lucide-react'
import Button from '../ui/Button'
import Card from '../ui/Card'
import Textarea from '../ui/Textarea'
import { generateParagraph } from '../../services/aiService'

const ParagraphComposer = ({ essay, onUpdateEssay }) => {
  const [selectedSection, setSelectedSection] = useState(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedParagraph, setGeneratedParagraph] = useState('')
  const [content, setContent] = useState(essay.content || [])

  const handleGenerateParagraph = async (section) => {
    setIsGenerating(true)
    setSelectedSection(section)
    
    try {
      const paragraph = await generateParagraph(section.title, section.description, essay.topic)
      setGeneratedParagraph(paragraph)
    } catch (error) {
      console.error('Error generating paragraph:', error)
      alert('Failed to generate paragraph. Please try again.')
    }
    setIsGenerating(false)
  }

  const acceptParagraph = () => {
    const updatedContent = [...content]
    const existingIndex = updatedContent.findIndex(c => c.sectionId === selectedSection.id)
    
    if (existingIndex >= 0) {
      updatedContent[existingIndex].text = generatedParagraph
    } else {
      updatedContent.push({
        id: Date.now().toString(),
        sectionId: selectedSection.id,
        text: generatedParagraph
      })
    }
    
    setContent(updatedContent)
    onUpdateEssay({ content: updatedContent })
    setGeneratedParagraph('')
    setSelectedSection(null)
  }

  const updateParagraphContent = (sectionId, text) => {
    const updatedContent = [...content]
    const existingIndex = updatedContent.findIndex(c => c.sectionId === sectionId)
    
    if (existingIndex >= 0) {
      updatedContent[existingIndex].text = text
    } else {
      updatedContent.push({
        id: Date.now().toString(),
        sectionId,
        text
      })
    }
    
    setContent(updatedContent)
    onUpdateEssay({ content: updatedContent })
  }

  const getSectionContent = (sectionId) => {
    const sectionContent = content.find(c => c.sectionId === sectionId)
    return sectionContent?.text || ''
  }

  if (!essay.outline || essay.outline.length === 0) {
    return (
      <Card className="p-8 text-center">
        <h3 className="text-lg font-medium text-text-primary mb-2">No Outline Available</h3>
        <p className="text-text-secondary mb-4">
          Please create an outline first before composing paragraphs
        </p>
        <Button onClick={() => {}}>Go to Outline</Button>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="text-xl font-semibold text-text-primary mb-2">Paragraph Composer</h3>
        <p className="text-text-secondary">
          Generate AI-powered paragraphs for each section of your outline
        </p>
      </Card>

      {/* Generated Paragraph Modal */}
      {generatedParagraph && (
        <Card className="p-6 border-accent/20 bg-accent/5">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-medium text-text-primary">Generated Paragraph</h4>
            <div className="flex items-center space-x-2">
              <Button 
                variant="secondary" 
                size="sm"
                onClick={() => handleGenerateParagraph(selectedSection)}
                disabled={isGenerating}
              >
                <RefreshCw className="w-4 h-4" />
              </Button>
              <Button 
                variant="secondary" 
                size="sm"
                onClick={() => navigator.clipboard.writeText(generatedParagraph)}
              >
                <Copy className="w-4 h-4" />
              </Button>
            </div>
          </div>
          
          <div className="bg-white p-4 rounded-md border mb-4">
            <p className="text-text-primary leading-relaxed">{generatedParagraph}</p>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button onClick={acceptParagraph}>Accept & Add to Essay</Button>
            <Button 
              variant="secondary" 
              onClick={() => {
                setGeneratedParagraph('')
                setSelectedSection(null)
              }}
            >
              Cancel
            </Button>
          </div>
        </Card>
      )}

      {/* Outline Sections */}
      <div className="space-y-4">
        {essay.outline.map((section, index) => (
          <Card key={section.id} className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <span className="w-8 h-8 bg-accent/10 text-accent rounded-full flex items-center justify-center text-sm font-medium">
                  {index + 1}
                </span>
                <div>
                  <h4 className="font-medium text-text-primary">{section.title}</h4>
                  <p className="text-sm text-text-secondary">{section.description}</p>
                </div>
              </div>
              
              <Button
                onClick={() => handleGenerateParagraph(section)}
                disabled={isGenerating}
                className="flex items-center space-x-2"
              >
                <Wand2 className="w-4 h-4" />
                <span>{isGenerating && selectedSection?.id === section.id ? 'Generating...' : 'Generate'}</span>
              </Button>
            </div>
            
            <Textarea
              value={getSectionContent(section.id)}
              onChange={(e) => updateParagraphContent(section.id, e.target.value)}
              placeholder="Write your paragraph here or use AI generation..."
              rows={6}
              className="w-full"
            />
          </Card>
        ))}
      </div>
    </div>
  )
}

export default ParagraphComposer