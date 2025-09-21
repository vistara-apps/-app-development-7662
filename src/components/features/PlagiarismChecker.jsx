import React, { useState } from 'react'
import { Shield, AlertTriangle, CheckCircle, ExternalLink } from 'lucide-react'
import Button from '../ui/Button'
import Card from '../ui/Card'
import { checkPlagiarism } from '../../services/aiService'

const PlagiarismChecker = ({ essay, onUpdateEssay }) => {
  const [isChecking, setIsChecking] = useState(false)
  const [results, setResults] = useState(null)

  const getEssayText = () => {
    if (!essay.content || essay.content.length === 0) return ''
    return essay.content.map(section => section.text).join('\n\n')
  }

  const handlePlagiarismCheck = async () => {
    const text = getEssayText()
    if (!text.trim()) {
      alert('No content to check. Please write some content first.')
      return
    }

    setIsChecking(true)
    
    try {
      const plagiarismResults = await checkPlagiarism(text)
      setResults(plagiarismResults)
    } catch (error) {
      console.error('Error checking plagiarism:', error)
      alert('Failed to check plagiarism. Please try again.')
    }
    setIsChecking(false)
  }

  const generateCitation = (source) => {
    // Demo citation generation
    return {
      apa: `${source.author} (${source.year}). ${source.title}. ${source.publication}.`,
      mla: `${source.author}. "${source.title}." ${source.publication}, ${source.year}.`,
      chicago: `${source.author}. "${source.title}." ${source.publication}. ${source.year}.`
    }
  }

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between">
          <div className="mb-4 sm:mb-0">
            <h3 className="text-xl font-semibold text-text-primary mb-2">Plagiarism Detection</h3>
            <p className="text-text-secondary">
              Scan your essay for potential plagiarism and get citation help
            </p>
          </div>
          <Button
            onClick={handlePlagiarismCheck}
            disabled={isChecking || !getEssayText().trim()}
            className="flex items-center space-x-2"
          >
            <Shield className="w-4 h-4" />
            <span>{isChecking ? 'Scanning...' : 'Scan for Plagiarism'}</span>
          </Button>
        </div>
      </Card>

      {/* Results */}
      {results && (
        <div className="space-y-6">
          {/* Overall Score */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-medium text-text-primary">Originality Score</h4>
              <div className={`text-2xl font-bold ${
                results.originalityScore >= 90 ? 'text-green-600' :
                results.originalityScore >= 70 ? 'text-orange-600' : 'text-red-600'
              }`}>
                {results.originalityScore}%
              </div>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
              <div 
                className={`h-2 rounded-full ${
                  results.originalityScore >= 90 ? 'bg-green-600' :
                  results.originalityScore >= 70 ? 'bg-orange-600' : 'bg-red-600'
                }`}
                style={{ width: `${results.originalityScore}%` }}
              ></div>
            </div>
            
            <div className="flex items-center space-x-2">
              {results.originalityScore >= 90 ? (
                <>
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-green-700">Excellent originality</span>
                </>
              ) : (
                <>
                  <AlertTriangle className="w-5 h-5 text-orange-600" />
                  <span className="text-orange-700">Some similarities found</span>
                </>
              )}
            </div>
          </Card>

          {/* Potential Issues */}
          {results.matches && results.matches.length > 0 && (
            <Card className="p-6">
              <h4 className="font-medium text-text-primary mb-4">Potential Matches</h4>
              
              <div className="space-y-4">
                {results.matches.map((match) => (
                  <div key={match.id} className="border border-orange-200 rounded-lg p-4 bg-orange-50">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="text-sm font-medium text-orange-800 bg-orange-200 px-2 py-1 rounded">
                            {match.similarity}% match
                          </span>
                          <span className="text-sm text-orange-700">{match.type}</span>
                        </div>
                        
                        <p className="text-text-primary font-medium mb-1">{match.source}</p>
                        <p className="text-sm text-text-secondary mb-2">{match.url}</p>
                        
                        <div className="bg-white p-3 rounded border">
                          <p className="text-sm text-text-secondary mb-1">Matched text:</p>
                          <p className="text-red-600 italic">"{match.matchedText}"</p>
                        </div>
                      </div>
                      
                      <Button variant="secondary" size="sm" className="ml-4">
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    </div>
                    
                    <div className="mt-3 pt-3 border-t border-orange-200">
                      <p className="text-sm text-text-secondary mb-2">Recommended action:</p>
                      <p className="text-sm text-text-primary">{match.recommendation}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Citation Helper */}
          <Card className="p-6">
            <h4 className="font-medium text-text-primary mb-4">Citation Helper</h4>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-3">
                <h5 className="font-medium text-text-primary">APA Style</h5>
                <div className="bg-gray-50 p-3 rounded text-sm">
                  <p>Smith, J. (2023). Essay Writing Guide. Academic Press.</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <h5 className="font-medium text-text-primary">MLA Style</h5>
                <div className="bg-gray-50 p-3 rounded text-sm">
                  <p>Smith, John. "Essay Writing Guide." Academic Press, 2023.</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <h5 className="font-medium text-text-primary">Chicago Style</h5>
                <div className="bg-gray-50 p-3 rounded text-sm">
                  <p>Smith, John. "Essay Writing Guide." Academic Press. 2023.</p>
                </div>
              </div>
            </div>
            
            <div className="mt-6">
              <Button variant="secondary" className="w-full">
                Generate Citation for Source
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}

export default PlagiarismChecker