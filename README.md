
# HopOn ANITS

A campus transportation management platform designed for Anil Neerukonda Institute of Technology and Sciences (ANITS).

**Project ID:** TBI-26201374
**Development Stage:** Week 2 — Frontend Implementation

## Project Overview

HopOn ANITS aims to simplify campus transportation management by connecting students, faculty, bus drivers and transport administrators through a centralized platform.

The platform is intended to support bus allocations, route information, transportation announcements and communication.

## Week 2 Implementation

The Week 2 milestone focuses on establishing the frontend application and implementing its initial user interface.

Completed work:

- Initialised a Next.js frontend using JavaScript and Tailwind CSS.
- Created reusable Navbar, Hero, Card and Footer components.
- Implemented four application routes.
- Built the homepage using reusable components.
- Implemented dashboard, about and login interfaces.
- Applied a consistent navy, white and emerald visual theme.
- Tested responsive behaviour using browser mobile emulation.
- Created five Figma wireframes for the planned application experience.

## Technology Stack

### Frontend
- Next.js 16.5.3
- React
- JavaScript
- Tailwind CSS v4
- Next.js App Router

### Planned Backend
- Java
- Spring Boot
- PostgreSQL

### Planned AI Integration
- Gemini API

## Application Architecture

The frontend follows a component-based structure using the Next.js App Router.

```text
frontend/
└── src/
    ├── app/
    │   ├── page.js
    │   ├── layout.js
    │   ├── globals.css
    │   ├── about/
    │   │   └── page.js
    │   ├── dashboard/
    │   │   └── page.js
    │   └── login/
    │       └── page.js
    └── components/
        ├── Navbar.js
        ├── Hero.js
        ├── Card.js
        └── Footer.js
```

## Application Routes

| Route | Description |
|---|---|
| `/` | Homepage and HopOn introduction |
| `/dashboard` | Student transportation dashboard interface |
| `/about` | Project information |
| `/login` | Login interface placeholder |

## Reusable Components

- **Navbar:** Provides consistent application navigation.
- **Hero:** Displays the homepage introduction and primary actions.
- **Card:** Provides reusable feature and information cards.
- **Footer:** Provides consistent footer content.

## Running the Project Locally

### Prerequisites

- Node.js
- npm
- Git
- Visual Studio Code (recommended)

### Installation

Clone the repository:

```bash
git clone https://github.com/sumaiya-ds/hopon-anits.git
cd hopon-anits/frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open:

http://localhost:3000

## Design Documentation

Five Figma wireframes were prepared for:

1. Home
2. Transportation Dashboard
3. Route Details
4. Login
5. AI Transport Assistant

The wireframes represent the planned user interface and design direction.

## Current Limitations

The current milestone is a frontend implementation.

- Backend services are not yet integrated.
- Authentication is not functional.
- Bus allocations and route information are placeholder interface content.
- AI assistant functionality is not yet connected to Gemini.
- Database integration is pending.

## Future Development

Planned development includes:

- Spring Boot REST API integration.
- PostgreSQL database implementation.
- Role-based authentication and authorisation.
- Bus, route and passenger allocation management.
- Driver transportation updates.
- Gemini-powered transport assistance.

## Repository

GitHub: https://github.com/sumaiya-ds/hopon-anits

**Project:** HopOn ANITS
**Project ID:** TBI-26201374
**Institution:** Anil Neerukonda Institute of Technology and Sciences
