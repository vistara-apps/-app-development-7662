import React, { useState } from 'react'
import { CheckCircle, AlertCircle, Zap } from 'lucide-react'
import Button from '../ui/Button'
import Card from '../ui/Card'
import Textarea from '../ui/Textarea'
import { checkGrammar } from '../../services/aiService'

const GrammarChecker = ({ essay, onUpdateEssay }) => {
  const [isChecking, setIsChecking] = useState(false)
  const [suggestions, setSuggestions] = useState([])
  const [checkedText, setCheckedText] = useState('')

  const getEssayText = () => {
    if (!essay.content || essay.content.length === 0) return ''
    return essay.content.map(section => section.text).join('\n\n')
  }

  const handleGrammarCheck = async () => {
    const text = getEssayText()
    if (!text.trim()) {
      alert('No content to check. Please write some content first.')
      return
    }

    setIsChecking(true)
    setCheckedText(text)
    
    try {
      const grammarSuggestions = await checkGrammar(text)
      setSuggestions(grammarSuggestions)
    } catch (error) {
      console.error('Error checking grammar:', error)
      alert('Failed to check grammar. Please try again.')
    }
    setIsChecking(false)
  }

  const applySuggestion = (suggestion) => {
    // In a real implementation, this would update the specific part of the text
    console.log('Applying suggestion:', suggestion)
    // Remove the suggestion from the list
    setSuggestions(suggestions.filter(s => s.id !== suggestion.id))
  }

  const dismissSuggestion = (suggestionId) => {
    setSuggestions(suggestions.filter(s => s.id !== suggestionId))
  }

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between">
          <div className="mb-4 sm:mb-0">
            <h3 className="text-xl font-semibold text-text-primary mb-2">Grammar & Style Checker</h3>
            <p className="text-text-secondary">
              AI-powered analysis for grammar, style, tone, and clarity
            </p>
          </div>
          <Button
            onClick={handleGrammarCheck}
            disabled={isChecking || !getEssayText().trim()}
            className="flex items-center space-x-2"
          >
            <Zap className="w-4 h-4" />
            <span>{isChecking ? 'Checking...' : 'Check Grammar'}</span>
          </Button>
        </div>
      </Card>

      {/* Results */}
      {checkedText && (
        <Card className="p-6">
          <h4 className="font-medium text-text-primary mb-4">Analysis Results</h4>
          
          {suggestions.length === 0 && !isChecking ? (
            <div className="flex items-center space-x-2 text-green-600">
              <CheckCircle className="w-5 h-5" />
              <span>Great! No grammar issues found.</span>
            </div>
          ) : (
            <div className="space-y-4">
              {suggestions.map((suggestion) => (
                <div key={suggestion.id} className="border border-orange-200 rounded-lg p-4 bg-orange-50">
                  <div className="flex items-start space-x-3">
                    <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="text-sm font-medium text-orange-800 bg-orange-200 px-2 py-1 rounded">
                          {suggestion.type}
                        </span>
                        <span className="text-sm text-orange-700">
                          {suggestion.severity}
                        </span>
                      </div>
                      
                      <p className="text-text-primary mb-2">{suggestion.message}</p>
                      
                      {suggestion.original && (
                        <div className="bg-white p-3 rounded border mb-2">
                          <p className="text-sm text-text-secondary mb-1">Original:</p>
                          <p className="text-red-600 line-through">{suggestion.original}</p>
                          <p className="text-sm text-text-secondary mb-1 mt-2">Suggested:</p>
                          <p className="text-green-600">{suggestion.suggested}</p>
                        </div>
                      )}
                      
                      <div className="flex items-center space-x-2 mt-3">
                        <Button 
                          size="sm" 
                          onClick={() => applySuggestion(suggestion)}
                        >
                          Apply Fix
                        </Button>
                        <Button 
                          variant="secondary" 
                          size="sm"
                          onClick={() => dismissSuggestion(suggestion.id)}
                        >
                          Dismiss
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      )}

      {/* Writing Statistics */}
      {checkedText && (
        <Card className="p-6">
          <h4 className="font-medium text-text-primary mb-4">Writing Statistics</h4>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-accent">
                {checkedText.split(' ').length}
              </div>
              <div className="text-sm text-text-secondary">Words</div>
            </div>
            
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">
                {checkedText.split('.').length - 1}
              </div>
              <div className="text-sm text-text-secondary">Sentences</div>
            </div>
            
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {checkedText.split('\n\n').length}
              </div>
              <div className="text-sm text-text-secondary">Paragraphs</div>
            </div>
            
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">
                {Math.round(checkedText.split(' ').length / (checkedText.split('.').length - 1) || 0)}
              </div>
              <div className="text-sm text-text-secondary">Avg Words/Sentence</div>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}

export default GrammarChecker