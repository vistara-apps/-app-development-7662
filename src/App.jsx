import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { EssayProvider } from './contexts/EssayContext';
import AppShell from './components/AppShell';
import Landing from './components/Landing';
import Dashboard from './components/Dashboard';

function AppContent() {
  const { user } = useAuth();
  
  return (
    <div className="min-h-screen bg-background">
      {user ? (
        <EssayProvider>
          <AppShell>
            <Dashboard />
          </AppShell>
        </EssayProvider>
      ) : (
        <Landing />
      )}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;