import React from 'react';
import { cn } from '@/lib/utils';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export function Textarea({
  label,
  className,
  ...props
}: TextareaProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-mono uppercase tracking-widest text-mutedForeground mb-2">
          {label}
        </label>
      )}
      <textarea
        className={cn(
          'w-full px-4 py-3 bg-background text-foreground border-2 border-foreground font-body text-base focus:border-4 focus:outline-none transition-all resize-vertical',
          className
        )}
        {...props}
      />
    </div>
  );
}
