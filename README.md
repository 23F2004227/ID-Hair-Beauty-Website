# ID Hair and Beauty Website

## Overview

A responsive website for ID Hair and Beauty, a hair and beauty salon in Railway Estate, Townsville. It presents the salon, its services, gallery, reviews, opening hours, and contact and booking options.

## Features

- Salon information and service listings
- Image gallery and scrolling salon photo showcase
- Customer reviews and opening hours
- Appointment links, phone contact, directions, and WhatsApp
- Responsive navigation and accessible page navigation

## Technologies

- React 19 and TypeScript
- TanStack Start and TanStack Router
- Vite
- Tailwind CSS 4
- TanStack Query
- Lucide React icons

## Project structure

```text
public/
  images/             Website photography
src/
  components/site/    Salon website sections and shared site components
  components/ui/      Reusable interface components
  config/             Site configuration
  content/            Website content
  routes/             Application routes and root layout
  styles.css          Global styles
```

## Local development

Requirements: Node.js and npm.

```sh
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Production build

```sh
npm run build
```

To preview the production build locally:

```sh
npm run preview
```

## Vercel deployment

The repository does not include Vercel-specific deployment configuration. Before deploying, configure the project for a Vercel-compatible TanStack Start/Nitro target. The build command is `npm run build`; confirm the deployment target and generated output in Vercel project settings. The current Nitro setup defaults to a Cloudflare target, so it may need to be changed for Vercel.
