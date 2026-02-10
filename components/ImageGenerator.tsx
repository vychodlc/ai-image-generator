'use client';

import React, { useState } from 'react';
import { CustomPromptInput } from './CustomPromptInput';
import { TemplatePromptInput, buildFinalPrompt } from './TemplatePromptInput';
import { ImageResult } from './ImageResult';
import { PromptGallery } from './PromptGallery';
import { ImageHistory } from './ImageHistory';
import { ScrollToTop } from './ScrollToTop';
import { Button } from './ui/Button';
import { Loading } from './ui/Loading';
import { ImageGenerationResponse, PromptTemplate } from '@/lib/types';
import { saveImageToHistory } from '@/lib/image-history';
import { Sparkles, AlertCircle, X, History } from 'lucide-react';

export function ImageGenerator() {
  // Mode: 'custom' or 'template'
  const [inputMode, setInputMode] = useState<'custom' | 'template'>('custom');

  // Custom input state
  const [customPrompt, setCustomPrompt] = useState('');
  const [customNegativePrompt, setCustomNegativePrompt] = useState('');
  const [customWidth, setCustomWidth] = useState(1024);
  const [customHeight, setCustomHeight] = useState(1024);
  const [customSteps, setCustomSteps] = useState(30);
  const [customGuidance, setCustomGuidance] = useState(7.5);

  // Template mode state
  const [templatePrompt, setTemplatePrompt] = useState('');
  const [templateNegativePrompt, setTemplateNegativePrompt] = useState('');
  const [slotValues, setSlotValues] = useState<Record<string, string>>({});

  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<ImageGenerationResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  // History modal state
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  const handleGenerate = async () => {
    let prompt: string;
    let negativePrompt: string;
    let width: number;
    let height: number;
    let steps: number;
    let guidance: number;

    if (inputMode === 'template') {
      // 构建最终 prompt
      prompt = buildFinalPrompt(templatePrompt, slotValues);
      negativePrompt = templateNegativePrompt;
      width = customWidth;
      height = customHeight;
      steps = customSteps;
      guidance = customGuidance;
    } else {
      if (!customPrompt.trim()) {
        setError('Please enter a prompt');
        return;
      }
      prompt = customPrompt;
      negativePrompt = customNegativePrompt;
      width = customWidth;
      height = customHeight;
      steps = customSteps;
      guidance = customGuidance;
    }

    setIsGenerating(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const response = await fetch('/api/generate-image', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt,
          negativePrompt,
          width,
          height,
          steps,
          guidance,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setGeneratedImage(data);

        // 保存到 IndexedDB
        try {
          await saveImageToHistory(
            data.imageUrl,
            prompt,
            negativePrompt,
            { width, height, steps, guidance },
            data.metadata
          );
          console.log('Image saved to history');
        } catch (dbError) {
          console.error('Failed to save to history:', dbError);
          // 不影响主流程，静默失败
        }
      } else {
        setError(data.error || 'Generation failed');
      }
    } catch (err) {
      console.error('Generation error:', err);
      setError('Network error');
    } finally {
      setIsGenerating(false);
    }
  };

  const canGenerate = inputMode === 'template' ? templatePrompt.trim() !== '' : customPrompt.trim() !== '';

  const handleCopyPrompt = (template: PromptTemplate) => {
    // 清除当前生成的图片
    setGeneratedImage(null);
    setError(null);

    // 检查是否包含插槽
    const hasSlots = /\{slot\s+name="[^"]+"\s+default="[^"]+"\}/g.test(template.prompt);

    if (hasSlots) {
      // 模板模式
      setInputMode('template');
      setTemplatePrompt(template.prompt);
      setTemplateNegativePrompt(template.negativePrompt);
      setSlotValues({}); // 重置插槽值，使用默认值
    } else {
      // 普通模式
      setInputMode('custom');
      setCustomPrompt(template.prompt);
      setCustomNegativePrompt(template.negativePrompt);
    }

    setCustomWidth(template.parameters.width);
    setCustomHeight(template.parameters.height);
    setCustomSteps(template.parameters.steps);
    setCustomGuidance(template.parameters.guidance);

    // 滚动到顶部
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSlotChange = (slotName: string, value: string) => {
    setSlotValues(prev => ({
      ...prev,
      [slotName]: value
    }));
  };

  const handleClearTemplate = () => {
    setInputMode('custom');
    setTemplatePrompt('');
    setSlotValues({});
  };

  return (
    <div className="min-h-screen relative">
      {/* History Button - Fixed Position */}
      <div className="fixed top-6 right-6 z-40">
        <Button
          onClick={() => setIsHistoryOpen(true)}
          variant="secondary"
          size="md"
        >
          <History className="w-5 h-5" strokeWidth={1.5} />
          History
        </Button>
      </div>

      {/* Container with maximum width */}
      <div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12 py-12 md:py-16 relative z-10">

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">

          {/* Left Column: Input */}
          <div>
            <div className="flex items-center justify-between mb-8 border-b-2 border-foreground pb-4">
              <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight">
                Compose
              </h2>
              {inputMode === 'template' && (
                <Button
                  onClick={handleClearTemplate}
                  variant="ghost"
                  size="sm"
                >
                  <X className="w-4 h-4" strokeWidth={1.5} />
                  Clear Template
                </Button>
              )}
            </div>

            {inputMode === 'template' ? (
              <TemplatePromptInput
                templatePrompt={templatePrompt}
                slotValues={slotValues}
                onSlotChange={handleSlotChange}
              />
            ) : (
              <CustomPromptInput
                prompt={customPrompt}
                negativePrompt={customNegativePrompt}
                width={customWidth}
                height={customHeight}
                steps={customSteps}
                guidance={customGuidance}
                onPromptChange={setCustomPrompt}
                onNegativePromptChange={setCustomNegativePrompt}
                onWidthChange={setCustomWidth}
                onHeightChange={setCustomHeight}
                onStepsChange={setCustomSteps}
                onGuidanceChange={setCustomGuidance}
              />
            )}
          </div>

          {/* Right Column: Generate OR Result */}
          <div>
            {generatedImage ? (
              /* Result Display */
              <div>
                <div className="flex items-center justify-between mb-8 border-b-2 border-foreground pb-4">
                  <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight">
                    Result
                  </h2>
                  <Button
                    onClick={() => setGeneratedImage(null)}
                    variant="ghost"
                    size="sm"
                  >
                    New Image
                  </Button>
                </div>

                <ImageResult
                  imageUrl={generatedImage.imageUrl}
                  metadata={generatedImage.metadata}
                />
              </div>
            ) : (
              /* Generate Section */
              <div>
                <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight mb-8 border-b-2 border-foreground pb-4">
                  Generate
                </h2>

                <div className="space-y-6">
                  <Button
                    onClick={handleGenerate}
                    disabled={isGenerating || !canGenerate}
                    className="w-full"
                    size="lg"
                  >
                    {isGenerating ? 'Generating...' : 'Generate Image'}
                  </Button>

                  {!canGenerate && (
                    <p className="text-sm font-mono uppercase tracking-widest text-mutedForeground text-center">
                      Enter a prompt to begin
                    </p>
                  )}

                  {/* Error Display */}
                  {error && (
                    <div className="border-2 border-foreground p-6 bg-muted">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-foreground flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                        <div>
                          <p className="text-sm font-mono uppercase tracking-widest text-foreground mb-1">
                            Error
                          </p>
                          <p className="text-base font-body text-mutedForeground">{error}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Loading Display */}
                  {isGenerating && (
                    <div className="border-2 border-foreground p-8">
                      <Loading text="Processing..." />
                      <p className="text-sm font-mono uppercase tracking-widest text-mutedForeground text-center mt-6">
                        Usually takes 5-10 seconds
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Gallery Section */}
        <PromptGallery onCopy={handleCopyPrompt} />
      </div>

      {/* History Modal */}
      <ImageHistory
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
      />

      {/* Scroll to Top Button */}
      <ScrollToTop />
    </div>
  );
}
