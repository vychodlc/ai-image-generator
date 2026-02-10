'use client';

import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { Button } from './Button';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title: string;
}

export function Modal({ isOpen, onClose, children, title }: ModalProps) {
  // 按 ESC 关闭
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      {/* 背景遮罩 - 纯白色 */}
      <div
        className="absolute inset-0 bg-white z-[100]"
        onClick={onClose}
      />

      {/* 弹窗内容 */}
      <div className="relative bg-white border-4 border-foreground max-w-6xl w-full max-h-[90vh] overflow-hidden mx-4 z-[101]">
        {/* 头部 */}
        <div className="flex items-center justify-between p-6 border-b-2 border-foreground bg-white">
          <h2 className="text-3xl font-display font-bold tracking-tight">
            {title}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-foreground hover:text-background transition-colors duration-100 cursor-pointer"
          >
            <X className="w-6 h-6" strokeWidth={1.5} />
          </button>
        </div>

        {/* 内容区域 */}
        <div className="overflow-y-auto max-h-[calc(90vh-120px)] bg-white">
          {children}
        </div>
      </div>
    </div>
  );
}
