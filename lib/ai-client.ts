import { ImageGenerationRequest, ImageGenerationResponse } from './types';

// AI客户端抽象接口
export interface ImageGenerationClient {
  generateImage(request: ImageGenerationRequest): Promise<ImageGenerationResponse>;
}

// Gemini 2.5 Flash Image 客户端实现（OpenAI兼容格式）
class GeminiImageClient implements ImageGenerationClient {
  private baseUrl: string;
  private apiKey: string;
  private model: string;

  constructor(baseUrl: string, apiKey: string, model: string = 'gemini-2.5-flash-image') {
    this.baseUrl = baseUrl;
    this.apiKey = apiKey;
    this.model = model;
  }

  async generateImage(request: ImageGenerationRequest): Promise<ImageGenerationResponse> {
    const startTime = Date.now();

    try {
      // 构建 OpenAI 格式的请求
      const response = await fetch(this.baseUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: this.model,
          messages: [
            {
              role: 'user',
              content: this.buildPrompt(request)
            }
          ],
          // 图片生成参数
          temperature: 0.7,
          max_tokens: 4096,
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Gemini API request failed: ${response.status} ${response.statusText} - ${errorText}`);
      }

      const data = await response.json();
      const timeTaken = Date.now() - startTime;

      // 打印完整响应用于调试
      console.log('Full Gemini API response:', JSON.stringify(data, null, 2));

      // 从响应中提取图片URL
      let imageUrl = '';

      if (data.choices && data.choices[0]) {
        const message = data.choices[0].message;
        console.log('Message object:', JSON.stringify(message, null, 2));

        const content = message?.content;

        // 确保 content 是字符串
        if (typeof content === 'string') {
          if (content.startsWith('http')) {
            imageUrl = content;
          } else if (content.startsWith('data:image')) {
            imageUrl = content;
          }
        }

        // 如果 content 是数组（可能包含多个部分）
        if (Array.isArray(content)) {
          console.log('Content is array, length:', content.length);
          // 尝试从数组中找到图片URL
          for (const item of content) {
            if (typeof item === 'string') {
              if (item.startsWith('http') || item.startsWith('data:image')) {
                imageUrl = item;
                break;
              }
            } else if (item && typeof item === 'object') {
              // Gemini 返回格式: { type: "image_url", image_url: { url: "base64..." } }
              if (item.type === 'image_url' && item.image_url?.url) {
                // base64 图片需要加上 data URI 前缀
                const base64Data = item.image_url.url;
                imageUrl = base64Data.startsWith('data:') ? base64Data : `data:image/png;base64,${base64Data}`;
                console.log('Found image_url in content array');
                break;
              }
              // 其他可能的格式
              else if (item.url) imageUrl = item.url;
              else if (item.image_url) imageUrl = item.image_url;
              else if (item.data) imageUrl = item.data;
              if (imageUrl) break;
            }
          }
        }

        // 如果 content 是对象
        if (!imageUrl && content && typeof content === 'object' && !Array.isArray(content)) {
          console.log('Content is object:', content);
          if (content.url) imageUrl = content.url;
          else if (content.image_url) imageUrl = content.image_url;
          else if (content.data) imageUrl = content.data;
        }

        // 如果没有从 content 获取到，尝试其他字段
        if (!imageUrl) {
          if (data.image_url) {
            imageUrl = data.image_url;
          } else if (data.output) {
            imageUrl = data.output;
          } else {
            console.error('Could not find image URL. Full response:', data);
            throw new Error('Could not extract image URL from response');
          }
        }
      } else {
        throw new Error('Invalid response format from Gemini API');
      }

      return {
        success: true,
        imageUrl,
        metadata: {
          timeTaken,
          seed: data.seed || Math.floor(Math.random() * 1000000)
        }
      };
    } catch (error) {
      console.error('Gemini image generation error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      };
    }
  }

  // 构建完整的提示词
  private buildPrompt(request: ImageGenerationRequest): string {
    let prompt = `Generate an image with the following specifications:

Prompt: ${request.prompt}`;

    if (request.negativePrompt) {
      prompt += `\n\nAvoid: ${request.negativePrompt}`;
    }

    prompt += `\n\nImage specifications:
- Size: ${request.width}x${request.height}
- Quality: High quality, detailed
- Style: As described in the prompt`;

    if (request.steps) {
      prompt += `\n- Inference steps: ${request.steps}`;
    }

    if (request.guidance) {
      prompt += `\n- Guidance scale: ${request.guidance}`;
    }

    return prompt;
  }
}

// HTTP API客户端实现（通用）
class HTTPImageClient implements ImageGenerationClient {
  private endpoint: string;
  private apiKey: string;

  constructor(endpoint: string, apiKey: string) {
    this.endpoint = endpoint;
    this.apiKey = apiKey;
  }

  async generateImage(request: ImageGenerationRequest): Promise<ImageGenerationResponse> {
    try {
      const response = await fetch(this.endpoint, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          prompt: request.prompt,
          negative_prompt: request.negativePrompt,
          width: request.width,
          height: request.height,
          num_inference_steps: request.steps,
          guidance_scale: request.guidance
        })
      });

      if (!response.ok) {
        throw new Error(`API request failed: ${response.statusText}`);
      }

      const data = await response.json();

      return {
        success: true,
        imageUrl: data.image_url || data.url || data.output,
        metadata: {
          timeTaken: data.time_taken || 0,
          seed: data.seed || 0
        }
      };
    } catch (error) {
      console.error('Image generation error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      };
    }
  }
}

// 工厂函数：根据环境变量创建合适的客户端
export function createImageClient(): ImageGenerationClient {
  const mode = process.env.IMAGE_GEN_MODE || 'gemini';

  switch (mode) {
    case 'gemini':
      const geminiBaseUrl = process.env.GEMINI_BASE_URL;
      const geminiApiKey = process.env.GEMINI_API_KEY;
      const geminiModel = process.env.GEMINI_MODEL || 'gemini-2.5-flash-image';

      if (!geminiBaseUrl || !geminiApiKey) {
        throw new Error('Missing GEMINI_BASE_URL or GEMINI_API_KEY in environment variables. Please check your .env.local file.');
      }

      console.log('✨ Using Gemini 2.5 Flash Image for generation');
      return new GeminiImageClient(geminiBaseUrl, geminiApiKey, geminiModel);

    case 'http':
      const endpoint = process.env.IMAGE_API_ENDPOINT;
      const apiKey = process.env.IMAGE_API_KEY;

      if (!endpoint || !apiKey) {
        throw new Error('Missing IMAGE_API_ENDPOINT or IMAGE_API_KEY in environment variables. Please check your .env.local file.');
      }

      console.log('🌐 Using HTTP API for generation');
      return new HTTPImageClient(endpoint, apiKey);

    default:
      throw new Error(`Invalid IMAGE_GEN_MODE: ${mode}. Supported modes: gemini, http`);
  }
}

// 默认导出一个单例实例
export const imageClient = createImageClient();
