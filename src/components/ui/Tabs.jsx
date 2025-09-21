import React from 'react';
import { Lock } from 'lucide-react';

const Tabs = ({ 
  tabs, 
  activeTab, 
  onTabChange, 
  isFeatureAvailable,
  userTier 
}) => {
  return (
    <div className="border-b border-gray-200">
      <nav className="-mb-px flex space-x-8 overflow-x-auto">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const isAvailable = isFeatureAvailable(tab.id);
          const Icon = tab.icon;
          
          return (
            <button
              key={tab.id}
              onClick={() => isAvailable && onTabChange(tab.id)}
              disabled={!isAvailable}
              className={`
                flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm whitespace-nowrap
                ${isActive && isAvailable
                  ? 'border-primary text-primary'
                  : isAvailable
                  ? 'border-transparent text-text-secondary hover:text-text-primary hover:border-gray-300'
                  : 'border-transparent text-gray-400 cursor-not-allowed'
                }
              `}
            >
              <Icon className="w-5 h-5" />
              <span>{tab.label}</span>
              {!isAvailable && (
                <Lock className="w-4 h-4 text-gray-400" />
              )}
            </button>
          );
        })}
      </nav>
      
      {/* Feature availability info */}
      <div className="mt-2 text-xs text-text-secondary">
        {userTier === 'free' && (
          <span>Free: Outline Generator only • </span>
        )}
        {userTier === 'basic' && (
          <span>Basic: Outline, Compose, Grammar • </span>
        )}
        {userTier === 'pro' && (
          <span>Pro: All features unlocked • </span>
        )}
        <button className="text-primary hover:underline">Upgrade plan</button>
      </div>
    </div>
  );
};

export default Tabs;