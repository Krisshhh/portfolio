# Portfolio

Krish Lakhani's personal site. Next.js 14, TypeScript, Tailwind CSS, Framer Motion.

## Run locally

```bash
npm install
cp .env.example .env.local   # add your Web3Forms key
npm run dev
```

## Content

Edit [`lib/content.ts`](lib/content.ts) for copy, projects, and skills. Project demo animations live in [`components/ProjectDemos.tsx`](components/ProjectDemos.tsx).

## Before deploying

Add your live domain to the allowed domains list on your [Web3Forms](https://web3forms.com) access key, or the contact form fails silently on production.
