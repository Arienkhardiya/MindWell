# Mindwell - Preventive Mental Health Platform MVP
## Product Requirements Document

**Date Created:** January 10, 2025  
**Version:** 1.0  
**Status:** MVP Complete (Frontend-Only Demo)

---

## Original Problem Statement

Build a FUNCTIONAL WEB MVP for **Mindwell**, a preventive mental health website for youth (15–29), designed for ideathon presentation. The platform focuses on:
- Early detection through wearable monitoring
- Continuous support via gamification
- Preventive mental health approach
- Institutional deployment (schools, hostels, colleges)

---

## User Personas

### Primary Users
1. **Students (15-29 years)**
   - Daily mood tracking
   - Passive wearable monitoring
   - Gamified wellness tasks
   - Reward redemption

2. **Counsellors**
   - High-risk student monitoring
   - Case management
   - Intervention tracking
   - Notes and follow-up

3. **Institution Administrators**
   - Campus-wide deployment
   - Data privacy compliance
   - Integration with existing infrastructure

---

## Core Requirements (Static)

### Design Requirements
- Calm & soothing UI (soft blue/white color palette)
- Rounded cards with minimal shadows
- Friendly illustrations
- Emotion-first design approach
- NO dark or aggressive colors
- Mobile-responsive design

### Functional Requirements
1. Landing page with problem/solution overview
2. MVP flow visualization
3. Wearable tracking explanation
4. User dashboard (demo mode)
5. Gamification & rewards system
6. Counsellor monitoring interface
7. About/Impact page
8. Navigation between all pages
9. Mock data simulation
10. No authentication required (demo mode)

### Technical Requirements
- React frontend with React Router
- Shadcn UI components
- Frontend-only (no backend)
- Mock data for all features
- Fast load times
- Clean code structure

---

## What's Been Implemented

### ✅ Completed (January 10, 2025)

#### 1. Landing Page (`/`)
- Hero section with calming imagery
- Problem statement (3 cards: Rising Crisis, Lack of Early Detection, Institutional Gap)
- Solution overview (4 features: Daily Check-ins, Wearable Integration, Risk Detection, Counsellor Alert)
- MVP Architecture visualization (5-layer flow)
- CTA buttons to demo pages
- **Status:** Complete

#### 2. MVP Flow Page (`/mvp-flow`)
- 6-step preventive loop visualization
- Color-coded cards for each step
- Example indicators for each stage
- Key benefits section (Passive Monitoring, Early Alerts, Holistic Care)
- Data integration flow diagram
- **Status:** Complete

#### 3. Wearable & Tracking Page (`/wearable-tracking`)
- 6 key metrics cards:
  - Sleep cycle tracking
  - Physical activity
  - Hydration reminders
  - Stress & heart rate
  - Entry/exit tracking
  - Mess attendance
- How data powers risk detection section
- Demo disclaimer with MVP notes
- **Status:** Complete

#### 4. User Dashboard (`/dashboard`)
- Welcome header with streak & points
- Risk alert card (medium risk shown)
- Daily mood check-in (5 emoji options)
- Health metrics cards (Sleep, Activity, Hydration, Heart Rate)
- 7-day mood trend graph
- Today's routine tracking
- Risk factors detected section
- Emergency support card
- **Status:** Complete with mock data

#### 5. Gamification & Rewards (`/gamification`)
- Points overview (Total Points, Streak, Level)
- Wellbeing tasks section (4 sample tasks)
- Task completion tracking
- Smart task suggestions based on wearable data
- Rewards catalog (4 rewards)
- Points-based redemption system
- How it works explanation
- Institution partnership note
- **Status:** Complete with interactive features

#### 6. Counsellor Dashboard (`/counsellor`)
- Stats overview (High Risk, Medium Risk, Pending, In Progress)
- Flagged students list (3 mock students)
- Risk factors for each student
- Case acceptance workflow
- Case details panel
- Notes section with textarea
- Contact information
- Previous notes display
- **Status:** Complete with mock workflow

#### 7. About & Impact Page (`/about`)
- Mission statement
- Target users (Schools, Colleges, Hostels, Corporates)
- Expected impact (3 key outcomes)
- Why Mindwell works (6 benefits)
- Scalability section (Campus-level rollout, Government & CSR adoption)
- Call to action
- **Status:** Complete

#### 8. Navigation & Layout
- Sticky navigation bar with logo
- Responsive mobile menu
- Footer with emergency contacts
- Mandatory disclaimer in footer
- Active page highlighting
- Smooth page transitions
- **Status:** Complete

#### 9. Mock Data Structure (`/data/mockData.js`)
- User profile data
- Daily metrics (mood, sleep, activity, hydration, heart rate)
- Routine tracking
- Risk factors
- Mood history
- Wellbeing tasks
- Rewards catalog
- High-risk users for counsellor view
- Counsellor notes
- **Status:** Complete and modular

