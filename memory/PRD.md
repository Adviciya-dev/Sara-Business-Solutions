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
- Quick Assessment Quiz (5 steps)
- Admin dashboard with leads/analytics
- Full light/dark theme toggle
- Bilingual EN/AR with RTL support
- Command palette (Cmd+K)
- SEO/AEO/GEO optimization

## What's Been Implemented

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

### Phase 3 - Content & Quiz Enhancements ✅ (Feb 18, 2026)
- [x] **Quick Assessment Quiz** - 5-step interactive funnel:
  - Step 1: Industry selection (Government, Healthcare, Logistics, Retail, Construction, Other)
  - Step 2: Company size (1-10, 11-50, 51-200, 201-1000, 1000+)
  - Step 3: Challenge selection (Visa, HR, Fleet, Communication, Marketing, Automation)
  - Step 4: Timeline (Immediately, Within month, Within 3 months, Exploring)
  - Step 5: Budget range
  - Results: Personalized service recommendations with match percentage
- [x] **Blog Content** - 6 detailed articles:
  - MUQEEM Visa Management
  - AI-Powered HR with BAYZAT
  - Fleet Optimization with RASID (40% cost reduction case study)
  - SEO/AEO/GEO Complete Guide
  - Kaleem AI Assistant Introduction
  - Cloud PBX Business Communication
- [x] **Optimized Chatbot Responses** - Concise, bullet-point format
- [x] **Fixed All 6 Service Categories** visible in homepage sections
- [x] **Reduced Whitespace** - Standard spacing between sections
- [x] **Mobile Responsive** - Verified on 375x812 viewport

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
1. **QuickAssessmentQuiz.js** - 5-step interactive quiz with recommendations
2. **WhatsAppButton.js** - Enhanced with glow animations, tooltip, online indicator
3. **FloatingLeadForm.js** - 3-step multi-step wizard with progress bar
4. **LeadFormSection.js** - Homepage lead capture with floating decorations
5. **ChatbotWidget.js** - Clean UI with quick actions, GPT-5.2 integration
6. **HomePage.js** - Main landing page with all sections
7. **services.json** - Expanded with features/benefits for all services
8. **blogs.json** - 6 detailed blog articles

## API Endpoints
- POST /api/auth/login - Admin authentication
- GET /api/auth/validate - Token validation
- POST /api/leads - Create new lead
- GET /api/leads - Get leads (authenticated)
- POST /api/chat - Chatbot conversation (GPT-5.2 with concise responses)
- GET /api/chat/history/{session_id} - Chat history
- POST /api/wizard/recommend - Get service recommendations
- GET /api/analytics - Dashboard stats (authenticated)
- POST /api/newsletter/subscribe - Newsletter signup

## Prioritized Backlog

### P0 (Critical) - COMPLETE ✅
- All MVP features
- UI/UX enhancements
- Quiz & content features

### P1 (High Priority - Next Phase)
- [ ] Complete Arabic translations (expand coverage)
- [ ] Individual blog article pages with full content
- [ ] Case study detail pages
- [ ] Structured data (JSON-LD) for SEO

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

### Phase 4 - Light Theme Bug Fix ✅ (Dec 2025)
- [x] **Fixed Light Theme Visibility Issues** across all pages:
  - HomePage, ContactPage, ServicesPage, BlogsPage
  - CareersPage, WhoWeArePage, SuccessStoriesPage
  - ServiceDetailPage, CategoryPage
  - WizardSection, Footer
- [x] Replaced hardcoded `bg-sara-surface` with theme-aware `bg-gray-50 dark:bg-sara-surface`
- [x] All form labels, buttons, and text now visible in light mode
- [x] Theme toggle (theme-switcher) working correctly

## Testing Status
- Backend: 100% (21/21 tests passed)
- Frontend: 100% verified (light/dark theme)
- Mobile: Verified on 375x812 viewport
- Test reports: 
  - /app/test_reports/iteration_3.json
  - /app/test_reports/iteration_4.json (Light Theme Fix)

## Files Structure
```
/app/
├── backend/
│   ├── server.py           # FastAPI backend
│   ├── .env                 # Environment variables
│   └── tests/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── QuickAssessmentQuiz.js
│   │   │   ├── WhatsAppButton.js
│   │   │   ├── FloatingLeadForm.js
│   │   │   ├── LeadFormSection.js
│   │   │   ├── ChatbotWidget.js
│   │   │   └── ...
│   │   ├── pages/
│   │   │   └── HomePage.js
│   │   └── data/
│   │       ├── services.json
│   │       └── blogs.json
│   └── public/
└── memory/
    └── PRD.md
```
