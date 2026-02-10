// 提示词生成参数
export interface GenerationParameters {
  width: number;
  height: number;
  steps: number;
  guidance: number;
}

// 提示词模板
export interface PromptTemplate {
  id: string;
  title: string;
  prompt: string;
  negativePrompt: string;
  previewUrl: string;
  parameters: GenerationParameters;
}

// 标签（包含多个提示词模板）
export interface Tag {
  id: string;
  name: string;
  prompts: PromptTemplate[];
}

// 场景（包含多个标签）
export interface Scene {
  id: string;
  name: string;
  description: string;
  tags: Tag[];
}

// 提示词数据结构
export interface PromptsData {
  version: string;
  scenes: Scene[];
}

// 图片生成请求
export interface ImageGenerationRequest {
  prompt: string;
  negativePrompt?: string;
  width: number;
  height: number;
  steps: number;
  guidance: number;
}

// 图片生成响应
export interface ImageGenerationResponse {
  success: boolean;
  imageUrl?: string;
  metadata?: {
    timeTaken: number;
    seed: number;
  };
  error?: string;
}

// 选择器状态
export interface SelectorState {
  sceneId: string | null;
  tagId: string | null;
  promptId: string | null;
}
