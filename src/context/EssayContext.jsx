import React, { createContext, useContext, useState, useEffect } from 'react'

const EssayContext = createContext()

export const useEssays = () => {
  const context = useContext(EssayContext)
  if (!context) {
    throw new Error('useEssays must be used within an EssayProvider')
  }
  return context
}

export const EssayProvider = ({ children }) => {
  const [essays, setEssays] = useState([])

  useEffect(() => {
    // Load essays from localStorage
    const storedEssays = localStorage.getItem('essaycrafter_essays')
    if (storedEssays) {
      setEssays(JSON.parse(storedEssays))
    }
  }, [])

  const saveEssay = (essay) => {
    const updatedEssays = essays.filter(e => e.id !== essay.id)
    const newEssays = [...updatedEssays, { ...essay, updatedAt: new Date().toISOString() }]
    setEssays(newEssays)
    localStorage.setItem('essaycrafter_essays', JSON.stringify(newEssays))
  }

  const deleteEssay = (essayId) => {
    const updatedEssays = essays.filter(e => e.id !== essayId)
    setEssays(updatedEssays)
    localStorage.setItem('essaycrafter_essays', JSON.stringify(updatedEssays))
  }

  return (
    <EssayContext.Provider value={{ essays, saveEssay, deleteEssay }}>
      {children}
    </EssayContext.Provider>
  )
}