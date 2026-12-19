# CloudWise

CloudWise is a cloud infrastructure planning and
cost estimation application.

## Problem Statement

Problem 2: Cloud infrastructure recommendation,
cost comparison and auto-scaling simulation.

## Technology Stack

- Next.js
- TypeScript
- Tailwind CSS
- Neon PostgreSQL
- Vercel

## Features

- Workload input form
- 24-hour traffic templates
- Cloud deployment recommendations
- Monthly cost comparison
- Auto-scaling simulation
- SLA breach analysis
- Scenario saving
- Shareable scenario URLs
- Health endpoint

## Setup

1. Clone the repository.
2. Run npm install.
3. Configure DATABASE_URL in .env.local.
4. Run npm run dev.

## API Endpoints

- GET /health
- GET /api/health
- POST /api/estimate
- POST /api/scenarios
- GET /api/scenarios
- GET /api/scenarios/[id]
- POST /api/compare
- POST /api/recommendation
- POST /api/scaling
- POST /api/scale-delay

## Deployment

Hosted on Vercel.

Live URL: ADD_AFTER_DEPLOYMENT

## Database

Neon PostgreSQL with scenarios table.

## Limitations

- Cloud prices use the assignment rate card.
- Scaling is based on a simplified hourly model.
- Authentication is not yet implemented.

## AI Declaration

AI assistance was used for code generation,
debugging, documentation and implementation guidance.

The project owner is responsible for reviewing,
testing and validating the final implementation.