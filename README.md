# Discovery Challenge Platform

A modern landing page for connecting cities with startups through an engaging challenge platform.

## Features

- **Hero Section**: Eye-catching headline with clear value proposition
- **Pricing Tiers**: Two tier options (Blueprint and Foundation) with detailed features
- **FAQ Section**: Interactive accordion with common questions
- **Social Proof**: Stats and testimonials to build trust
- **Responsive Design**: Mobile-first approach with Tailwind CSS

## Tech Stack

- **Next.js 16**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS v3**: Utility-first CSS framework
- **React**: UI component library

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Project Structure

```
discoverychallenge/
├── app/
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Landing page
│   └── globals.css       # Global styles
├── components/
│   ├── Button.tsx        # Reusable button component
│   ├── PricingCard.tsx   # Pricing tier card component
│   └── FAQItem.tsx       # FAQ accordion item
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## Pricing Tiers

### Blueprint ($2,500/month)
- Post up to 3 problems per month
- Receive and review applications
- Email support
- Problem visibility to relevant companies

### Foundation ($7,500/month) - Recommended
- Post up to 12 problems per month
- Priority search placement
- Smart matching algorithm
- Detailed analytics and reports
- Help writing problems
- Quarterly strategy calls
- Direct connections to top matches

## Design Features

- Clean, modern UI with gradient backgrounds
- Interactive hover states on cards and buttons
- Smooth transitions and animations
- Accessible color contrast
- Mobile-responsive layout
