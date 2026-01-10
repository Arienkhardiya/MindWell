import React from 'react';
import { Card } from '../components/ui/card';
import { 
  ArrowRight,
  Smartphone,
  Watch,
  Brain,
  UserCheck,
  Activity,
  Heart,
  Bell,
  TrendingUp
} from 'lucide-react';

const MVPFlow = () => {
  const flowSteps = [
    {
      id: 1,
      title: "Human Stress Signals",
      description: "Youth face various stressors: academic pressure, social anxiety, irregular sleep, poor nutrition, isolation",
      icon: TrendingUp,
      color: "red",
      examples: ["Sleep deprivation", "Irregular meals", "Social withdrawal", "Declining mood"]
    },
    {
      id: 2,
      title: "App-based Mood Check",
      description: "Daily simple mood tracking through mobile app - takes less than 30 seconds",
      icon: Smartphone,
      color: "blue",
      examples: ["Emoji mood selection", "Quick mental state log", "Optional notes", "Privacy protected"]
    },
    {
      id: 3,
      title: "Fitband & Wearable Data",
      description: "Passive, non-intrusive monitoring of physiological and behavioral patterns",
      icon: Watch,
      color: "green",
      examples: ["Sleep quality & duration", "Physical activity", "Heart rate patterns", "Routine consistency"]
    },
    {
      id: 4,
      title: "Risk Detection Engine",
      description: "AI analyzes combined data to identify patterns and calculate risk levels",
      icon: Brain,
      color: "purple",
      examples: ["Pattern recognition", "Trend analysis", "Risk scoring", "Early warning alerts"]
    },
    {
      id: 5,
      title: "Counsellor Intervention",
      description: "Professional support triggered before crisis escalates - timely and compassionate",
      icon: UserCheck,
      color: "orange",
      examples: ["High-risk alerts", "Professional assessment", "Support planning", "Follow-up tracking"]
    },
    {
      id: 6,
      title: "Continuous Support",
      description: "Ongoing wellbeing activities, gamification, and community support",
      icon: Heart,
      color: "pink",
      examples: ["Wellness challenges", "Reward system", "Progress tracking", "Community building"]
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      red: {
        bg: "bg-red-50",
        border: "border-red-200",
        icon: "bg-red-100",
        iconText: "text-red-600",
        badge: "bg-red-100 text-red-700"
      },
      blue: {
        bg: "bg-blue-50",
        border: "border-blue-200",
        icon: "bg-blue-100",
        iconText: "text-blue-600",
        badge: "bg-blue-100 text-blue-700"
      },
      green: {
        bg: "bg-green-50",
        border: "border-green-200",
        icon: "bg-green-100",
        iconText: "text-green-600",
        badge: "bg-green-100 text-green-700"
      },
      purple: {
        bg: "bg-purple-50",
        border: "border-purple-200",
        icon: "bg-purple-100",
        iconText: "text-purple-600",
        badge: "bg-purple-100 text-purple-700"
      },
      orange: {
        bg: "bg-orange-50",
        border: "border-orange-200",
        icon: "bg-orange-100",
        iconText: "text-orange-600",
        badge: "bg-orange-100 text-orange-700"
      },
      pink: {
        bg: "bg-pink-50",
        border: "border-pink-200",
        icon: "bg-pink-100",
        iconText: "text-pink-600",
        badge: "bg-pink-100 text-pink-700"
      }
    };
    return colors[color];
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            How Mindwell Works
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            The Preventive Mental Health Loop
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From early detection to continuous support - a comprehensive system designed to prevent mental health crises
          </p>
        </div>

        {/* Flow Steps */}
        <div className="space-y-6">
          {flowSteps.map((step, index) => {
            const colors = getColorClasses(step.color);
            const Icon = step.icon;
            
            return (
              <div key={step.id} className="relative">
                <Card className={`p-8 ${colors.bg} border-2 ${colors.border} rounded-2xl shadow-sm hover:shadow-md transition-shadow`}>
                  <div className="flex items-start gap-6">
                    {/* Step Number & Icon */}
                    <div className="flex-shrink-0">
                      <div className={`w-16 h-16 ${colors.icon} rounded-2xl flex items-center justify-center mb-3`}>
                        <Icon className={`w-8 h-8 ${colors.iconText}`} />
                      </div>
                      <div className={`text-center text-sm font-bold ${colors.iconText}`}>
                        Step {step.id}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">
                        {step.title}
                      </h3>
                      <p className="text-gray-700 mb-4 leading-relaxed">
                        {step.description}
                      </p>
                      
                      {/* Examples */}
                      <div className="flex flex-wrap gap-2">
                        {step.examples.map((example, idx) => (
                          <span
                            key={idx}
                            className={`${colors.badge} px-3 py-1 rounded-full text-sm font-medium`}
                          >
                            {example}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Arrow */}
                {index < flowSteps.length - 1 && (
                  <div className="flex justify-center my-4">
                    <ArrowRight className="w-8 h-8 text-blue-400" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Key Benefits */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Why This Approach Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6 bg-white border-2 border-blue-100 rounded-2xl">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <Activity className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Passive Monitoring</h3>
              <p className="text-gray-600 text-sm">
                Non-intrusive data collection through wearables - users don't need to actively report everything
              </p>
            </Card>

            <Card className="p-6 bg-white border-2 border-blue-100 rounded-2xl">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <Bell className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Early Alerts</h3>
              <p className="text-gray-600 text-sm">
                Identify concerning patterns days or weeks before traditional crisis detection methods
              </p>
            </Card>

            <Card className="p-6 bg-white border-2 border-blue-100 rounded-2xl">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Holistic Care</h3>
              <p className="text-gray-600 text-sm">
                Combines mental, physical, and behavioral data for comprehensive wellbeing assessment
              </p>
            </Card>
          </div>
        </div>

        {/* Data Flow Diagram */}
        <div className="mt-20 bg-white rounded-2xl p-8 border-2 border-blue-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Data Integration Flow
          </h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-center">
            <div className="flex-1">
              <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
                <Smartphone className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-900">Mood Check</p>
                <p className="text-xs text-gray-600">Daily input</p>
              </div>
            </div>
            <div className="text-blue-400">+</div>
            <div className="flex-1">
              <div className="bg-green-50 border-2 border-green-200 rounded-xl p-4">
                <Watch className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-900">Wearable Data</p>
                <p className="text-xs text-gray-600">Continuous</p>
              </div>
            </div>
            <div className="text-blue-400">→</div>
            <div className="flex-1">
              <div className="bg-purple-50 border-2 border-purple-200 rounded-xl p-4">
                <Brain className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-900">AI Analysis</p>
                <p className="text-xs text-gray-600">Real-time</p>
              </div>
            </div>
            <div className="text-blue-400">→</div>
            <div className="flex-1">
              <div className="bg-orange-50 border-2 border-orange-200 rounded-xl p-4">
                <UserCheck className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-900">Intervention</p>
                <p className="text-xs text-gray-600">When needed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MVPFlow;
