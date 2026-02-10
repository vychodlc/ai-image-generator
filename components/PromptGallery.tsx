'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Button } from './ui/Button';
import { Copy } from 'lucide-react';
import promptsData from '@/data/prompts.json';

interface PromptTemplate {
  id: string;
  title: string;
  prompt: string;
  negativePrompt: string;
  previewUrl: string;
  parameters: {
    width: number;
    height: number;
    steps: number;
    guidance: number;
  };
}

interface PromptGalleryProps {
  onCopy: (template: PromptTemplate) => void;
}

export function PromptGallery({ onCopy }: PromptGalleryProps) {
  const [expandedScene, setExpandedScene] = useState<string | null>(null);

  // 展平所有 prompts，添加唯一索引
  const allPrompts: Array<PromptTemplate & { uniqueKey: string }> = [];
  if ('scenes' in promptsData) {
    promptsData.scenes.forEach((scene: any, sceneIdx: number) => {
      scene.tags?.forEach((tag: any, tagIdx: number) => {
        tag.prompts?.forEach((prompt: any, promptIdx: number) => {
          allPrompts.push({
            ...prompt,
            uniqueKey: `${sceneIdx}-${tagIdx}-${promptIdx}-${prompt.id}`
          });
        });
      });
    });
  }

  return (
    <div className="border-t-4 border-foreground pt-12 mt-16">
      <div className="mb-8">
        <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-4">
          Gallery
        </h2>
        <p className="text-lg font-body text-mutedForeground">
          {allPrompts.length} prompts available
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {allPrompts.map((template) => (
          <div
            key={template.uniqueKey}
            className="group border-2 border-foreground bg-background transition-colors duration-100 hover:bg-foreground hover:text-background cursor-pointer"
          >
            {/* 图片预览 */}
            <div className="relative aspect-square border-b-2 border-foreground overflow-hidden">
              <Image
                src={template.previewUrl}
                alt={template.title}
                fill
                className="object-cover"
              />
            </div>

            {/* 内容 */}
            <div className="p-4">
              <h3 className="text-sm font-body font-semibold mb-3 line-clamp-2 min-h-[2.5rem]">
                {template.title}
              </h3>

              <Button
                onClick={() => onCopy(template)}
                variant="secondary"
                size="sm"
                className="w-full group-hover:bg-background group-hover:text-foreground group-hover:border-background"
              >
                <Copy className="w-4 h-4" strokeWidth={1.5} />
                Copy
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
