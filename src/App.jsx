import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import EssayEditor from './components/EssayEditor'
import { EssayProvider } from './context/EssayContext'
import { UserProvider } from './context/UserContext'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [currentEssay, setCurrentEssay] = useState(null)

  const handleNewEssay = () => {
    const newEssay = {
      id: Date.now().toString(),
      title: 'Untitled Essay',
      topic: '',
      outline: [],
      content: [],
      createdAt: new Date().toISOString()
    }
    setCurrentEssay(newEssay)
    setCurrentView('editor')
  }

  const handleEditEssay = (essay) => {
    setCurrentEssay(essay)
    setCurrentView('editor')
  }

  const handleBackToDashboard = () => {
    setCurrentView('dashboard')
    setCurrentEssay(null)
  }

  return (
    <UserProvider>
      <EssayProvider>
        <div className="min-h-screen bg-bg">
          <Header 
            currentView={currentView}
            onBackToDashboard={handleBackToDashboard}
          />
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {currentView === 'dashboard' ? (
              <Dashboard 
                onNewEssay={handleNewEssay}
                onEditEssay={handleEditEssay}
              />
            ) : (
              <EssayEditor 
                essay={currentEssay}
                onBack={handleBackToDashboard}
              />
            )}
          </main>
        </div>
      </EssayProvider>
    </UserProvider>
  )
}

export default App