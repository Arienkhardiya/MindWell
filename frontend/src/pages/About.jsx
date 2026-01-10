import React from 'react';
import { Card } from '../components/ui/card';
import { 
  School,
  Building2,
  Users,
  TrendingUp,
  Heart,
  Shield,
  Globe,
  Target,
  CheckCircle,
  Sparkles
} from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            About Mindwell
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Transforming Mental Health Care for Youth
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A preventive approach to mental wellbeing through early detection, continuous support, and institutional partnerships
          </p>
        </div>

        {/* Hero Image */}
        <div className="mb-16 rounded-3xl overflow-hidden shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1604881991720-f91add269bed?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwxfHxtZW50YWwlMjBoZWFsdGglMjBzdXBwb3J0fGVufDB8fHx8MTc2ODAyMDg0OHww&ixlib=rb-4.1.0&q=85"
            alt="Mental health support"
            className="w-full h-96 object-cover"
          />
        </div>

        {/* Mission */}
        <Card className="bg-gradient-to-br from-blue-600 to-indigo-600 border-0 rounded-3xl p-12 mb-16 text-white">
          <div className="flex items-start gap-6">
            <Heart className="w-16 h-16 flex-shrink-0" />
            <div>
              <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
              <p className="text-xl text-blue-100 leading-relaxed">
                To prevent mental health crises among youth (ages 15-29) by combining passive wearable monitoring, 
                AI-powered risk detection, and timely professional intervention - creating a safety net before 
                individuals reach crisis point.
              </p>
            </div>
          </div>
        </Card>

        {/* Target Users */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Who We Serve
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 bg-white border-2 border-blue-100 rounded-2xl text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <School className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Schools</h3>
              <p className="text-sm text-gray-600">
                High schools and senior secondary institutions serving students aged 15-18
              </p>
            </Card>

            <Card className="p-6 bg-white border-2 border-indigo-100 rounded-2xl text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Building2 className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Colleges</h3>
              <p className="text-sm text-gray-600">
                Universities and colleges with residential or commuter students aged 18-25
              </p>
            </Card>

            <Card className="p-6 bg-white border-2 border-purple-100 rounded-2xl text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Hostels</h3>
              <p className="text-sm text-gray-600">
                Residential facilities and student housing complexes with dedicated wellbeing programs
              </p>
            </Card>

            <Card className="p-6 bg-white border-2 border-pink-100 rounded-2xl text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-pink-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Building2 className="w-8 h-8 text-pink-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Corporates</h3>
              <p className="text-sm text-gray-600">
                Companies with young workforce and employee wellness programs
              </p>
            </Card>
          </div>
        </div>

        {/* Impact */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Expected Impact
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-8 bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl">
              <div className="w-14 h-14 bg-green-600 rounded-2xl flex items-center justify-center mb-4">
                <TrendingUp className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Early Intervention</h3>
              <p className="text-gray-700 leading-relaxed">
                Detect mental health concerns <strong>days or weeks earlier</strong> than traditional methods, 
                enabling intervention before crisis escalation.
              </p>
            </Card>

            <Card className="p-8 bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-200 rounded-2xl">
              <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mb-4">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Reduced Crises</h3>
              <p className="text-gray-700 leading-relaxed">
                Significant <strong>reduction in mental health emergencies</strong> and hospitalizations 
                through proactive monitoring and support.
              </p>
            </Card>

            <Card className="p-8 bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 rounded-2xl">
              <div className="w-14 h-14 bg-purple-600 rounded-2xl flex items-center justify-center mb-4">
                <Heart className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Healthier Routines</h3>
              <p className="text-gray-700 leading-relaxed">
                Gamification and rewards encourage <strong>better daily habits</strong> - improved sleep, 
                nutrition, physical activity, and social engagement.
              </p>
            </Card>
          </div>
        </div>

        {/* Key Benefits */}
        <Card className="bg-gradient-to-br from-indigo-50 to-blue-50 border-2 border-indigo-100 rounded-3xl p-10 mb-16">
          <div className="flex items-center gap-4 mb-8">
            <Sparkles className="w-10 h-10 text-indigo-600" />
            <h2 className="text-3xl font-bold text-gray-900">
              Why Mindwell Works
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start gap-4">
              <CheckCircle className="w-6 h-6 text-indigo-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-gray-900 mb-1">Non-Intrusive Monitoring</h4>
                <p className="text-sm text-gray-700">
                  Wearables passively collect data - students don't need to actively report symptoms
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <CheckCircle className="w-6 h-6 text-indigo-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-gray-900 mb-1">Objective Data Collection</h4>
                <p className="text-sm text-gray-700">
                  Reduces reliance on self-reporting, which many youth avoid due to stigma
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <CheckCircle className="w-6 h-6 text-indigo-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-gray-900 mb-1">Holistic Assessment</h4>
                <p className="text-sm text-gray-700">
                  Combines mental state, physical health, sleep, nutrition, and behavioral patterns
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <CheckCircle className="w-6 h-6 text-indigo-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-gray-900 mb-1">Timely Professional Support</h4>
                <p className="text-sm text-gray-700">
                  Counsellors receive alerts automatically, enabling quick intervention
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <CheckCircle className="w-6 h-6 text-indigo-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-gray-900 mb-1">Positive Reinforcement</h4>
                <p className="text-sm text-gray-700">
                  Gamification makes wellbeing engaging rather than clinical or stigmatizing
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <CheckCircle className="w-6 h-6 text-indigo-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-gray-900 mb-1">Institutional Integration</h4>
                <p className="text-sm text-gray-700">
                  Works within existing infrastructure (hostels, mess, gyms, counselling centers)
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Scalability */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Scalability & Adoption
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="p-8 bg-white border-2 border-blue-100 rounded-2xl">
              <div className="flex items-center gap-3 mb-4">
                <Target className="w-8 h-8 text-blue-600" />
                <h3 className="text-xl font-bold text-gray-900">Campus-Level Rollout</h3>
              </div>
              <div className="space-y-3 text-gray-700">
                <p className="text-sm leading-relaxed">
                  <strong>Phase 1:</strong> Pilot with 100-500 students in a single institution
                </p>
                <p className="text-sm leading-relaxed">
                  <strong>Phase 2:</strong> Full campus deployment across colleges/schools (5,000-20,000 students)
                </p>
                <p className="text-sm leading-relaxed">
                  <strong>Phase 3:</strong> Multi-campus scaling through institutional partnerships
                </p>
              </div>
            </Card>

            <Card className="p-8 bg-white border-2 border-indigo-100 rounded-2xl">
              <div className="flex items-center gap-3 mb-4">
                <Globe className="w-8 h-8 text-indigo-600" />
                <h3 className="text-xl font-bold text-gray-900">Government & CSR Adoption</h3>
              </div>
              <div className="space-y-3 text-gray-700">
                <p className="text-sm leading-relaxed">
                  <strong>Government Schemes:</strong> Integration with national mental health programs
                </p>
                <p className="text-sm leading-relaxed">
                  <strong>CSR Funding:</strong> Corporate partnerships for rural/underprivileged institutions
                </p>
                <p className="text-sm leading-relaxed">
                  <strong>Insurance Models:</strong> Preventive care coverage through health insurance
                </p>
              </div>
            </Card>
          </div>
        </div>

        {/* Call to Action */}
        <Card className="bg-gradient-to-br from-blue-600 to-indigo-600 border-0 rounded-3xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">
            Join the Preventive Mental Health Revolution
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Together, we can create safer, healthier environments for youth to thrive
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-xl font-bold text-lg transition-all">
              Partner With Us
            </button>
            <button className="bg-blue-500 text-white hover:bg-blue-400 px-8 py-4 rounded-xl font-bold text-lg transition-all border-2 border-white">
              Request Demo
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default About;
