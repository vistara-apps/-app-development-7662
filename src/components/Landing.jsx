import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { PenTool, Lightbulb, CheckCircle, FileText, Shield, Mail, Lock } from 'lucide-react';
import Button from './ui/Button';
import Input from './ui/Input';
import Card from './ui/Card';

export default function Landing() {
  const { login, signup } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      if (isLogin) {
        await login(email, password);
      } else {
        await signup(email, password);
      }
    } catch (error) {
      console.error('Auth error:', error);
    } finally {
      setLoading(false);
    }
  };

  const features = [
    {
      icon: Lightbulb,
      title: 'AI-Powered Outline Generator',
      description: 'Generate structured, logical outlines with main points and sub-points instantly.'
    },
    {
      icon: PenTool,
      title: 'Paragraph Composer',
      description: 'Transform outline points into coherent, well-structured paragraphs with AI assistance.'
    },
    {
      icon: CheckCircle,
      title: 'Advanced Grammar & Style Checker',
      description: 'Analyze text for errors, style issues, and get actionable improvement suggestions.'
    },
    {
      icon: Shield,
      title: 'Plagiarism Detection & Citation Helper',
      description: 'Ensure academic integrity with plagiarism scanning and citation formatting tools.'
    }
  ];

  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      features: [
        'Limited outline generation',
        'Basic paragraph composition',
        'Community support'
      ],
      popular: false
    },
    {
      name: 'Basic',
      price: '$10',
      period: 'month',
      features: [
        'Unlimited outline generation',
        'Full paragraph composition',
        'Basic grammar checks',
        'Email support'
      ],
      popular: true
    },
    {
      name: 'Pro',
      price: '$25',
      period: 'month',
      features: [
        'Everything in Basic',
        'Advanced grammar & style analysis',
        'Plagiarism detection',
        'Citation formatting',
        'Priority support'
      ],
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative z-10 pb-8 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
            <header className="relative pt-6">
              <nav className="relative flex items-center justify-between sm:h-10 lg:justify-start">
                <div className="flex items-center flex-grow flex-shrink-0 lg:flex-grow-0">
                  <div className="flex items-center justify-between w-full md:w-auto">
                    <h1 className="text-2xl font-bold text-primary">EssayCrafter AI</h1>
                  </div>
                </div>
              </nav>
            </header>

            <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
              <div className="sm:text-center lg:text-left">
                <h1 className="text-4xl tracking-tight font-bold text-text-primary sm:text-5xl md:text-6xl">
                  <span className="block xl:inline">Your AI partner for</span>{' '}
                  <span className="block text-accent xl:inline">exceptional essays</span>
                </h1>
                <p className="mt-3 text-base text-text-secondary sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                  Transform your writing process with AI-powered tools that help you craft better essays, faster. 
                  From outlines to final drafts, we've got you covered.
                </p>
                <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                  <div className="rounded-md shadow">
                    <Button size="lg" className="w-full">
                      Get started for free
                    </Button>
                  </div>
                </div>
              </div>
            </main>
          </div>

          {/* Auth Form */}
          <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2 flex items-center justify-center p-8">
            <Card className="w-full max-w-md">
              <div className="p-6">
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-semibold text-text-primary">
                    {isLogin ? 'Welcome back' : 'Create account'}
                  </h2>
                  <p className="text-text-secondary mt-2">
                    {isLogin ? 'Sign in to continue writing' : 'Start your writing journey'}
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-1">
                      Email address
                    </label>
                    <Input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      required
                      icon={Mail}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-1">
                      Password
                    </label>
                    <Input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      required
                      icon={Lock}
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full"
                  >
                    {loading ? 'Loading...' : (isLogin ? 'Sign in' : 'Create account')}
                  </Button>
                </form>

                <div className="mt-6 text-center">
                  <button
                    type="button"
                    onClick={() => setIsLogin(!isLogin)}
                    className="text-sm text-primary hover:text-accent"
                  >
                    {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
                  </button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-12 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center">
            <h2 className="text-base text-accent font-semibold tracking-wide uppercase">Features</h2>
            <p className="mt-2 text-3xl leading-8 font-bold tracking-tight text-text-primary sm:text-4xl">
              Everything you need to write better essays
            </p>
          </div>

          <div className="mt-10">
            <div className="space-y-10 md:space-y-0 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-10">
              {features.map((feature) => (
                <div key={feature.title} className="relative">
                  <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-accent text-white">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <p className="ml-16 text-lg leading-6 font-medium text-text-primary">{feature.title}</p>
                  <p className="mt-2 ml-16 text-base text-text-secondary">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Section */}
      <div className="bg-background py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sm:text-center">
            <h2 className="text-3xl font-bold text-text-primary sm:text-4xl">
              Choose the plan that's right for you
            </h2>
            <p className="mt-4 text-lg text-text-secondary">
              Start free and upgrade as your writing needs grow
            </p>
          </div>
          
          <div className="mt-12 space-y-4 sm:mt-16 sm:space-y-0 sm:grid sm:grid-cols-2 sm:gap-6 lg:max-w-4xl lg:mx-auto xl:max-w-none xl:grid-cols-3">
            {plans.map((plan) => (
              <Card key={plan.name} className={`relative ${plan.popular ? 'ring-2 ring-accent' : ''}`}>
                {plan.popular && (
                  <div className="absolute top-0 right-6 transform -translate-y-1/2">
                    <span className="inline-flex rounded-full bg-accent px-4 py-1 text-sm font-semibold text-white">
                      Most popular
                    </span>
                  </div>
                )}
                <div className="p-6">
                  <h3 className="text-lg font-medium text-text-primary">{plan.name}</h3>
                  <div className="mt-4 flex items-baseline text-text-primary">
                    <span className="text-5xl font-bold tracking-tight">{plan.price}</span>
                    <span className="ml-1 text-xl font-semibold">/{plan.period}</span>
                  </div>
                  <ul className="mt-6 space-y-4">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start">
                        <CheckCircle className="flex-shrink-0 w-6 h-6 text-green-500" />
                        <span className="ml-3 text-base text-text-secondary">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className="mt-8 w-full"
                    variant={plan.popular ? 'default' : 'outline'}
                  >
                    {plan.name === 'Free' ? 'Get started' : 'Choose plan'}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}