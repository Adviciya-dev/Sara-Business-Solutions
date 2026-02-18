# SARA Business Solutions - Product Requirements Document

## Original Problem Statement
Build a world-class, enterprise-grade website for SARA Business Solutions – a Saudi company providing digital business and government solutions (government portals, HR, fleet management, telecom, advanced tech & AI). The site must match or exceed top global SaaS products in UI, UX, motion, performance, accessibility, and AI features.

## User Personas
1. **Saudi Enterprise IT Managers** - Looking for integrated digital solutions
2. **HR Directors** - Seeking payroll, benefits, and employee management tools
3. **Fleet Managers** - Need vehicle tracking and logistics optimization
4. **Government Contractors** - Require visa compliance and government portal access
5. **C-Level Executives** - Want command center view of all business operations

## Core Requirements (Static)
- Premium hero with animated control deck visual
- Mega menu with 6 service categories (glassmorphism)
- AI Chatbot "Kaleem" powered by GPT-5.2
- Multi-step "Find My Solution" wizard
- Admin dashboard with leads/analytics
- Full light/dark theme toggle
- Bilingual EN/AR with RTL support
- Command palette (Cmd+K)
- SEO/AEO/GEO optimization

## What's Been Implemented (Feb 2026)

### Phase 1 - MVP Complete ✅
- [x] React app with lazy loading and code splitting
- [x] Theme system (dark/light) with localStorage persistence
- [x] Language system (EN/AR) with RTL support
- [x] Premium hero section with animated floating cards
- [x] Service Universe section (6 categories)
- [x] Mega menu with glassmorphism effect
- [x] All 6 category pages with service cards
- [x] 13+ individual service detail pages
- [x] Contact form with lead capture
- [x] AI Chatbot "Kaleem" with GPT-5.2 integration
- [x] "Find My Solution" wizard with recommendations
- [x] Command palette (Cmd+K)
- [x] Admin dashboard with login (username/password)
- [x] Admin leads management
- [x] Admin analytics with charts
- [x] Success Stories page
- [x] Blog/Insights page
- [x] Resources page
- [x] Careers page
- [x] Who We Are page
- [x] Custom 404 page
- [x] Responsive design
- [x] Backend API (FastAPI + MongoDB)

### Phase 2 - UI/UX Enhancements ✅ (Feb 18, 2026)
- [x] Enhanced WhatsApp button with pulsing glow animation and tooltip
- [x] Multi-step floating lead form (3 steps: info, interest, message)
- [x] Lead form section on homepage with floating decorations
- [x] Improved chatbot "Kaleem" with quick action buttons
- [x] Trust badges section with animated stats
- [x] Expanded services.json with detailed content (features, benefits)
- [x] Removed Emergent branding
- [x] Added more floating animations and framer elements throughout
- [x] Verified dark/light theme visibility on all components

## Tech Stack
- **Frontend**: React 18 with React Router, Framer Motion, TailwindCSS
- **Backend**: FastAPI, Python 3.x
- **Database**: MongoDB
- **AI**: OpenAI GPT-5.2 via Emergent Integrations
- **UI Components**: shadcn/ui

## Admin Credentials
- Username: admin
- Password: sara@admin2024

## Key Components
1. **WhatsAppButton.js** - Enhanced with glow animations, tooltip, online indicator
2. **FloatingLeadForm.js** - 3-step multi-step wizard with progress bar
3. **LeadFormSection.js** - Homepage lead capture with floating decorations
4. **ChatbotWidget.js** - Clean UI with quick actions, GPT-5.2 integration
5. **HomePage.js** - Main landing page with all sections
6. **services.json** - Expanded with features/benefits for all services

## API Endpoints
- POST /api/auth/login - Admin authentication
- GET /api/auth/validate - Token validation
- POST /api/leads - Create new lead
- GET /api/leads - Get leads (authenticated)
- POST /api/chat - Chatbot conversation (GPT-5.2)
- GET /api/chat/history/{session_id} - Chat history
- POST /api/wizard/recommend - Get service recommendations
- GET /api/analytics - Dashboard stats (authenticated)
- POST /api/newsletter/subscribe - Newsletter signup

## Prioritized Backlog

### P0 (Critical) - COMPLETE ✅
- All MVP features
- UI/UX enhancements

### P1 (High Priority - Next Phase)
- [ ] Real Arabic translations (currently using partial translations)
- [ ] Blog CMS integration
- [ ] Newsletter email automation
- [ ] Case study detail pages
- [ ] Structured data (JSON-LD)
- [ ] Sitemap.xml and robots.txt optimization

### P2 (Medium Priority)
- [ ] Advanced analytics (Google Analytics integration)
- [ ] A/B testing for CTAs
- [ ] Lead scoring system
- [ ] Email notifications for new leads
- [ ] Export leads to CSV

### P3 (Nice to Have)
- [ ] Multi-user admin roles
- [ ] Calendar integration for booking
- [ ] Video backgrounds on hero
- [ ] Case study filtering
- [ ] Blog search functionality

## Testing Status
- Backend: 100% (21/21 tests passed)
- Frontend: 100% verified
- Test report: /app/test_reports/iteration_2.json

## Files Structure
```
/app/
├── backend/
│   ├── server.py           # FastAPI backend
│   ├── .env                 # Environment variables
│   └── tests/
│       └── test_sara_api.py # API tests
├── frontend/
│   ├── src/
│   │   ├── components/      # UI components
│   │   │   ├── WhatsAppButton.js
│   │   │   ├── FloatingLeadForm.js
│   │   │   ├── LeadFormSection.js
│   │   │   ├── ChatbotWidget.js
│   │   │   └── ...
│   │   ├── pages/           # Page components
│   │   │   └── HomePage.js
│   │   └── data/
│   │       └── services.json
│   └── public/
│       └── index.html
└── memory/
    └── PRD.md
```
