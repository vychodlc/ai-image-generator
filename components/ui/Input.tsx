import React from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function Input({
  label,
  className,
  ...props
}: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-mono uppercase tracking-widest text-mutedForeground mb-2">
          {label}
        </label>
      )}
      <input
        className={cn(
          'w-full px-4 py-3 bg-background text-foreground border-b-2 border-foreground font-body text-base focus:border-b-4 focus:outline-none transition-all',
          className
        )}
        {...props}
      />
    </div>
  );
}
