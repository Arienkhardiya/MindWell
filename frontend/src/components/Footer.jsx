import React from 'react';
import { Heart, Mail, Phone, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-blue-50 to-white border-t border-blue-100 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-blue-600">Mindwell</span>
            </div>
            <p className="text-gray-600 mb-4 max-w-md">
              Preventing mental health crises before they escalate. Early detection and continuous support for youth wellbeing.
            </p>
            <div className="flex items-start space-x-2 bg-amber-50 border border-amber-200 rounded-lg p-3">
              <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-amber-800">
                <strong>Disclaimer:</strong> This platform provides preventive mental health support and is not a medical diagnosis or replacement for professional care.
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-gray-900 font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/mvp-flow" className="text-gray-600 hover:text-blue-600 transition-colors">
                  MVP Flow
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Dashboard Demo
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-600 hover:text-blue-600 transition-colors">
                  About & Impact
                </Link>
              </li>
            </ul>
          </div>

          {/* Emergency Support */}
          <div>
            <h3 className="text-gray-900 font-semibold mb-4">Emergency Support</h3>
            <ul className="space-y-3">
              <li>
                <a href="tel:+918046110007" className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors">
                  <Phone className="w-4 h-4" />
                  <span>+91 80461 10007</span>
                </a>
                <p className="text-xs text-gray-500 ml-6">Vandrevala Foundation</p>
              </li>
              <li>
                <a href="tel:9152987821" className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors">
                  <Phone className="w-4 h-4" />
                  <span>91529 87821</span>
                </a>
                <p className="text-xs text-gray-500 ml-6">iCall - TISS</p>
              </li>
              <li>
                <a href="mailto:support@mindwell.demo" className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors">
                  <Mail className="w-4 h-4" />
                  <span>support@mindwell.demo</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-blue-100 mt-8 pt-8 text-center">
          <p className="text-sm text-gray-600">
            © 2024 Mindwell. MVP Demo for Ideathon. All rights reserved.
          </p>
          <p className="text-xs text-gray-500 mt-2">
            Frontend-only demo with simulated data
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
