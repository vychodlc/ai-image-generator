'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Button } from './ui/Button';
import { Modal } from './ui/Modal';
import { Download, Trash2 } from 'lucide-react';
import { getAllHistory, deleteHistoryItem, ImageHistoryItem } from '@/lib/image-history';

interface ImageHistoryProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ImageHistory({ isOpen, onClose }: ImageHistoryProps) {
  const [historyItems, setHistoryItems] = useState<ImageHistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // 加载历史记录
  const loadHistory = async () => {
    setIsLoading(true);
    try {
      const items = await getAllHistory();
      setHistoryItems(items);
    } catch (error) {
      console.error('Failed to load history:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // 弹窗打开时加载数据
  useEffect(() => {
    if (isOpen) {
      loadHistory();
    }
  }, [isOpen]);

  // 下载图片
  const handleDownload = async (item: ImageHistoryItem) => {
    try {
      // 如果是 base64，直接下载
      if (item.imageUrl.startsWith('data:')) {
        const a = document.createElement('a');
        a.href = item.imageUrl;
        a.download = `ai-generated-${item.id}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      } else {
        // 如果是 URL，先 fetch
        const response = await fetch(item.imageUrl);
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `ai-generated-${item.id}.png`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      }
    } catch (error) {
      console.error('Download failed:', error);
      alert('Download failed');
    }
  };

  // 删除图片
  const handleDelete = async (id: string) => {
    if (!confirm('Delete this image from history?')) return;

    try {
      await deleteHistoryItem(id);
      // 重新加载列表
      await loadHistory();
    } catch (error) {
      console.error('Delete failed:', error);
      alert('Delete failed');
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="History">
      <div className="p-6">
        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-sm font-mono uppercase tracking-widest text-mutedForeground">
              Loading...
            </p>
          </div>
        ) : historyItems.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-lg font-body text-mutedForeground">
              No history yet. Generate some images first!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {historyItems.map((item) => (
              <div
                key={item.id}
                className="border-2 border-foreground bg-background"
              >
                {/* 图片 */}
                <div className="relative aspect-square border-b-2 border-foreground overflow-hidden">
                  <Image
                    src={item.imageUrl}
                    alt={item.prompt}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* 信息 */}
                <div className="p-4 space-y-3">
                  {/* Prompt 预览 */}
                  <p className="text-sm font-body text-mutedForeground line-clamp-2 min-h-[2.5rem]">
                    {item.prompt}
                  </p>

                  {/* 元数据 */}
                  <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-mutedForeground">
                    <span>{item.parameters.width}×{item.parameters.height}</span>
                    <span>•</span>
                    <span>{(item.metadata.timeTaken / 1000).toFixed(1)}s</span>
                  </div>

                  {/* 操作按钮 */}
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      onClick={() => handleDownload(item)}
                      variant="secondary"
                      size="sm"
                    >
                      <Download className="w-4 h-4" strokeWidth={1.5} />
                      Download
                    </Button>
                    <Button
                      onClick={() => handleDelete(item.id)}
                      variant="secondary"
                      size="sm"
                    >
                      <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Modal>
  );
}
