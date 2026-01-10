// Mock data for Mindwell MVP

export const mockUserData = {
  name: "Alex Kumar",
  age: 21,
  institution: "Spring Valley College",
  currentMood: "neutral",
  riskLevel: "medium",
  streakDays: 12,
  totalPoints: 450
};

export const mockDailyMetrics = {
  mood: {
    emoji: "😐",
    label: "Neutral",
    timestamp: "Today, 9:30 AM"
  },
  sleep: {
    hours: 5.5,
    quality: "poor",
    target: 7,
    timestamp: "Last night"
  },
  activity: {
    steps: 3200,
    target: 8000,
    score: 40,
    timestamp: "Today"
  },
  hydration: {
    glasses: 4,
    target: 8,
    percentage: 50,
    timestamp: "Today"
  },
  heartRate: {
    current: 78,
    resting: 68,
    status: "elevated"
  }
};

export const mockRoutineTracking = {
  hostelEntry: "11:45 PM",
  hostelExit: "7:30 AM",
  messVisits: 2,
  libraryTime: "45 mins",
  gymVisit: false
};

export const mockRiskFactors = [
  { factor: "Sleep deprivation", severity: "high", impact: "+30%" },
  { factor: "Low physical activity", severity: "medium", impact: "+15%" },
  { factor: "Irregular routine", severity: "medium", impact: "+10%" },
  { factor: "Missed meals", severity: "low", impact: "+5%" }
];

export const mockMoodHistory = [
  { date: "Mon", mood: "happy", value: 4 },
  { date: "Tue", mood: "neutral", value: 3 },
  { date: "Wed", mood: "sad", value: 2 },
  { date: "Thu", mood: "neutral", value: 3 },
  { date: "Fri", mood: "neutral", value: 3 },
  { date: "Sat", mood: "anxious", value: 2 },
  { date: "Today", mood: "neutral", value: 3 }
];

export const mockWellbeingTasks = [
  {
    id: 1,
    title: "Take a 15-minute walk",
    description: "Get some fresh air and movement",
    points: 20,
    category: "Physical",
    completed: false,
    suggestedReason: "Low activity detected"
  },
  {
    id: 2,
    title: "Drink 2 glasses of water",
    description: "Stay hydrated for better focus",
    points: 10,
    category: "Hydration",
    completed: true,
    suggestedReason: "Below hydration target"
  },
  {
    id: 3,
    title: "5-minute breathing exercise",
    description: "Calm your mind with deep breathing",
    points: 15,
    category: "Mental",
    completed: false,
    suggestedReason: "Elevated heart rate"
  },
  {
    id: 4,
    title: "Sleep by 11 PM tonight",
    description: "Get quality rest for tomorrow",
    points: 30,
    category: "Sleep",
    completed: false,
    suggestedReason: "Sleep deprivation pattern"
  }
];

export const mockRewards = [
  {
    id: 1,
    title: "Cafeteria Coffee Coupon",
    points: 100,
    description: "Free coffee at campus cafeteria",
    available: true
  },
  {
    id: 2,
    title: "Library Late Pass",
    points: 200,
    description: "Extended library hours access",
    available: true
  },
  {
    id: 3,
    title: "Gym Day Pass",
    points: 150,
    description: "Free gym access for a day",
    available: true
  },
  {
    id: 4,
    title: "Wellness Workshop Entry",
    points: 300,
    description: "Access to exclusive wellness workshop",
    available: false
  }
];

export const mockHighRiskUsers = [
  {
    id: 1,
    name: "Student A",
    age: 19,
    institution: "Spring Valley College",
    riskLevel: "high",
    riskScore: 85,
    lastUpdated: "2 hours ago",
    factors: ["Severe sleep deprivation", "Declining mood trend", "Social withdrawal"],
    status: "pending"
  },
  {
    id: 2,
    name: "Student B",
    age: 22,
    institution: "Green Hills Hostel",
    riskLevel: "high",
    riskScore: 78,
    lastUpdated: "5 hours ago",
    factors: ["Irregular routine", "Poor nutrition", "High stress indicators"],
    status: "pending"
  },
  {
    id: 3,
    name: "Student C",
    age: 20,
    institution: "Spring Valley College",
    riskLevel: "medium",
    riskScore: 62,
    lastUpdated: "1 day ago",
    factors: ["Low activity", "Mood fluctuations"],
    status: "in-progress"
  }
];

export const mockCounsellorNotes = [
  {
    userId: 1,
    counsellor: "Dr. Sarah Johnson",
    date: "2024-01-08",
    note: "Initial assessment completed. Recommended sleep hygiene improvements and scheduled follow-up."
  }
];
