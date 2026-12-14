import type { ComponentPropsWithoutRef } from 'react';

import { cn } from '@/lib/cn';

const styles = {
  primary: 'bg-[var(--accent)] text-[var(--on-accent)] hover:bg-[#f47f67]',
  secondary:
    'border border-[var(--accent)] bg-transparent text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)]',
  ghost:
    'border border-[var(--line-strong)] bg-transparent text-[var(--ink)] hover:border-[var(--ink)]',
  text: 'px-0 text-[var(--ink)] underline-offset-8',
};

type ButtonProps = ComponentPropsWithoutRef<'a'> & {
  href: string;
  variant?: keyof typeof styles;
};

export function Button({
  href,
  variant = 'primary',
  className,
  ...props
}: ButtonProps) {
  const external = href.startsWith('http');

  return (
    <a
      className={cn(
        'interactive-hit inline-flex min-h-11 touch-manipulation items-center justify-center gap-2 rounded-lg px-5 text-[0.95rem] font-medium',
        styles[variant],
        className,
      )}
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      {...props}
    />
  );
}
