import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Crown, X } from 'lucide-react';
import Button from './ui/Button';
import Card from './ui/Card';

export default function SubscriptionBanner() {
  const { upgradeSubscription } = useAuth();

  return (
    <Card className="mb-6 bg-gradient-to-r from-accent/10 to-primary/10 border-accent/20">
      <div className="p-4 sm:p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex-shrink-0">
              <Crown className="h-6 w-6 text-accent" />
            </div>
            <div>
              <h3 className="text-lg font-medium text-text-primary">
                Unlock Premium Features
              </h3>
              <p className="text-text-secondary text-sm">
                Upgrade to Basic or Pro for unlimited AI assistance, advanced grammar checking, and more.
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => upgradeSubscription('basic')}
            >
              Upgrade to Basic
            </Button>
            <Button
              size="sm"
              onClick={() => upgradeSubscription('pro')}
            >
              Upgrade to Pro
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}