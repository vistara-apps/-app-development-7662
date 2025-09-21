import React, { useState, useEffect } from 'react'
import { Save, Download, Share2, MoreHorizontal } from 'lucide-react'
import { useEssays } from '../context/EssayContext'
import Button from './ui/Button'
import Input from './ui/Input'
import Textarea from './ui/Textarea'
import Tabs from './ui/Tabs'
import OutlineGenerator from './features/OutlineGenerator'
import ParagraphComposer from './features/ParagraphComposer'
import GrammarChecker from './features/GrammarChecker'
import PlagiarismChecker from './features/PlagiarismChecker'

const EssayEditor = ({ essay, onBack }) => {
  const { saveEssay } = useEssays()
  const [currentEssay, setCurrentEssay] = useState(essay)
  const [activeTab, setActiveTab] = useState('outline')
  const [isSaved, setIsSaved] = useState(true)

  useEffect(() => {
    setCurrentEssay(essay)
  }, [essay])

  const updateEssay = (updates) => {
    const updatedEssay = { ...currentEssay, ...updates }
    setCurrentEssay(updatedEssay)
    setIsSaved(false)
  }

  const handleSave = () => {
    saveEssay(currentEssay)
    setIsSaved(true)
  }

  const tabs = [
    { id: 'outline', label: 'Outline' },
    { id: 'compose', label: 'Compose' },
    { id: 'grammar', label: 'Grammar Check' },
    { id: 'plagiarism', label: 'Plagiarism' }
  ]

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8">
        <div className="flex-1 min-w-0 mb-4 sm:mb-0">
          <Input
            value={currentEssay.title}
            onChange={(e) => updateEssay({ title: e.target.value })}
            className="text-3xl font-bold border-none bg-transparent p-0 focus:ring-0 text-text-primary"
            placeholder="Essay Title"
          />
          <Textarea
            value={currentEssay.topic}
            onChange={(e) => updateEssay({ topic: e.target.value })}
            className="mt-2 resize-none border-none bg-transparent p-0 focus:ring-0 text-text-secondary"
            placeholder="Describe your essay topic or paste your prompt here..."
            rows={2}
          />
        </div>
        
        <div className="flex items-center space-x-2">
          <Button 
            onClick={handleSave}
            variant={isSaved ? 'secondary' : 'primary'}
            className="flex items-center space-x-2"
          >
            <Save className="w-4 h-4" />
            <span>{isSaved ? 'Saved' : 'Save'}</span>
          </Button>
          <Button variant="secondary" className="flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Export</span>
          </Button>
          <Button variant="secondary">
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Tab Content */}
      <div className="mt-8">
        {activeTab === 'outline' && (
          <OutlineGenerator 
            essay={currentEssay}
            onUpdateEssay={updateEssay}
          />
        )}
        
        {activeTab === 'compose' && (
          <ParagraphComposer 
            essay={currentEssay}
            onUpdateEssay={updateEssay}
          />
        )}
        
        {activeTab === 'grammar' && (
          <GrammarChecker 
            essay={currentEssay}
            onUpdateEssay={updateEssay}
          />
        )}
        
        {activeTab === 'plagiarism' && (
          <PlagiarismChecker 
            essay={currentEssay}
            onUpdateEssay={updateEssay}
          />
        )}
      </div>
    </div>
  )
}

export default EssayEditor