import { cn } from '@/lib/utils';

/*
 * Container Component
 *
 * Simple, focused component for consistent page layouts.
 * No unnecessary props or configuration.
 *
 * Following: Karpathy Guidelines - Simplicity First
 * Following: UI/UX Pro Max - Consistent max-width
 */

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  as?: 'div' | 'section' | 'article' | 'main';
}

export function Container({
  children,
  className,
  as: Component = 'div',
}: ContainerProps) {
  return (
    <Component
      className={cn(
        'w-full max-w-[1440px] mx-auto',
        'px-4 md:px-6 lg:px-8',
        className
      )}
    >
      {children}
    </Component>
  );
}
