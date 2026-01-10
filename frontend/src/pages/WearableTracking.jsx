import React from 'react';
import { Card } from '../components/ui/card';
import { 
  Watch,
  Moon,
  Activity,
  Droplets,
  Heart,
  MapPin,
  Utensils,
  TrendingUp,
  Clock,
  AlertCircle,
  Shield
} from 'lucide-react';

const WearableTracking = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            Wearable Integration
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Fitband & Wearable Data Collection
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Passive, non-intrusive monitoring of physiological and behavioral patterns for comprehensive wellbeing insights
          </p>
        </div>

        {/* Hero Image */}
        <div className="mb-16 rounded-3xl overflow-hidden shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwdHJhY2tpbmd8ZW58MHx8fHwxNzY4MDIwODU0fDA&ixlib=rb-4.1.0&q=85"
            alt="Fitness tracking wearable"
            className="w-full h-96 object-cover"
          />
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          <Card className="p-6 bg-white border-2 border-blue-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Moon className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Sleep Cycle Tracking</h3>
                <p className="text-gray-600 text-sm mb-3">
                  Monitor sleep duration, quality, and patterns to identify sleep deprivation
                </p>
                <div className="space-y-1 text-sm">
                  <div className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                    <span>Total sleep hours</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                    <span>Deep sleep quality</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                    <span>Sleep consistency</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-white border-2 border-green-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Activity className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Physical Activity</h3>
                <p className="text-gray-600 text-sm mb-3">
                  Track daily movement, exercise, and sedentary patterns
                </p>
                <div className="space-y-1 text-sm">
                  <div className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span>Steps count</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span>Active minutes</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span>Workout sessions</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-white border-2 border-cyan-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Droplets className="w-6 h-6 text-cyan-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Hydration Reminders</h3>
                <p className="text-gray-600 text-sm mb-3">
                  Track water intake and send timely hydration reminders
                </p>
                <div className="space-y-1 text-sm">
                  <div className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                    <span>Daily water intake</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                    <span>Hydration alerts</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                    <span>Progress tracking</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-white border-2 border-red-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Heart className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Stress & Heart Rate</h3>
                <p className="text-gray-600 text-sm mb-3">
                  Monitor heart rate variability and stress indicators
                </p>
                <div className="space-y-1 text-sm">
                  <div className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                    <span>Resting heart rate</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                    <span>HRV trends</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                    <span>Stress level alerts</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-white border-2 border-purple-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Entry / Exit Tracking</h3>
                <p className="text-gray-600 text-sm mb-3">
                  Monitor location-based routine patterns (hostel, campus)
                </p>
                <div className="space-y-1 text-sm">
                  <div className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                    <span>Hostel entry/exit times</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                    <span>Campus presence</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                    <span>Routine consistency</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-white border-2 border-orange-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Utensils className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Mess Attendance</h3>
                <p className="text-gray-600 text-sm mb-3">
                  Track meal patterns and nutritional consistency
                </p>
                <div className="space-y-1 text-sm">
                  <div className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                    <span>Meal frequency</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                    <span>Meal timing regularity</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                    <span>Missed meals alerts</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* How Data is Used */}
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl p-8 md:p-12 mb-16">
          <div className="flex items-start gap-6 mb-8">
            <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-3">
                How This Data Powers Risk Detection
              </h2>
              <p className="text-lg text-gray-700">
                All wearable data is analyzed in combination with mood check-ins to create a comprehensive wellbeing profile
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-6 border-2 border-blue-100">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-6 h-6 text-blue-600" />
                <h3 className="text-lg font-bold text-gray-900">Pattern Recognition</h3>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                The system identifies concerning patterns like consistent sleep deprivation, declining physical activity, or irregular routines that may indicate deteriorating mental health.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border-2 border-blue-100">
              <div className="flex items-center gap-3 mb-4">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Trend Analysis</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Long-term trends are analyzed to detect gradual changes that might go unnoticed - like slowly decreasing sleep quality or increasing social isolation.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border-2 border-blue-100">
              <div className="flex items-center gap-3 mb-4">
                <AlertCircle className="w-6 h-6 text-blue-600" />
                <h3 className="text-lg font-bold text-gray-900">Risk Scoring</h3>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                Each data point contributes to an overall risk score. Multiple concerning indicators trigger alerts to counsellors for early intervention.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border-2 border-blue-100">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-6 h-6 text-blue-600" />
                <h3 className="text-lg font-bold text-gray-900">Privacy Protected</h3>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                All data is encrypted and used solely for wellbeing insights. Students maintain control over their data and can view what's being tracked.
              </p>
            </div>
          </div>
        </div>

        {/* Demo Disclaimer */}
        <Card className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-8">
          <div className="flex items-start gap-4">
            <AlertCircle className="w-8 h-8 text-amber-600 flex-shrink-0" />
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                About This MVP Demo
              </h3>
              <div className="space-y-2 text-gray-700">
                <p className="leading-relaxed">
                  <strong>All data shown in this demo is simulated/mocked</strong> for demonstration purposes. In a real deployment:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                  <li>Wearable devices would be provided by institutions or BYOD (Bring Your Own Device)</li>
                  <li>Data would sync automatically and securely from actual fitbands/smartwatches</li>
                  <li>Risk algorithms would be trained on real anonymized datasets</li>
                  <li>Integration with institutional systems (hostel management, mess, etc.)</li>
                  <li>Full privacy compliance with student data protection regulations</li>
                </ul>
                <p className="mt-4 text-sm">
                  The data is used <strong>only for risk estimation and wellbeing insights</strong>, not for surveillance or punishment. The goal is early support, not monitoring.
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default WearableTracking;
