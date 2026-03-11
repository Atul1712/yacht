import {
  HeroSection,
  FeaturedProductsSection,
  CategoriesSection,
  TestimonialsSection,
  NewsletterSection,
} from '@/components/home';

/*
 * Home Page
 *
 * Following: Next.js Best Practices
 * - Server Component by default
 * - Composable sections
 * - Semantic HTML
 *
 * Following: Karpathy Guidelines
 * - Simple, focused implementation
 * - No unnecessary complexity
 * - Each section is self-contained
 *
 * Note: Header and Footer are in layout.tsx
 */

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedProductsSection />
      <CategoriesSection />
      <TestimonialsSection />
      <NewsletterSection />
    </>
  );
}
