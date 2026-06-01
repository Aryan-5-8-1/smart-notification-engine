# Smart Notification Engine

A production-grade notification system built with Node.js, BullMQ, Redis, and PostgreSQL.

## Features
- Priority Queues (HIGH / NORMAL / LOW)
- Multi-channel delivery (Email, SMS, Push, Webhook)
- Retry with exponential backoff
- Dead Letter Queue
- Redis sliding window Rate Limiting
- PostgreSQL notification logs
- Fully containerized with Docker

## Tech Stack
Node.js · TypeScript · BullMQ · Redis · PostgreSQL · Docker

## Run locally

# Clone karo
git clone https://github.com/Aryan-5-8-1/smart-notification-engine.git

# Dependencies install karo
npm install

# Redis + PostgreSQL start karo
docker-compose up redis postgres

# Migration chalao (ek baar)
npx ts-node src/config/migrate.ts

# Server start karo
npx ts-node src/index.ts

## API

POST /api/notify
{
  "userId": "u123",
  "channel": "email",
  "message": "Hello!",
  "priority": "high"
}

GET /api/notify/:jobId

## Monitoring
Bull Board dashboard available at:
http://localhost:3000/admin/queues

![Bull Board Dashboard](assets/bull-board.png)