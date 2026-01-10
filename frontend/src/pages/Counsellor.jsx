import React, { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Textarea } from '../components/ui/textarea';
import { mockHighRiskUsers, mockCounsellorNotes } from '../data/mockData';
import { 
  UserCheck,
  AlertTriangle,
  Clock,
  FileText,
  CheckCircle,
  XCircle,
  TrendingUp,
  Phone,
  Mail
} from 'lucide-react';

const Counsellor = () => {
  const [users, setUsers] = useState(mockHighRiskUsers);
  const [selectedUser, setSelectedUser] = useState(null);
  const [notes, setNotes] = useState('');

  const getRiskColor = (level) => {
    if (level === 'high') return 'bg-red-100 text-red-700 border-red-200';
    if (level === 'medium') return 'bg-amber-100 text-amber-700 border-amber-200';
    return 'bg-green-100 text-green-700 border-green-200';
  };

  const getStatusColor = (status) => {
    if (status === 'pending') return 'bg-orange-100 text-orange-700';
    if (status === 'in-progress') return 'bg-blue-100 text-blue-700';
    return 'bg-green-100 text-green-700';
  };

  const acceptCase = (userId) => {
    setUsers(users.map(user => 
      user.id === userId ? { ...user, status: 'in-progress' } : user
    ));
    setSelectedUser(users.find(user => user.id === userId));
  };

  const closeCase = (userId) => {
    setUsers(users.map(user => 
      user.id === userId ? { ...user, status: 'resolved' } : user
    ));
    setSelectedUser(null);
    setNotes('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="inline-block bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            Counsellor Dashboard
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            High-Risk Student Monitoring
          </h1>
          <p className="text-xl text-gray-600">
            Review flagged students and provide timely intervention
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="bg-white border-2 border-red-100 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <AlertTriangle className="w-6 h-6 text-red-600" />
              <h3 className="font-semibold text-gray-900">High Risk</h3>
            </div>
            <p className="text-3xl font-bold text-red-600">
              {users.filter(u => u.riskLevel === 'high').length}
            </p>
          </Card>

          <Card className="bg-white border-2 border-amber-100 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="w-6 h-6 text-amber-600" />
              <h3 className="font-semibold text-gray-900">Medium Risk</h3>
            </div>
            <p className="text-3xl font-bold text-amber-600">
              {users.filter(u => u.riskLevel === 'medium').length}
            </p>
          </Card>

          <Card className="bg-white border-2 border-orange-100 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Clock className="w-6 h-6 text-orange-600" />
              <h3 className="font-semibold text-gray-900">Pending</h3>
            </div>
            <p className="text-3xl font-bold text-orange-600">
              {users.filter(u => u.status === 'pending').length}
            </p>
          </Card>

          <Card className="bg-white border-2 border-blue-100 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <UserCheck className="w-6 h-6 text-blue-600" />
              <h3 className="font-semibold text-gray-900">In Progress</h3>
            </div>
            <p className="text-3xl font-bold text-blue-600">
              {users.filter(u => u.status === 'in-progress').length}
            </p>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* User List */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Flagged Students</h2>
            <div className="space-y-4">
              {users.map((user) => (
                <Card 
                  key={user.id}
                  className={`p-6 border-2 rounded-2xl transition-all ${
                    selectedUser?.id === user.id 
                      ? 'border-blue-400 shadow-lg' 
                      : 'border-gray-200 hover:border-blue-200 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center font-bold text-blue-600">
                        {user.name.split(' ')[1].charAt(0)}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">{user.name}</h3>
                        <p className="text-sm text-gray-600">{user.institution}</p>
                        <p className="text-xs text-gray-500">Age: {user.age}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className={getRiskColor(user.riskLevel)}>
                        {user.riskLevel.toUpperCase()} RISK
                      </Badge>
                      <p className="text-xs text-gray-500 mt-1">Score: {user.riskScore}/100</p>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">Risk Factors:</h4>
                    <div className="space-y-1">
                      {user.factors.map((factor, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm text-gray-700">
                          <div className="w-1.5 h-1.5 bg-red-400 rounded-full"></div>
                          <span>{factor}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span>Updated {user.lastUpdated}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getStatusColor(user.status)}>
                        {user.status.toUpperCase()}
                      </Badge>
                      {user.status === 'pending' && (
                        <Button 
                          onClick={() => acceptCase(user.id)}
                          className="bg-blue-600 hover:bg-blue-700 text-white"
                        >
                          Accept Case
                        </Button>
                      )}
                      {user.status === 'in-progress' && (
                        <>
                          <Button 
                            onClick={() => setSelectedUser(user)}
                            variant="outline"
                            className="border-blue-600 text-blue-600"
                          >
                            View Details
                          </Button>
                          <Button 
                            onClick={() => closeCase(user.id)}
                            className="bg-green-600 hover:bg-green-700 text-white"
                          >
                            <CheckCircle className="w-4 h-4 mr-1" />
                            Close Case
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Case Details / Notes Section */}
          <div className="lg:col-span-1">
            {selectedUser ? (
              <Card className="bg-white border-2 border-blue-100 rounded-2xl p-6 sticky top-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900">Case Details</h3>
                  <Button 
                    variant="ghost" 
                    size="icon"
                    onClick={() => setSelectedUser(null)}
                  >
                    <XCircle className="w-5 h-5" />
                  </Button>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-2">{selectedUser.name}</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-600">+91 98765 43210</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-600">student@college.edu</span>
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Recent Data:</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Sleep (avg 7 days)</span>
                      <span className="font-medium text-red-600">4.2 hrs</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Activity Score</span>
                      <span className="font-medium text-amber-600">32/100</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Mood Trend</span>
                      <span className="font-medium text-red-600">Declining</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Meal Attendance</span>
                      <span className="font-medium text-amber-600">1.2/day</span>
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Add Notes:</h4>
                  <Textarea 
                    placeholder="Enter assessment notes, action taken, follow-up plan..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="min-h-32 mb-3"
                  />
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                    <FileText className="w-4 h-4 mr-2" />
                    Save Notes
                  </Button>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Previous Notes:</h4>
                  {mockCounsellorNotes
                    .filter(note => note.userId === selectedUser.id)
                    .map((note, index) => (
                      <div key={index} className="bg-blue-50 rounded-lg p-3 mb-3 text-sm">
                        <p className="text-gray-700 mb-2">{note.note}</p>
                        <p className="text-xs text-gray-500">
                          By {note.counsellor} on {note.date}
                        </p>
                      </div>
                    ))}
                </div>
              </Card>
            ) : (
              <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-100 rounded-2xl p-8">
                <div className="text-center">
                  <UserCheck className="w-16 h-16 text-blue-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Select a Student
                  </h3>
                  <p className="text-gray-600">
                    Choose a student from the list to view detailed information and add case notes
                  </p>
                </div>
              </Card>
            )}
          </div>
        </div>

        {/* Info Box */}
        <Card className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-6 mt-12">
          <div className="flex items-start gap-4">
            <AlertTriangle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Counsellor Dashboard Information
              </h3>
              <p className="text-gray-700 leading-relaxed">
                This demo shows how counsellors receive alerts about high-risk students. In actual deployment:
              </p>
              <ul className="list-disc list-inside space-y-1 mt-3 text-sm text-gray-700">
                <li>Real-time notifications when risk scores cross thresholds</li>
                <li>Secure communication channels with students</li>
                <li>Integration with institution's counselling infrastructure</li>
                <li>Detailed historical data and trend analysis</li>
                <li>HIPAA/privacy-compliant data handling</li>
              </ul>
              <p className="mt-4 text-sm font-semibold text-blue-700">
                All student data shown is mock/simulated for demonstration purposes
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Counsellor;
