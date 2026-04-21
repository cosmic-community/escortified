# Escortified Blog

![App Preview](https://imgix.cosmicjs.com/f7b79f70-3d6a-11f1-a386-4d54a5265133-autopilot-photo-1530103862676-de8c9debad1d-1776766505696.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern blog platform for Escortified, built with Next.js 16 and Cosmic CMS.

## Features
- 📝 Blog posts with rich content and featured images
- 👤 Author profiles with bio
- 🏷️ Category-based content organization
- 📱 Fully responsive design
- ⚡ Server-side rendering with Next.js App Router
- 🎨 Clean, modern UI with Tailwind CSS

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69e74de390067b42f59fc83a&clone_repository=69e74ec190067b42f59fc86a)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a professional services company with services offered, team members (including photos and bios), case studies, and client testimonials."

### Code Generation Prompt

> Build a Next.js application for a company website called "Escortified". The content is managed in Cosmic CMS with the following object types: authors, categories, posts. Create a beautiful, modern, responsive design with a homepage and pages for each content type.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used
- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- Cosmic SDK

## Getting Started

### Prerequisites
- Bun installed
- A Cosmic account with bucket configured

### Installation
```bash
bun install
bun run dev
```

## Cosmic SDK Examples

```typescript
// Fetch all posts with depth
const { objects: posts } = await cosmic.objects
  .find({ type: 'posts' })
  .depth(1)
```

## Cosmic CMS Integration
This app uses three content types: posts, authors, and categories. All content is fetched server-side for optimal performance.

## Deployment Options
- Vercel (recommended)
- Netlify

<!-- README_END -->