import React from 'react'
import { Plus, FileText, Clock, MoreVertical } from 'lucide-react'
import { useEssays } from '../context/EssayContext'
import Button from './ui/Button'
import Card from './ui/Card'

const Dashboard = ({ onNewEssay, onEditEssay }) => {
  const { essays, deleteEssay } = useEssays()

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  return (
    <div className="animate-fade-in">
      {/* Welcome Section */}
      <div className="mb-8">
        <h2 className="text-4xl font-bold text-text-primary mb-4">
          Welcome to EssayCrafter AI
        </h2>
        <p className="text-lg text-text-secondary leading-7 max-w-3xl">
          Transform your ideas into exceptional essays with AI assistance. Generate outlines, 
          draft paragraphs, check grammar, and ensure originality—all in one place.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="mb-8 flex flex-col sm:flex-row gap-4">
        <Button onClick={onNewEssay} className="flex items-center space-x-2">
          <Plus className="w-5 h-5" />
          <span>New Essay</span>
        </Button>
        <Button variant="secondary" className="flex items-center space-x-2">
          <FileText className="w-5 h-5" />
          <span>Import Document</span>
        </Button>
      </div>

      {/* Recent Essays */}
      <div className="mb-8">
        <h3 className="text-2xl font-semibold text-text-primary mb-6">Recent Essays</h3>
        
        {essays.length === 0 ? (
          <Card className="p-8 text-center">
            <FileText className="w-12 h-12 text-text-secondary mx-auto mb-4" />
            <h4 className="text-lg font-medium text-text-primary mb-2">No essays yet</h4>
            <p className="text-text-secondary mb-6">
              Start your first essay to see it appear here
            </p>
            <Button onClick={onNewEssay}>Create Your First Essay</Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {essays.map((essay) => (
              <Card key={essay.id} className="p-6 hover:shadow-lg transition-shadow cursor-pointer group">
                <div className="flex items-start justify-between mb-4">
                  <h4 className="text-lg font-medium text-text-primary group-hover:text-primary transition-colors line-clamp-2">
                    {essay.title || 'Untitled Essay'}
                  </h4>
                  <button className="p-1 opacity-0 group-hover:opacity-100 transition-opacity rounded-md hover:bg-gray-100">
                    <MoreVertical className="w-4 h-4 text-text-secondary" />
                  </button>
                </div>
                
                <p className="text-text-secondary text-sm mb-4 line-clamp-3">
                  {essay.topic || 'No topic specified'}
                </p>
                
                <div className="flex items-center justify-between text-xs text-text-secondary">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span>{formatDate(essay.updatedAt || essay.createdAt)}</span>
                  </div>
                  <span>{essay.outline?.length || 0} sections</span>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <Button 
                    variant="secondary" 
                    size="sm" 
                    onClick={() => onEditEssay(essay)}
                    className="w-full"
                  >
                    Continue Writing
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Features Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6 text-center">
          <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
            <FileText className="w-6 h-6 text-accent" />
          </div>
          <h4 className="font-medium text-text-primary mb-2">AI Outline Generator</h4>
          <p className="text-sm text-text-secondary">Generate structured outlines for any topic</p>
        </Card>
        
        <Card className="p-6 text-center">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
            <PenTool className="w-6 h-6 text-primary" />
          </div>
          <h4 className="font-medium text-text-primary mb-2">Paragraph Composer</h4>
          <p className="text-sm text-text-secondary">AI-powered paragraph generation</p>
        </Card>
        
        <Card className="p-6 text-center">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-6 h-6 text-green-600" />
          </div>
          <h4 className="font-medium text-text-primary mb-2">Grammar Checker</h4>
          <p className="text-sm text-text-secondary">Advanced grammar and style analysis</p>
        </Card>
        
        <Card className="p-6 text-center">
          <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Shield className="w-6 h-6 text-orange-600" />
          </div>
          <h4 className="font-medium text-text-primary mb-2">Plagiarism Detection</h4>
          <p className="text-sm text-text-secondary">Ensure originality and proper citations</p>
        </Card>
      </div>
    </div>
  )
}

export default Dashboard