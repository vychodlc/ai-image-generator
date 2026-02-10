'use client';

import React, { useState } from 'react';
import { Eye } from 'lucide-react';
import { Textarea } from './ui/Textarea';
import { Modal } from './ui/Modal';
import { Button } from './ui/Button';

interface SlotDefinition {
  name: string;
  default: string;
}

interface PromptPart {
  type: 'text' | 'slot';
  content: string;
  slotName?: string;
}

interface TemplatePromptInputProps {
  templatePrompt: string;
  slotValues: Record<string, string>;
  onSlotChange: (slotName: string, value: string) => void;
}

// 解析模板，提取插槽
function parseTemplate(template: string): { parts: PromptPart[], slots: SlotDefinition[] } {
  const parts: PromptPart[] = [];
  const slots: SlotDefinition[] = [];

  // 匹配 {slot name="xxx" default="yyy"}
  const slotRegex = /\{slot\s+name="([^"]+)"\s+default="([^"]+)"\}/g;

  let lastIndex = 0;
  let match;

  while ((match = slotRegex.exec(template)) !== null) {
    // 添加插槽前的文本
    if (match.index > lastIndex) {
      parts.push({
        type: 'text',
        content: template.slice(lastIndex, match.index)
      });
    }

    // 添加插槽
    const slotName = match[1];
    const defaultValue = match[2];

    parts.push({
      type: 'slot',
      content: defaultValue,
      slotName: slotName
    });

    slots.push({
      name: slotName,
      default: defaultValue
    });

    lastIndex = match.index + match[0].length;
  }

  // 添加最后的文本
  if (lastIndex < template.length) {
    parts.push({
      type: 'text',
      content: template.slice(lastIndex)
    });
  }

  return { parts, slots };
}

// 将模板中的 slot 替换为带下划线的 default 值
function formatTemplateForDisplay(template: string): string {
  // 替换 {slot name="xxx" default="yyy"} 为 <u>yyy</u>
  return template.replace(
    /\{slot\s+name="([^"]+)"\s+default="([^"]+)"\}/g,
    (match, name, defaultValue) => {
      return `<u>${defaultValue}</u>`;
    }
  );
}

export function TemplatePromptInput({
  templatePrompt,
  slotValues,
  onSlotChange
}: TemplatePromptInputProps) {
  const { parts, slots } = parseTemplate(templatePrompt);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const formattedTemplate = formatTemplateForDisplay(templatePrompt);

  return (
    <div className="space-y-4">
      <div className="border-2 border-foreground p-6 bg-background">
        <div className="flex items-center justify-between mb-4">
          <p className="text-xs font-mono uppercase tracking-widest text-mutedForeground">
            Template Mode (Edit slots only)
          </p>
          <button
            onClick={() => setIsPreviewOpen(true)}
            className="p-2 hover:bg-foreground hover:text-background transition-colors duration-100 cursor-pointer"
            title="Preview original template"
          >
            <Eye className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="space-y-3">
          {parts.map((part, index) => {
            if (part.type === 'text') {
              // 只读文本部分 - 可滚动
              return (
                <div
                  key={index}
                  className="text-base font-body text-mutedForeground leading-relaxed whitespace-pre-wrap max-h-40 overflow-y-auto border-l-2 border-borderLight pl-4 py-2"
                >
                  {part.content}
                </div>
              );
            } else {
              // 可编辑插槽
              return (
                <div key={index} className="border-l-4 border-foreground pl-4">
                  <label className="block text-xs font-mono uppercase tracking-widest text-foreground mb-2">
                    {part.slotName}
                  </label>
                  <Textarea
                    value={part.slotName! in slotValues ? slotValues[part.slotName!] : part.content}
                    onChange={(e) => onSlotChange(part.slotName!, e.target.value)}
                    rows={6}
                    className="bg-muted"
                  />
                </div>
              );
            }
          })}
        </div>
      </div>

      {/* Preview Modal */}
      <Modal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        title="Original Template"
      >
        <div className="p-6">
          <div className="border-2 border-foreground p-6 bg-muted">
            <p
              className="text-base font-body text-foreground leading-relaxed whitespace-pre-wrap"
              dangerouslySetInnerHTML={{ __html: formattedTemplate }}
            />
          </div>
          <div className="mt-6 flex justify-end">
            <Button
              onClick={() => setIsPreviewOpen(false)}
              variant="primary"
            >
              Close
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

// 导出工具函数：将模板和插槽值合并成最终 prompt
export function buildFinalPrompt(templatePrompt: string, slotValues: Record<string, string>): string {
  let result = templatePrompt;

  // 替换所有插槽
  const slotRegex = /\{slot\s+name="([^"]+)"\s+default="([^"]+)"\}/g;

  result = result.replace(slotRegex, (match, name, defaultValue) => {
    return slotValues[name] || defaultValue;
  });

  return result;
}
