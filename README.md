# HopOn ANITS

A centralized web application for managing daily college bus transportation at ANITS.

## Project overview

HopOn ANITS is a proposed campus transport system for Anil Neerukonda Institute of Technology and Sciences (ANITS). It aims to give students, faculty, drivers and transport administrators one place for allocations, trip information and transport updates. The project is in its initial planning stage (internship Week 1); no application features are built yet.

## Main user roles

| Role | Main needs |
|------|------------|
| Student | View permanent bus and route, stops, trip information and notifications |
| Faculty | View transport details and report planned absences or travel changes |
| Driver | View assigned bus, route and passenger list; report delays or breakdowns |
| Administrator | Manage users, buses, routes, stops, allocations and daily operations |

## Proposed technology stack

- **Frontend:** Next.js (React), Tailwind CSS
- **Backend:** Java, Spring Boot (proposed; pending PoC approval)
- **Database:** PostgreSQL
- **Authentication:** Spring Security with JWT
- **AI:** Gemini API
- **Deployment (proposed):** Vercel for the frontend; Render or another Java-compatible host for the backend

## Initial feature list (planned)

- Role-based login for students, faculty, drivers and administrators
- Permanent bus, route and stop details, plus transport notifications
- Faculty absence and travel-change requests
- Driver passenger lists and delay or breakdown reports
- Administrator management of users, buses, routes, stops and allocations
- Temporary replacement bus or passenger transfer during breakdowns, without changing permanent allocations
- Gemini-powered assistant that answers from the application's own database and does not invent routes, buses, schedules or ETAs

### Possible future enhancements

Live GPS tracking, online payments and route optimisation are outside the first version.

## Setup — coming soon

Installation and run instructions will be added once the frontend and backend are initialised.
