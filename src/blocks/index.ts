import Hero from './Hero.astro';
import Features from './Features.astro';
import Steps from './Steps.astro';
import Pricing from './Pricing.astro';
import Faq from './Faq.astro';
import Cta from './Cta.astro';

/** Map type → component. Khối 'content' được [slug].astro xử lý riêng. */
export const blocks = {
  hero: Hero,
  features: Features,
  steps: Steps,
  pricing: Pricing,
  faq: Faq,
  cta: Cta,
} as const;
