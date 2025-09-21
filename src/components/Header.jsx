import React from 'react'
import { PenTool, ArrowLeft, User, Settings } from 'lucide-react'
import { useUser } from '../context/UserContext'

const Header = ({ currentView, onBackToDashboard }) => {
  const { user } = useUser()

  return (
    <header className="bg-surface border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            {currentView === 'editor' && (
              <button
                onClick={onBackToDashboard}
                className="p-2 text-text-secondary hover:text-text-primary transition-colors rounded-md hover:bg-gray-100"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}
            <div className="flex items-center space-x-2">
              <PenTool className="w-8 h-8 text-accent" />
              <div>
                <h1 className="text-xl font-bold text-text-primary">EssayCrafter AI</h1>
                <p className="text-xs text-text-secondary">Your AI partner for crafting exceptional essays</p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden sm:block">
              <span className="text-sm text-text-secondary">
                {user?.subscriptionTier === 'pro' ? 'Pro Plan' : 'Free Plan'}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <User className="w-5 h-5 text-text-secondary" />
              <span className="text-sm text-text-primary hidden sm:inline">
                {user?.email || 'Demo User'}
              </span>
            </div>
            <button className="p-2 text-text-secondary hover:text-text-primary transition-colors rounded-md hover:bg-gray-100">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header