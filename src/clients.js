// Each client carries its own theme tokens (colors + fonts) and content.
// The theme is applied as CSS custom properties on the showcase wrapper so
// every client renders with a distinct, self-contained look.

export const clients = [
  {
    id: 'sweet-crumbs',
    name: 'Sweet Crumbs',
    tagline: 'Bakery',
    theme: {
      '--c-bg': '#fff8f0',
      '--c-surface': '#ffffff',
      '--c-primary': '#d6336c',
      '--c-primary-strong': '#a61e4d',
      '--c-accent': '#ffd43b',
      '--c-text': '#5c2b29',
      '--c-muted': '#9c6b5e',
      '--c-hero-from': '#ffe3ec',
      '--c-hero-to': '#fff0d6',
      '--font-display': "'Pacifico', cursive",
      '--font-body': "'Poppins', sans-serif",
      '--radius': '22px',
    },
    hero: {
      eyebrow: 'Freshly baked, every morning',
      title: 'Warm bakes that taste like home',
      subtitle:
        'Artisan sourdough, buttery croissants, and celebration cakes made from scratch with local ingredients.',
      cta: 'Order a Treat',
    },
    features: [
      { icon: '🥐', title: 'Baked Daily', text: 'Everything leaves the oven before sunrise — never frozen, never reheated.' },
      { icon: '🌾', title: 'Local Grain', text: 'We mill flour from farms within 50 miles for a richer, fresher crumb.' },
      { icon: '🎂', title: 'Custom Cakes', text: 'Tell us the occasion and our pastry chefs design something unforgettable.' },
    ],
  },
  {
    id: 'sterling-associates',
    name: 'Sterling & Associates',
    tagline: 'Law Firm',
    theme: {
      '--c-bg': '#f7f8fa',
      '--c-surface': '#ffffff',
      '--c-primary': '#1f3a5f',
      '--c-primary-strong': '#15294a',
      '--c-accent': '#b08d57',
      '--c-text': '#1b2733',
      '--c-muted': '#5f6b7a',
      '--c-hero-from': '#eef1f6',
      '--c-hero-to': '#e3e8f0',
      '--font-display': "'Playfair Display', serif",
      '--font-body': "'Inter', sans-serif",
      '--radius': '4px',
    },
    hero: {
      eyebrow: 'Trusted counsel since 1986',
      title: 'Decisive advocacy for what matters most',
      subtitle:
        'A full-service firm in corporate, real estate, and litigation — guiding clients with clarity and resolve.',
      cta: 'Request a Consultation',
    },
    features: [
      { icon: '⚖️', title: 'Proven Record', text: 'Three decades of favorable outcomes across complex commercial disputes.' },
      { icon: '🤝', title: 'Client First', text: 'Direct partner access and transparent counsel at every stage of your case.' },
      { icon: '🏛️', title: 'Full Service', text: 'Corporate, real estate, estate planning, and litigation under one roof.' },
    ],
  },
  {
    id: 'peakform',
    name: 'PeakForm',
    tagline: 'Fitness',
    theme: {
      '--c-bg': '#0d1117',
      '--c-surface': '#161b22',
      '--c-primary': '#22c55e',
      '--c-primary-strong': '#16a34a',
      '--c-accent': '#a3e635',
      '--c-text': '#f0fdf4',
      '--c-muted': '#9ca3af',
      '--c-hero-from': '#111827',
      '--c-hero-to': '#052e16',
      '--font-display': "'Poppins', sans-serif",
      '--font-body': "'Poppins', sans-serif",
      '--radius': '14px',
    },
    hero: {
      eyebrow: 'Train smarter, not longer',
      title: 'Unlock your strongest self',
      subtitle:
        'Personalized programming, expert coaching, and a community that pushes you past every plateau.',
      cta: 'Start Free Trial',
    },
    features: [
      { icon: '🏋️', title: 'Smart Programs', text: 'Adaptive workouts that scale with your progress, logged automatically.' },
      { icon: '🔥', title: 'Live Coaching', text: 'Certified coaches in your corner with real-time form feedback.' },
      { icon: '📊', title: 'Track Results', text: 'Visualize strength, recovery, and momentum on one clean dashboard.' },
    ],
  },
  {
    id: 'nexify',
    name: 'Nexify',
    tagline: 'Tech Startup',
    theme: {
      '--c-bg': '#0b0f1a',
      '--c-surface': '#141a2a',
      '--c-primary': '#6366f1',
      '--c-primary-strong': '#4f46e5',
      '--c-accent': '#22d3ee',
      '--c-text': '#eef2ff',
      '--c-muted': '#94a3b8',
      '--c-hero-from': '#111634',
      '--c-hero-to': '#0b1b2e',
      '--font-display': "'Space Grotesk', sans-serif",
      '--font-body': "'Inter', sans-serif",
      '--radius': '16px',
    },
    hero: {
      eyebrow: 'The platform for modern teams',
      title: 'Ship products at the speed of thought',
      subtitle:
        'Nexify unifies your workflows, data, and automations into one intelligent workspace built for scale.',
      cta: 'Get Early Access',
    },
    features: [
      { icon: '⚡', title: 'Lightning Fast', text: 'A real-time engine that keeps every workspace in perfect sync.' },
      { icon: '🤖', title: 'AI Automations', text: 'Offload repetitive work to smart agents that learn your process.' },
      { icon: '🔌', title: 'Connect Anything', text: '200+ native integrations and an open API for everything else.' },
    ],
  },
]

export const metrics = [
  { value: '30%', label: 'Faster load time' },
  { value: '15%', label: 'Engagement boost' },
  { value: '2.4x', label: 'Conversion lift' },
  { value: '99.9%', label: 'Uptime delivered' },
]
