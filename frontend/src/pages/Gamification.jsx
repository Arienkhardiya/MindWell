import React, { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { mockWellbeingTasks, mockRewards, mockUserData } from '../data/mockData';
import { 
  Trophy,
  Gift,
  CheckCircle,
  Circle,
  Flame,
  Star,
  Award,
  Coffee,
  BookOpen,
  Dumbbell,
  Sparkles
} from 'lucide-react';

const Gamification = () => {
  const [tasks, setTasks] = useState(mockWellbeingTasks);
  const [points, setPoints] = useState(mockUserData.totalPoints);

  const toggleTask = (taskId) => {
    setTasks(tasks.map(task => {
      if (task.id === taskId && !task.completed) {
        setPoints(points + task.points);
        return { ...task, completed: true };
      }
      return task;
    }));
  };

  const getRewardIcon = (title) => {
    if (title.includes('Coffee')) return Coffee;
    if (title.includes('Library')) return BookOpen;
    if (title.includes('Gym')) return Dumbbell;
    return Gift;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            Gamification & Rewards
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Earn Points, Build Habits
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Complete daily wellbeing tasks and earn points to redeem exciting rewards
          </p>
        </div>

        {/* Points Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="bg-gradient-to-br from-amber-400 to-orange-500 border-0 rounded-2xl p-6 text-white shadow-xl">
            <div className="flex items-center gap-3 mb-2">
              <Trophy className="w-8 h-8" />
              <h3 className="text-lg font-semibold">Total Points</h3>
            </div>
            <p className="text-4xl font-bold">{points}</p>
            <p className="text-sm text-amber-100 mt-1">Keep earning!</p>
          </Card>

          <Card className="bg-gradient-to-br from-blue-400 to-indigo-500 border-0 rounded-2xl p-6 text-white shadow-xl">
            <div className="flex items-center gap-3 mb-2">
              <Flame className="w-8 h-8" />
              <h3 className="text-lg font-semibold">Current Streak</h3>
            </div>
            <p className="text-4xl font-bold">{mockUserData.streakDays} days</p>
            <p className="text-sm text-blue-100 mt-1">Don't break it!</p>
          </Card>

          <Card className="bg-gradient-to-br from-purple-400 to-pink-500 border-0 rounded-2xl p-6 text-white shadow-xl">
            <div className="flex items-center gap-3 mb-2">
              <Star className="w-8 h-8" />
              <h3 className="text-lg font-semibold">Level</h3>
            </div>
            <p className="text-4xl font-bold">5</p>
            <Progress value={65} className="h-2 mt-3 bg-purple-300" />
            <p className="text-sm text-purple-100 mt-1">65% to Level 6</p>
          </Card>
        </div>

        {/* Wellbeing Tasks Section */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Sparkles className="w-6 h-6 text-blue-600" />
            <h2 className="text-3xl font-bold text-gray-900">
              Today's Wellbeing Tasks
            </h2>
          </div>
          <p className="text-gray-600 mb-6">
            Complete these personalized tasks based on your wearable data to improve your wellbeing and earn points
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tasks.map((task) => (
              <Card 
                key={task.id} 
                className={`p-6 border-2 rounded-2xl transition-all ${
                  task.completed 
                    ? 'bg-green-50 border-green-200 opacity-75' 
                    : 'bg-white border-blue-100 hover:shadow-lg hover:border-blue-200'
                }`}
              >
                <div className="flex items-start gap-4">
                  <button
                    onClick={() => toggleTask(task.id)}
                    className="flex-shrink-0 mt-1"
                    disabled={task.completed}
                  >
                    {task.completed ? (
                      <CheckCircle className="w-8 h-8 text-green-600" />
                    ) : (
                      <Circle className="w-8 h-8 text-gray-300 hover:text-blue-600 transition-colors" />
                    )}
                  </button>
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className={`text-lg font-bold ${task.completed ? 'text-gray-500' : 'text-gray-900'}`}>
                        {task.title}
                      </h3>
                      <Badge className={`${
                        task.category === 'Physical' ? 'bg-green-100 text-green-700' :
                        task.category === 'Mental' ? 'bg-purple-100 text-purple-700' :
                        task.category === 'Sleep' ? 'bg-indigo-100 text-indigo-700' :
                        'bg-cyan-100 text-cyan-700'
                      }`}>
                        {task.category}
                      </Badge>
                    </div>
                    
                    <p className={`text-sm mb-3 ${task.completed ? 'text-gray-500' : 'text-gray-600'}`}>
                      {task.description}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Award className="w-4 h-4 text-amber-500" />
                        <span className="text-sm font-bold text-amber-600">
                          +{task.points} points
                        </span>
                      </div>
                      {!task.completed && (
                        <span className="text-xs text-gray-500 italic">
                          {task.suggestedReason}
                        </span>
                      )}
                    </div>
                    
                    {task.completed && (
                      <div className="mt-3 text-sm text-green-600 font-medium">
                        ✓ Completed! Great job!
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* How It Works */}
        <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-100 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            How Wellbeing Gamification Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 text-white font-bold">
                  1
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Smart Task Suggestions</p>
                  <p className="text-sm text-gray-600">
                    Tasks are auto-suggested based on your wearable data. If you're low on sleep, you'll get sleep-related tasks.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 text-white font-bold">
                  2
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Complete & Earn</p>
                  <p className="text-sm text-gray-600">
                    Finish tasks to earn points. More challenging tasks give more points.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 text-white font-bold">
                  3
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Build Streaks</p>
                  <p className="text-sm text-gray-600">
                    Maintain daily completion streaks for bonus multipliers and exclusive rewards.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 text-white font-bold">
                  4
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Redeem Rewards</p>
                  <p className="text-sm text-gray-600">
                    Use points for cafeteria coupons, hostel benefits, and wellness perks.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Rewards Section */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <Gift className="w-6 h-6 text-purple-600" />
            <h2 className="text-3xl font-bold text-gray-900">
              Available Rewards
            </h2>
          </div>
          <p className="text-gray-600 mb-6">
            Redeem your points for real-world benefits at your institution
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockRewards.map((reward) => {
              const Icon = getRewardIcon(reward.title);
              const canAfford = points >= reward.points;
              
              return (
                <Card 
                  key={reward.id}
                  className={`p-6 border-2 rounded-2xl transition-all ${
                    reward.available && canAfford
                      ? 'bg-white border-purple-200 hover:shadow-lg hover:border-purple-300'
                      : 'bg-gray-50 border-gray-200 opacity-60'
                  }`}
                >
                  <div className={`w-14 h-14 ${
                    reward.available && canAfford ? 'bg-purple-100' : 'bg-gray-200'
                  } rounded-2xl flex items-center justify-center mb-4`}>
                    <Icon className={`w-7 h-7 ${
                      reward.available && canAfford ? 'text-purple-600' : 'text-gray-400'
                    }`} />
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {reward.title}
                  </h3>
                  
                  <p className="text-sm text-gray-600 mb-4">
                    {reward.description}
                  </p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1">
                      <Award className="w-4 h-4 text-amber-500" />
                      <span className="text-lg font-bold text-amber-600">
                        {reward.points}
                      </span>
                    </div>
                    {!reward.available && (
                      <Badge className="bg-gray-200 text-gray-600 text-xs">
                        Coming Soon
                      </Badge>
                    )}
                  </div>
                  
                  <Button 
                    className={`w-full ${
                      reward.available && canAfford
                        ? 'bg-purple-600 hover:bg-purple-700 text-white'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                    disabled={!reward.available || !canAfford}
                  >
                    {!canAfford ? `Need ${reward.points - points} more` : 'Redeem'}
                  </Button>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Partner Rewards Note */}
        <Card className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-6 mt-12">
          <div className="flex items-start gap-4">
            <Gift className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Institution Partnership Rewards
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Rewards are redeemable only within your institution's campus (cafeteria, library, gym, etc.). 
                In actual deployment, institutions can partner with local vendors for additional reward options. 
                <strong className="block mt-2">This demo shows conceptual rewards only - no real payment processing.</strong>
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Gamification;
