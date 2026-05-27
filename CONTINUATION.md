# CV Maker Project - Continuation Guide

## Project Overview
A React webapp for tailoring CVs to job vacancies and generating PDFs. The user provides job descriptions, and Claude Code tailors the CV JSON files which the webapp consumes.

## Running the App
```bash
cd C:\Projects\cv-maker
npm run dev
# Open http://localhost:3000 (or 3001 if 3000 is in use)
```

## Architecture
- **Frontend**: React + Vite
- **PDF Generation**: @react-pdf/renderer
- **Data Flow**: Claude Code edits JSON files → Webapp reads and generates PDF
- **No AI calls from webapp** - all AI processing happens in Claude Code conversations

## Key Files

### CV Data Files (in public/ folder)
| File | Purpose |
|------|---------|
| `cv-sample-staff-po.json` | Staff Product Owner version |
| `cv-sample-product-manager.json` | Senior Product Manager version |
| `cv-sample-engineering-manager.json` | Engineering Manager version |

### Source Files
| File | Purpose |
|------|---------|
| `cv-base.json` | Master file with ALL bullet points (never change dates) |
| `src/components/CVDocument.jsx` | PDF template with styling |
| `src/App.jsx` | Main React component with tab navigation |
| `src/profile-base64.js` | Profile photo as base64 string |

### Configuration
- `public/profile2.png` - Profile photo
- `CONTINUATION.md` - This file

## User Information (Rui Rego)

### Personal
- **Name**: Rui Rego
- **Phone**: +351 912335400
- **Email**: ruimprego@proton.me
- **LinkedIn**: https://www.linkedin.com/in/ruimprego

### Biography
"I'm an individual who grew in the cozy place that is Portugal and have spent most of my professional career as a Front-End Developer. From the first time I worked with a Product Owner/Manager on, I knew that I wanted to take a step into the direction of that career's path, and there's no better time than now to make it happen!"

## Career Timeline (DO NOT CHANGE DATES)
| Company | Position | Start | End |
|---------|----------|-------|-----|
| LastPass | Staff Product Owner | 2025-10 | present |
| LastPass | Senior Product Owner | 2024-10 | 2025-10 |
| Bosch | Product Owner | 2023-10 | 2024-10 |
| Blip.pt | Scrum Master | 2020-10 | 2023-09 |
| Blip.pt | Front-End Developer | 2018-11 | 2020-09 |
| SQA Consulting | Software Engineer | 2018-01 | 2018-08 |
| Prozis | Front-End Developer | 2017-03 | 2017-12 |
| Readiness IT | System Analyst | 2016-06 | 2017-02 |

## Education (no dates in CV)
- Universidade de Aveiro — Novas Tecnologias da Comunicação
- Escola Secundária de Estarreja — Computer Studies

## CV Versions Available

### 1. Staff Product Owner
- **Title**: Staff Product Owner
- **Focus**: AI workflows, team leadership, cross-functional alignment
- **File**: `cv-sample-staff-po.json`

### 2. Senior Product Manager
- **Title**: Senior Product Manager
- **Focus**: Product strategy, roadmap, stakeholder management
- **File**: `cv-sample-product-manager.json`

### 3. Engineering Manager
- **Title**: Engineering Manager
- **Focus**: Technical leadership, team building, agile practices
- **File**: `cv-sample-engineering-manager.json`

## PDF Template Design

### Layout
- **Two-column**: Sidebar (30%) + Main content (70%)
- **Sidebar**: Photo, name, contact, core competencies, technical background, education
- **Main**: Professional summary, detailed experience (4 roles), earlier experience (condensed)

### Color Scheme
- Primary: #1e3a5f (deep navy)
- Secondary: #4a6fa5 (slate blue)
- Accent: #a8c5e2 (light blue)
- Text: #2d3748

### Typography
- Font: Helvetica (built-in, ATS-friendly)
- Section titles: 10pt bold uppercase
- Body: 8-9pt
- Line height: 1.5-1.6

## Workflow for Tailoring CVs

1. **User provides**: Job vacancy description
2. **Claude Code**:
   - Reads `cv-base.json` for all available content
   - Curates relevant bullets (3-5 per role)
   - Writes tailored summary with keywords
   - Updates appropriate `cv-sample-*.json` file
   - Copies to `public/` folder
3. **User**: Refreshes browser, previews, downloads PDF

## Rules
- **NEVER change dates** - startDate and endDate are immutable
- **Tailor bullets** - Select relevant ones, adjust wording for keywords
- **Summary** - Write fresh summary matching target role
- **10+ years experience** - Use this in all summaries
- **ATS optimization** - Clear headers, action verbs, keywords

## Skills by Role

### Product Manager / Staff PO
- Product Strategy, Roadmap Development, Stakeholder Management
- Agile/Scrum, Cross-functional Leadership, Backlog Management
- AI Tool Adoption, Team Mentoring, Process Optimization

### Engineering Manager
- Technical Leadership, Team Building, Code Review
- Mentoring, Agile/Scrum, Sprint Planning
- Technical Strategy, Cross-functional Collaboration

## Quick Commands

```bash
# Start dev server
npm run dev

# Update profile photo (if changed)
node -e "const fs=require('fs');const img=fs.readFileSync('public/profile2.png');fs.writeFileSync('src/profile-base64.js','export const profileImage = \"data:image/png;base64,'+img.toString('base64')+'\";');"

# Copy base to all samples (reset)
cp cv-base.json cv-sample-staff-po.json
cp cv-base.json cv-sample-product-manager.json
cp cv-base.json cv-sample-engineering-manager.json
```

## Known Issues / Notes
- Dev server may run on port 3001 if 3000 is occupied
- Profile photo is embedded as base64 in `src/profile-base64.js`
- Earlier experiences (4+ jobs back) shown condensed without bullets
- Education shown in sidebar without dates