# TinkerBot 🔧

![Sanity CMS](https://img.shields.io/badge/Sanity_CMS-000000?style=for-the-badge&logo=Sanity&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Upstash Redis](https://img.shields.io/badge/Upstash_Redis-00E9A3?style=for-the-badge&logo=redis&logoColor=black)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)
![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)

## Live Demo

A fictional EdTech gaming platform featuring original educational game concepts for kids, built with Next.js and Sanity CMS.
[https://tinkerbot-games.vercel.app/](https://tinkerbot-games.vercel.app/)

## Overview

TinkerBot is a fictional EdTech gaming platform built from scratch to explore headless CMS development with Sanity and Next.js.

The project focuses on content-driven pages, SEO-friendly metadata, and social sharing capabilities. It also includes download event tracking and popularity rankings as an experiment in measuring user engagement without introducing a separate application database.

## Highlights

* Sanity CMS: Custom schema design, content modeling, GROQ queries, Studio integration, and Portable Text.

* Monorepo Architecture: Next.js application and Sanity Studio maintained within a single repository.

* Dynamic Routing: Content-driven game pages generated from Sanity documents.

* Event Tracking: Download interactions tracked with rate limiting and popularity rankings, using Upstash Redis alongside Sanity.

* Reusable UI: Shared components and consistent component architecture.

* TypeScript: Centralized type definitions and type-safe data handling.

* SEO: Dynamic metadata and page-specific SEO configuration.

* Open Graph: Dynamically generated social sharing images.

## Tech Stack

* Next.js

* React

* TypeScript

* Tailwind CSS

* Sanity CMS

* Upstash Redis

* ESLint

### Deployment

* Vercel

## Local Development

### 1. Clone the repository

```bash
git clone git@github.com:zcdev/tinkerbot.git
cd tinkerbot
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a .env.local file in the project root:

Example:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=
SANITY_API_WRITE_TOKEN=
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```
Populate the variables with your Sanity and Upstash project credentials.

### 4. Run development server

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Deployment

The project is configured for deployment on Vercel.

To generate a production build locally:

```bash
npm run build
```
## Assets

Visual assets generated with ChatGPT Images.

## License

This project is licensed under the MIT License.
