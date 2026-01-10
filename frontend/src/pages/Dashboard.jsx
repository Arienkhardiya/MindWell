import React, { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { 
  mockUserData,
  mockDailyMetrics,
  mockRoutineTracking,
  mockRiskFactors,
  mockMoodHistory
} from '../data/mockData';
import { 
  Heart,
  Moon,
  Activity,
  Droplets,
  AlertCircle,
  TrendingDown,
  Phone,
  Calendar,
  MapPin,
  Utensils,
  Clock,
  Award
} from 'lucide-react';

const Dashboard = () => {
  const [selectedMood, setSelectedMood] = useState(mockDailyMetrics.mood.emoji);

  const moodOptions = [
    { emoji: "😊", label: "Great", value: "great" },
    { emoji: "🙂", label: "Good", value: "good" },
    { emoji: "😐", label: "Neutral", value: "neutral" },
    { emoji: "😟", label: "Anxious", value: "anxious" },
    { emoji: "😢", label: "Sad", value: "sad" }
  ];

  const getRiskColor = (level) => {
    const colors = {
      low: { bg: "bg-green-50", border: "border-green-200", badge: "bg-green-100 text-green-700", text: "text-green-700" },
      medium: { bg: "bg-amber-50", border: "border-amber-200", badge: "bg-amber-100 text-amber-700", text: "text-amber-700" },
      high: { bg: "bg-red-50", border: "border-red-200", badge: "bg-red-100 text-red-700", text: "text-red-700" }
    };
    return colors[level];
  };

  const riskColors = getRiskColor(mockUserData.riskLevel);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Welcome back, {mockUserData.name}
              </h1>
              <p className="text-gray-600">{mockUserData.institution}</p>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-2 mb-1">
                <Award className="w-5 h-5 text-blue-600" />
                <span className="text-2xl font-bold text-blue-600">{mockUserData.totalPoints}</span>
              </div>
              <p className="text-sm text-gray-600">{mockUserData.streakDays} day streak</p>
            </div>
          </div>
        </div>

        {/* Risk Alert */}
        <Card className={`${riskColors.bg} border-2 ${riskColors.border} rounded-2xl p-6 mb-8`}>
          <div className="flex items-start gap-4">
            <AlertCircle className={`w-8 h-8 ${riskColors.text} flex-shrink-0`} />
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-bold text-gray-900">Current Wellbeing Status</h3>
                <Badge className={riskColors.badge}>
                  {mockUserData.riskLevel.toUpperCase()} RISK
                </Badge>
              </div>
              <p className="text-gray-700 mb-4">
                Our system has detected some patterns that need attention. A counsellor is available to support you.
              </p>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Phone className="w-4 h-4 mr-2" />
                Request Counsellor Support
              </Button>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Left Column - Daily Metrics */}
          <div className="lg:col-span-2 space-y-6">
            {/* Mood Check */}
            <Card className="bg-white border-2 border-blue-100 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Heart className="w-6 h-6 text-blue-600" />
                <h3 className="text-xl font-bold text-gray-900">Daily Mood Check</h3>
              </div>
              <p className="text-gray-600 mb-4">How are you feeling today?</p>
              <div className="flex gap-3 mb-4">
                {moodOptions.map((mood) => (
                  <button
                    key={mood.value}
                    onClick={() => setSelectedMood(mood.emoji)}
                    className={`w-16 h-16 text-3xl rounded-xl border-2 transition-all ${
                      selectedMood === mood.emoji
                        ? 'border-blue-600 bg-blue-50 scale-110'
                        : 'border-gray-200 hover:border-blue-300 hover:bg-blue-50'
                    }`}
                  >
                    {mood.emoji}
                  </button>
                ))}
              </div>
              <div className="text-sm text-gray-500">
                Last updated: {mockDailyMetrics.mood.timestamp}
              </div>
            </Card>

            {/* Health Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Sleep */}
              <Card className="bg-white border-2 border-indigo-100 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
                    <Moon className="w-5 h-5 text-indigo-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Sleep</h4>
                    <p className="text-xs text-gray-600">{mockDailyMetrics.sleep.timestamp}</p>
                  </div>
                </div>
                <div className="mb-3">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-3xl font-bold text-gray-900">
                      {mockDailyMetrics.sleep.hours}
                    </span>
                    <span className="text-gray-600">/ {mockDailyMetrics.sleep.target} hrs</span>
                  </div>
                  <Progress value={(mockDailyMetrics.sleep.hours / mockDailyMetrics.sleep.target) * 100} className="h-2" />
                </div>
                <Badge className="bg-red-100 text-red-700 text-xs">
                  {mockDailyMetrics.sleep.quality.toUpperCase()} QUALITY
                </Badge>
              </Card>

              {/* Activity */}
              <Card className="bg-white border-2 border-green-100 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                    <Activity className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Activity</h4>
                    <p className="text-xs text-gray-600">{mockDailyMetrics.activity.timestamp}</p>
                  </div>
                </div>
                <div className="mb-3">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-3xl font-bold text-gray-900">
                      {mockDailyMetrics.activity.steps}
                    </span>
                    <span className="text-gray-600">/ {mockDailyMetrics.activity.target} steps</span>
                  </div>
                  <Progress value={mockDailyMetrics.activity.score} className="h-2" />
                </div>
                <Badge className="bg-amber-100 text-amber-700 text-xs">
                  SCORE: {mockDailyMetrics.activity.score}/100
                </Badge>
              </Card>

              {/* Hydration */}
              <Card className="bg-white border-2 border-cyan-100 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-cyan-100 rounded-xl flex items-center justify-center">
                    <Droplets className="w-5 h-5 text-cyan-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Hydration</h4>
                    <p className="text-xs text-gray-600">{mockDailyMetrics.hydration.timestamp}</p>
                  </div>
                </div>
                <div className="mb-3">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-3xl font-bold text-gray-900">
                      {mockDailyMetrics.hydration.glasses}
                    </span>
                    <span className="text-gray-600">/ {mockDailyMetrics.hydration.target} glasses</span>
                  </div>
                  <Progress value={mockDailyMetrics.hydration.percentage} className="h-2" />
                </div>
                <Badge className="bg-blue-100 text-blue-700 text-xs">
                  {mockDailyMetrics.hydration.percentage}% COMPLETE
                </Badge>
              </Card>

              {/* Heart Rate */}
              <Card className="bg-white border-2 border-red-100 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                    <Heart className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Heart Rate</h4>
                    <p className="text-xs text-gray-600">Current</p>
                  </div>
                </div>
                <div className="mb-3">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-3xl font-bold text-gray-900">
                      {mockDailyMetrics.heartRate.current}
                    </span>
                    <span className="text-gray-600">bpm</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    Resting: {mockDailyMetrics.heartRate.resting} bpm
                  </p>
                </div>
                <Badge className="bg-amber-100 text-amber-700 text-xs">
                  {mockDailyMetrics.heartRate.status.toUpperCase()}
                </Badge>
              </Card>
            </div>

            {/* Mood History */}
            <Card className="bg-white border-2 border-blue-100 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">7-Day Mood Trend</h3>
              <div className="flex items-end justify-between gap-2 h-32">
                {mockMoodHistory.map((day, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center gap-2">
                    <div
                      className="w-full bg-blue-200 rounded-t-lg transition-all hover:bg-blue-300"
                      style={{ height: `${day.value * 25}%` }}
                    ></div>
                    <span className="text-xs text-gray-600 font-medium">{day.date}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-2 text-sm text-gray-600">
                <TrendingDown className="w-4 h-4 text-amber-600" />
                <span>Mood trending downward - consider talking to someone</span>
              </div>
            </Card>
          </div>

          {/* Right Column - Routine & Risk Factors */}
          <div className="space-y-6">
            {/* Routine Tracking */}
            <Card className="bg-white border-2 border-purple-100 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Today's Routine</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-purple-600" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">Hostel Exit</p>
                    <p className="text-xs text-gray-600">{mockRoutineTracking.hostelExit}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-purple-600" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">Hostel Entry</p>
                    <p className="text-xs text-gray-600">{mockRoutineTracking.hostelEntry}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Utensils className="w-5 h-5 text-orange-600" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">Mess Visits</p>
                    <p className="text-xs text-gray-600">{mockRoutineTracking.messVisits} times</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-blue-600" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">Library Time</p>
                    <p className="text-xs text-gray-600">{mockRoutineTracking.libraryTime}</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Risk Factors */}
            <Card className="bg-red-50 border-2 border-red-200 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <AlertCircle className="w-5 h-5 text-red-600" />
                <h3 className="text-lg font-bold text-gray-900">Risk Factors Detected</h3>
              </div>
              <div className="space-y-3">
                {mockRiskFactors.map((factor, index) => (
                  <div key={index} className="bg-white rounded-lg p-3 border border-red-100">
                    <div className="flex items-start justify-between mb-1">
                      <p className="text-sm font-medium text-gray-900">{factor.factor}</p>
                      <Badge className={`text-xs ${
                        factor.severity === 'high' ? 'bg-red-100 text-red-700' :
                        factor.severity === 'medium' ? 'bg-amber-100 text-amber-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {factor.severity.toUpperCase()}
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-600">Impact: {factor.impact}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Emergency Support */}
            <Card className="bg-gradient-to-br from-blue-600 to-indigo-600 border-2 border-blue-700 rounded-2xl p-6 text-white">
              <h3 className="text-lg font-bold mb-3">Need Immediate Help?</h3>
              <p className="text-sm text-blue-100 mb-4">
                24/7 emergency mental health support available
              </p>
              <Button className="w-full bg-white text-blue-600 hover:bg-blue-50">
                <Phone className="w-4 h-4 mr-2" />
                Call Helpline: 9152987821
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
