import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useEssay } from '../contexts/EssayContext';
import { Plus, FileText, Clock, Zap } from 'lucide-react';
import Button from './ui/Button';
import Card from './ui/Card';
import EssayEditor from './EssayEditor';
import CreateEssayModal from './CreateEssayModal';
import SubscriptionBanner from './SubscriptionBanner';

export default function Dashboard() {
  const { user } = useAuth();
  const { essays, currentEssay, setCurrentEssay } = useEssay();
  const [showCreateModal, setShowCreateModal] = useState(false);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getEssayProgress = (essay) => {
    let progress = 0;
    if (essay.outlineStructure) progress += 33;
    if (essay.draftContent && Object.keys(essay.draftContent).length > 0) progress += 33;
    if (essay.finalContent) progress += 34;
    return progress;
  };

  if (currentEssay) {
    return <EssayEditor />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Subscription Banner */}
      {user?.subscriptionTier === 'free' && <SubscriptionBanner />}
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Your Essays</h1>
          <p className="text-text-secondary mt-1">
            Create, edit, and improve your essays with AI assistance
          </p>
        </div>
        <Button
          onClick={() => setShowCreateModal(true)}
          className="mt-4 sm:mt-0"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Essay
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <div className="p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <FileText className="h-8 w-8 text-primary" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-text-secondary truncate">
                    Total Essays
                  </dt>
                  <dd className="text-lg font-medium text-text-primary">
                    {essays.length}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Clock className="h-8 w-8 text-accent" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-text-secondary truncate">
                    In Progress
                  </dt>
                  <dd className="text-lg font-medium text-text-primary">
                    {essays.filter(essay => getEssayProgress(essay) < 100).length}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Zap className="h-8 w-8 text-green-500" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-text-secondary truncate">
                    Completed
                  </dt>
                  <dd className="text-lg font-medium text-text-primary">
                    {essays.filter(essay => getEssayProgress(essay) === 100).length}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Essays Grid */}
      {essays.length === 0 ? (
        <Card>
          <div className="p-12 text-center">
            <FileText className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-text-primary mb-2">No essays yet</h3>
            <p className="text-text-secondary mb-6">
              Get started by creating your first essay with AI assistance
            </p>
            <Button onClick={() => setShowCreateModal(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Create Your First Essay
            </Button>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {essays.map((essay) => {
            const progress = getEssayProgress(essay);
            return (
              <Card
                key={essay.essayId}
                className="cursor-pointer hover:shadow-lg transition-shadow duration-200"
                onClick={() => setCurrentEssay(essay)}
              >
                <div className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-text-primary truncate">
                        {essay.title}
                      </h3>
                      <p className="text-text-secondary text-sm mt-1 line-clamp-2">
                        {essay.topic}
                      </p>
                    </div>
                  </div>
                  
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-sm text-text-secondary mb-2">
                      <span>Progress</span>
                      <span>{progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                  
                  <div className="mt-4 flex items-center justify-between text-sm text-text-secondary">
                    <span>Created {formatDate(essay.createdAt)}</span>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      progress === 100 
                        ? 'bg-green-100 text-green-800' 
                        : progress > 0 
                        ? 'bg-yellow-100 text-yellow-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {progress === 100 ? 'Complete' : progress > 0 ? 'In Progress' : 'Draft'}
                    </span>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Create Essay Modal */}
      {showCreateModal && (
        <CreateEssayModal onClose={() => setShowCreateModal(false)} />
      )}
    </div>
  );
}