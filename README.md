# Aaron Shen - Personal Website

A modern, Apple-inspired personal website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Clean, Minimal Design**: Inspired by Apple.com's aesthetic
- **Interactive Timeline**: Explore my professional journey with an expandable timeline
- **Skills Showcase**: Organized display of technical and soft skills
- **Blog Section**: Ready for your future blog posts
- **Fully Responsive**: Works beautifully on all devices
- **Smooth Animations**: Powered by Framer Motion

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd personal-website
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── app/
│   ├── globals.css      # Global styles
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Home page
├── components/
│   ├── Navigation.tsx   # Navigation bar
│   ├── Hero.tsx         # Hero section
│   ├── About.tsx        # About section with timeline
│   ├── Skills.tsx       # Skills section
│   ├── Blog.tsx         # Blog section
│   └── Footer.tsx       # Footer with contact info
└── package.json
```

## Customization

- Update personal information in the respective component files
- Add blog posts in `components/Blog.tsx`
- Modify timeline items in `components/About.tsx`
- Adjust colors and styling in `tailwind.config.ts` and component files

## Build for Production

```bash
npm run build
npm start
```

## Technologies Used

- **Next.js 14**: React framework
- **TypeScript**: Type safety
- **Tailwind CSS**: Styling
- **Framer Motion**: Animations

