'use client';

import React from 'react';
import { Textarea } from './ui/Textarea';
import { Input } from './ui/Input';

interface CustomPromptInputProps {
  prompt: string;
  negativePrompt: string;
  width: number;
  height: number;
  steps: number;
  guidance: number;
  onPromptChange: (prompt: string) => void;
  onNegativePromptChange: (negativePrompt: string) => void;
  onWidthChange: (width: number) => void;
  onHeightChange: (height: number) => void;
  onStepsChange: (steps: number) => void;
  onGuidanceChange: (guidance: number) => void;
}

export function CustomPromptInput({
  prompt,
  negativePrompt,
  width,
  height,
  steps,
  guidance,
  onPromptChange,
  onNegativePromptChange,
  onWidthChange,
  onHeightChange,
  onStepsChange,
  onGuidanceChange,
}: CustomPromptInputProps) {
  return (
    <div className="space-y-8">
      <Textarea
        label="Prompt"
        placeholder="Describe the image you want to create..."
        value={prompt}
        onChange={(e) => onPromptChange(e.target.value)}
        rows={6}
      />

      <Textarea
        label="Negative Prompt (Optional)"
        placeholder="What to avoid in the image..."
        value={negativePrompt}
        onChange={(e) => onNegativePromptChange(e.target.value)}
        rows={3}
      />

      <div>

        <div className="grid grid-cols-2 gap-6">
          <Input
            label="Width"
            type="number"
            value={width}
            onChange={(e) => onWidthChange(Number(e.target.value))}
            min={256}
            max={2048}
            step={64}
          />

          <Input
            label="Height"
            type="number"
            value={height}
            onChange={(e) => onHeightChange(Number(e.target.value))}
            min={256}
            max={2048}
            step={64}
          />

          <Input
            label="Steps"
            type="number"
            value={steps}
            onChange={(e) => onStepsChange(Number(e.target.value))}
            min={10}
            max={100}
            step={5}
          />

          <Input
            label="Guidance"
            type="number"
            value={guidance}
            onChange={(e) => onGuidanceChange(Number(e.target.value))}
            min={1}
            max={20}
            step={0.5}
          />
        </div>
      </div>
    </div>
  );
}