#### 10. Design System
- Soft blue color palette (#3B82F6, #60A5FA, #EFF6FF)
- Rounded cards (rounded-2xl, rounded-3xl)
- Consistent spacing and typography
- Hover states and transitions
- Icon system (lucide-react)
- Badge components for status
- Progress bars for metrics
- **Status:** Complete and consistent

---

## Prioritized Backlog

### P0 Features (Critical - Not Implemented)
- None (MVP complete for demo purposes)

### P1 Features (High Priority - Future Enhancements)
1. **Backend Development**
   - FastAPI backend integration
   - MongoDB database setup
   - User authentication system
   - Real data storage and retrieval
   - API endpoints for all features

2. **Real Wearable Integration**
   - Fitbit/Apple Watch API integration
   - Real-time data sync
   - Data validation and processing

3. **AI Risk Detection**
   - Machine learning model for risk scoring
   - Pattern recognition algorithms
   - Trend analysis system

### P2 Features (Medium Priority)
1. Mobile app development
2. Push notifications for counsellors
3. Advanced analytics dashboard
4. Export reports functionality
5. Multi-language support
6. Admin panel for institutions

### P3 Features (Low Priority)
1. Video counseling integration
2. Group therapy sessions
3. Peer support forums
4. Content library (articles, videos)
5. Family portal

---

## Next Tasks List

### Immediate Next Steps
1. ✅ **Present MVP at ideathon** - Website is demo-ready
2. Gather feedback from judges and potential users
3. Identify priority features based on feedback

### Phase 2 (Post-MVP)
1. Backend API development
2. Database schema design
3. User authentication implementation
4. Connect frontend to backend APIs
5. Real wearable device integration testing

### Phase 3 (Pilot)
1. Security & privacy compliance (HIPAA, GDPR)
2. Pilot program with 1-2 institutions
3. Real counsellor training
4. Data privacy agreements
5. User onboarding flows

---

## Technical Architecture (Current)

### Frontend
- **Framework:** React 19.0.0
- **Routing:** React Router DOM 7.5.1
- **UI Library:** Shadcn UI (Radix UI primitives)
- **Styling:** Tailwind CSS 3.4.17
- **Icons:** Lucide React 0.507.0
- **Form Handling:** React Hook Form 7.56.2
- **State Management:** React useState hooks

### Mock Data Layer
- Centralized in `/data/mockData.js`
- Simulates all backend responses
- Realistic data for demo purposes

### File Structure
```
/app/frontend/src/
├── components/
│   ├── ui/ (Shadcn components)
│   ├── Navbar.jsx
│   └── Footer.jsx
├── pages/
│   ├── Landing.jsx
│   ├── MVPFlow.jsx
│   ├── WearableTracking.jsx
│   ├── Dashboard.jsx
│   ├── Gamification.jsx
│   ├── Counsellor.jsx
│   └── About.jsx
├── data/
│   └── mockData.js
├── App.js
├── App.css
└── index.css
```

---

## Design Guidelines Followed

### Color Palette
- Primary Blue: #3B82F6 (blue-600)
- Light Blue: #60A5FA (blue-400)
- Very Light Blue: #EFF6FF (blue-50)
- White: #FFFFFF
- Text Gray: #1F2937 (gray-900)
- Secondary Text: #6B7280 (gray-600)

### Typography
- Headings: Bold, large sizes (text-3xl to text-5xl)
- Body: Regular weight, readable sizes
- No emoji icons in production UI (lucide-react used instead)

### Component Patterns
- Cards: rounded-2xl with 2px borders
- Buttons: Rounded corners, clear hover states
- Badges: Rounded-full for status indicators
- Progress bars: 2px height with smooth transitions

### Avoided
- Dark purple/pink gradients
- Aggressive or vibrant color combinations
- Complex multi-layer gradients
- AI emoji icons (🤖💭🧠 etc.)
- Center-aligned text layouts

---

## Success Metrics (For Real Deployment)

### User Engagement
- Daily active users
- Mood check-in completion rate
- Wellness task completion rate
- Reward redemption rate

### Mental Health Impact
- Number of early interventions
- Crisis prevention rate
- User-reported wellbeing improvements

### Counsellor Efficiency
- Average response time to high-risk alerts
- Case resolution rate
- Counsellor satisfaction scores

### Institutional Adoption
- Number of partner institutions
- Student coverage rate
- Retention rate

---

## MVP Demo Notes

**Important:** This is a frontend-only MVP with simulated data for ideathon demonstration purposes.

### What Works
✅ All 7 pages fully functional  
✅ Navigation between pages  
✅ Interactive UI elements (mood selection, task completion)  
✅ Responsive design  
✅ Mock data visualization  
✅ Counsellor workflow simulation  

### What's Mocked
⚠️ All wearable data  
⚠️ Risk detection algorithms  
⚠️ User authentication  
⚠️ Backend APIs  
⚠️ Real-time notifications  
⚠️ Data persistence  

### Disclaimers Included
- Footer disclaimer about medical professional care
- Wearable tracking page MVP disclaimer
- Gamification rewards institutional partnership note
- Counsellor dashboard mock data notice

---

## Maintenance Log

| Date | Change | Status |
|------|--------|--------|
| Jan 10, 2025 | Initial MVP development - All 7 pages created | Complete |
| Jan 10, 2025 | Mock data structure implemented | Complete |
| Jan 10, 2025 | Design system implemented (soft blue theme) | Complete |
| Jan 10, 2025 | Screenshots verified - All pages working | Complete |

---

**End of PRD v1.0**
