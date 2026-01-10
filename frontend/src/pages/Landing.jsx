import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { 
  Brain, 
  Shield, 
  Heart, 
  Activity, 
  Users, 
  TrendingUp,
  Smartphone,
  Watch,
  UserCheck,
  Bell
} from 'lucide-react';

const Landing = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">
                Preventive Mental Health Platform
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                Preventing Mental Health Crises{' '}
                <span className="text-blue-600">Before They Escalate</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Early detection and continuous support for youth wellbeing through intelligent monitoring, wearable integration, and timely counsellor intervention.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link to="/dashboard">
                  <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all">
                    View MVP Demo
                  </Button>
                </Link>
                <Link to="/mvp-flow">
                  <Button size="lg" variant="outline" className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-6 text-lg rounded-xl">
                    See How It Works
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-blue-600 rounded-3xl opacity-10 blur-3xl"></div>
              <img 
                src="https://images.unsplash.com/photo-1558525012-54a093add0f8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwxfHxtZWRpdGF0aW9uJTIweW91dGh8ZW58MHx8fHwxNzY4MDIwODM5fDA&ixlib=rb-4.1.0&q=85"
                alt="Mental wellness"
                className="relative rounded-3xl shadow-2xl w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">The Problem We're Solving</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Mental health crises among youth are often detected too late, when intervention becomes difficult and costly.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-8 border-2 border-red-100 bg-red-50 rounded-2xl">
              <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center mb-4">
                <TrendingUp className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Rising Crisis</h3>
              <p className="text-gray-600">
                1 in 7 youth (15-29) face mental health issues, with many cases going undetected until crisis point.
              </p>
            </Card>

            <Card className="p-8 border-2 border-orange-100 bg-orange-50 rounded-2xl">
              <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
                <Shield className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Lack of Early Detection</h3>
              <p className="text-gray-600">
                Traditional approaches wait for self-reporting or visible crisis, missing early warning signs.
              </p>
            </Card>

            <Card className="p-8 border-2 border-amber-100 bg-amber-50 rounded-2xl">
              <div className="w-14 h-14 bg-amber-100 rounded-xl flex items-center justify-center mb-4">
                <Users className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Institutional Gap</h3>
              <p className="text-gray-600">
                Schools, colleges, and hostels lack systematic tools to monitor and support student wellbeing.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Solution Overview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Solution: Preventive Care</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Mindwell combines daily mood tracking, wearable data, and AI-powered risk detection to enable early intervention.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow border-2 border-blue-100">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <Smartphone className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Daily Check-ins</h3>
              <p className="text-gray-600 text-sm">
                Simple mood tracking and mental state logging through mobile app
              </p>
            </Card>

            <Card className="p-6 bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow border-2 border-blue-100">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <Watch className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Wearable Integration</h3>
              <p className="text-gray-600 text-sm">
                Passive monitoring of sleep, activity, heart rate, and routine patterns
              </p>
            </Card>

            <Card className="p-6 bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow border-2 border-blue-100">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <Brain className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Risk Detection</h3>
              <p className="text-gray-600 text-sm">
                AI analyzes patterns to identify early warning signs and risk levels
              </p>
            </Card>

            <Card className="p-6 bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow border-2 border-blue-100">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <UserCheck className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Counsellor Alert</h3>
              <p className="text-gray-600 text-sm">
                Professional intervention triggered before crisis escalates
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* MVP Architecture */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">MVP Architecture</h2>
            <p className="text-xl text-gray-600">
              A comprehensive system for preventive mental health care
            </p>
          </div>

          <div className="space-y-4">
            {/* User Layer */}
            <div className="flex items-center gap-4">
              <Card className="flex-1 p-6 bg-gradient-to-r from-blue-50 to-blue-100 border-2 border-blue-200 rounded-2xl">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">User Layer</h3>
                    <p className="text-sm text-gray-600">Students, residents, employees</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Data Collection */}
            <div className="flex items-center gap-4">
              <Card className="flex-1 p-6 bg-gradient-to-r from-green-50 to-green-100 border-2 border-green-200 rounded-2xl">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Activity className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Data Collection</h3>
                    <p className="text-sm text-gray-600">Mood check-ins + Wearable data (sleep, activity, heart rate, routine)</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Risk Analysis */}
            <div className="flex items-center gap-4">
              <Card className="flex-1 p-6 bg-gradient-to-r from-purple-50 to-purple-100 border-2 border-purple-200 rounded-2xl">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Brain className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Risk Analysis Engine</h3>
                    <p className="text-sm text-gray-600">Pattern detection, risk scoring, trend analysis</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Intervention */}
            <div className="flex items-center gap-4">
              <Card className="flex-1 p-6 bg-gradient-to-r from-orange-50 to-orange-100 border-2 border-orange-200 rounded-2xl">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-orange-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Bell className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Alert & Intervention</h3>
                    <p className="text-sm text-gray-600">Counsellor notification, timely support, continuous monitoring</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Support */}
            <div className="flex items-center gap-4">
              <Card className="flex-1 p-6 bg-gradient-to-r from-pink-50 to-pink-100 border-2 border-pink-200 rounded-2xl">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-pink-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Ongoing Support</h3>
                    <p className="text-sm text-gray-600">Gamified wellness tasks, rewards, community building</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-600 to-indigo-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Experience the Mindwell MVP
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            See how early detection and preventive care can transform mental health support in institutions
          </p>
          <Link to="/dashboard">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-6 text-lg rounded-xl shadow-xl hover:shadow-2xl transition-all">
              View Interactive Demo
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Landing;
