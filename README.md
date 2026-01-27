# SkyBridge Aviation

Private jet charter referral website targeting UHNWI seeking private aviation services.

## Overview

SkyBridge Aviation connects discerning travelers with premium private aircraft through our network of vetted charter operators. The site serves as a lead generation platform with monetization through affiliate partnerships.

## Monetization

- **Villiers Jets**: 30% commission + lifetime recurring
- **Jets & Partners**: 50/50 revenue split

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Images**: Unsplash (optimized via Next.js Image)
- **Deployment**: Vercel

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

## Deployment

The site is configured for seamless Vercel deployment:

```bash
vercel --prod
```

## Structure

```
├── app/
│   ├── layout.tsx      # Root layout with metadata
│   ├── page.tsx        # Main landing page
│   └── globals.css     # Global styles & Tailwind
├── public/             # Static assets
├── tailwind.config.js  # Custom theme (navy/gold palette)
└── next.config.js      # Next.js configuration
```

## Features

- **Hero Section**: Premium imagery with compelling value proposition
- **Value Props**: 6 key differentiators with icons
- **Fleet Access**: Aircraft categories and capabilities
- **Empty Legs**: Sample deals with affiliate links
- **Quote Form**: Lead capture with trip details
- **Trust Indicators**: Certification badges and stats

## Affiliate Integration

Update the affiliate links in `app/page.tsx`:

```typescript
const AFFILIATE_LINKS = {
  villiers: 'https://villiersjets.com/?aff=YOUR_ID',
  jetsPartners: 'https://jetsandpartners.com/?ref=YOUR_ID',
};
```

## License

Private project - All rights reserved.
