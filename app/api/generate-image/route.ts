import { NextRequest, NextResponse } from 'next/server';
import { imageClient } from '@/lib/ai-client';
import { ImageGenerationRequest } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    // 解析请求体
    const body: ImageGenerationRequest = await request.json();

    // 验证必需参数
    if (!body.prompt) {
      return NextResponse.json(
        { success: false, error: 'Prompt is required' },
        { status: 400 }
      );
    }

    // 验证参数范围
    if (body.width < 256 || body.width > 2048) {
      return NextResponse.json(
        { success: false, error: 'Width must be between 256 and 2048' },
        { status: 400 }
      );
    }

    if (body.height < 256 || body.height > 2048) {
      return NextResponse.json(
        { success: false, error: 'Height must be between 256 and 2048' },
        { status: 400 }
      );
    }

    if (body.steps < 1 || body.steps > 100) {
      return NextResponse.json(
        { success: false, error: 'Steps must be between 1 and 100' },
        { status: 400 }
      );
    }

    if (body.guidance < 0 || body.guidance > 20) {
      return NextResponse.json(
        { success: false, error: 'Guidance must be between 0 and 20' },
        { status: 400 }
      );
    }

    // 调用AI客户端生成图片
    const result = await imageClient.generateImage(body);

    // 返回结果
    if (result.success) {
      return NextResponse.json(result, { status: 200 });
    } else {
      return NextResponse.json(result, { status: 500 });
    }
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Internal server error'
      },
      { status: 500 }
    );
  }
}
