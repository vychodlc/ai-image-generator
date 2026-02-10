import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  inverted?: boolean;
}

export function Card({ children, className, inverted = false }: CardProps) {
  return (
    <div
      className={cn(
        'border-2 p-8 transition-colors duration-100',
        inverted
          ? 'bg-foreground text-background border-foreground'
          : 'bg-background text-foreground border-foreground',
        className
      )}
    >
      {children}
    </div>
  );
}

interface CardHeaderProps {
  children: React.ReactNode;
  className?: string;
}

export function CardHeader({ children, className }: CardHeaderProps) {
  return (
    <div className={cn('pb-4 border-b border-foreground', className)}>
      {children}
    </div>
  );
}

interface CardTitleProps {
  children: React.ReactNode;
  className?: string;
}

export function CardTitle({ children, className }: CardTitleProps) {
  return (
    <h3 className={cn('text-3xl font-display font-bold tracking-tight', className)}>
      {children}
    </h3>
  );
}

interface CardContentProps {
  children: React.ReactNode;
  className?: string;
}

export function CardContent({ children, className }: CardContentProps) {
  return (
    <div className={cn('pt-6', className)}>
      {children}
    </div>
  );
}
