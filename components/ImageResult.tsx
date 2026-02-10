'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Button } from './ui/Button';
import { Download, ImageIcon } from 'lucide-react';

interface ImageResultProps {
  imageUrl: string | null;
  metadata?: {
    timeTaken: number;
    seed: number;
  };
}

export function ImageResult({ imageUrl, metadata }: ImageResultProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleDownload = async () => {
    if (!imageUrl) return;

    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ai-generated-${Date.now()}.jpg`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Download failed:', error);
      alert('Download failed');
    }
  };

  if (!imageUrl) {
    return (
      <div className="border-2 border-foreground p-12 bg-muted">
        <div className="flex flex-col items-center justify-center text-mutedForeground">
          <ImageIcon className="w-16 h-16 mb-4" strokeWidth={1.5} />
          <p className="text-sm font-mono uppercase tracking-widest">
            Awaiting generation
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Image Display */}
      <div className="relative w-full aspect-square bg-muted border-4 border-foreground overflow-hidden">
        {!imageLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-muted">
            <div className="w-12 h-12 border-4 border-foreground border-t-transparent animate-spin" />
          </div>
        )}
        <Image
          src={imageUrl}
          alt="Generated image"
          fill
          className={`object-cover transition-opacity duration-300 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
        />
      </div>

      {/* Metadata */}
      {metadata && (
        <div className="grid grid-cols-2 gap-4">
          <div className="border-2 border-foreground p-4">
            <p className="text-xs font-mono uppercase tracking-widest text-mutedForeground mb-1">
              Time
            </p>
            <p className="text-xl font-display font-bold text-foreground">
              {(metadata.timeTaken / 1000).toFixed(1)}s
            </p>
          </div>
          <div className="border-2 border-foreground p-4">
            <p className="text-xs font-mono uppercase tracking-widest text-mutedForeground mb-1">
              Seed
            </p>
            <p className="text-xl font-display font-bold text-foreground">
              {metadata.seed}
            </p>
          </div>
        </div>
      )}

      {/* Download Button */}
      <Button
        onClick={handleDownload}
        className="w-full"
        variant="secondary"
      >
        <Download className="w-5 h-5" strokeWidth={1.5} />
        Download
      </Button>
    </div>
  );
}
