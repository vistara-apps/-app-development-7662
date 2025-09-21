import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const EssayContext = createContext();

export function useEssay() {
  return useContext(EssayContext);
}

export function EssayProvider({ children }) {
  const { user } = useAuth();
  const [essays, setEssays] = useState([]);
  const [currentEssay, setCurrentEssay] = useState(null);

  useEffect(() => {
    if (user) {
      const savedEssays = localStorage.getItem('essaycrafter_essays');
      if (savedEssays) {
        const allEssays = JSON.parse(savedEssays);
        const userEssays = allEssays.filter(essay => essay.userId === user.userId);
        setEssays(userEssays);
      }
    }
  }, [user]);

  const saveEssays = (updatedEssays) => {
    const allEssays = JSON.parse(localStorage.getItem('essaycrafter_essays') || '[]');
    const otherUsersEssays = allEssays.filter(essay => essay.userId !== user.userId);
    const newAllEssays = [...otherUsersEssays, ...updatedEssays];
    localStorage.setItem('essaycrafter_essays', JSON.stringify(newAllEssays));
    setEssays(updatedEssays);
  };

  const createEssay = (title, topic) => {
    const newEssay = {
      essayId: 'essay_' + Date.now(),
      userId: user.userId,
      title,
      topic,
      outlineStructure: null,
      draftContent: {},
      finalContent: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    const updatedEssays = [...essays, newEssay];
    saveEssays(updatedEssays);
    setCurrentEssay(newEssay);
    return newEssay;
  };

  const updateEssay = (essayId, updates) => {
    const updatedEssays = essays.map(essay => 
      essay.essayId === essayId 
        ? { ...essay, ...updates, updatedAt: new Date().toISOString() }
        : essay
    );
    saveEssays(updatedEssays);
    
    if (currentEssay && currentEssay.essayId === essayId) {
      setCurrentEssay({ ...currentEssay, ...updates, updatedAt: new Date().toISOString() });
    }
  };

  const deleteEssay = (essayId) => {
    const updatedEssays = essays.filter(essay => essay.essayId !== essayId);
    saveEssays(updatedEssays);
    
    if (currentEssay && currentEssay.essayId === essayId) {
      setCurrentEssay(null);
    }
  };

  const value = {
    essays,
    currentEssay,
    setCurrentEssay,
    createEssay,
    updateEssay,
    deleteEssay
  };

  return (
    <EssayContext.Provider value={value}>
      {children}
    </EssayContext.Provider>
  );
}