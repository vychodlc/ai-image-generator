# AI图片生成器

一个基于Next.js的AI图片生成Web应用，支持通过级联选择器选择预设的提示词模板，快速生成精美的AI图片。

## 功能特点

- 🎨 **三级级联选择器**：场景 → 标签 → 提示词模板
- 🖼️ **提示词预览**：查看预设的示例图片和完整提示词
- ⚡ **快速生成**：一键生成AI图片
- 📥 **图片下载**：支持下载生成的图片
- 📱 **响应式设计**：完美支持移动端、平板和桌面端
- 🔌 **灵活的AI集成**：支持Mock、HTTP API、AI SDK多种模式

## 技术栈

- **框架**: Next.js 15 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **UI组件**: 自定义组件 + Lucide Icons
- **AI集成**: 可配置的客户端抽象层

## 系统要求

- **Node.js**: >= 20.9.0
- **npm**: >= 9.0.0

## 快速开始

### 安装依赖

```bash
npm install
```

### 配置环境变量

复制 `.env.local` 文件并配置：

```env
# 选择生成模式
IMAGE_GEN_MODE=mock  # mock | http | ai-sdk

# HTTP API模式（可选）
IMAGE_API_ENDPOINT=https://your-api-endpoint.com/v1/generate
IMAGE_API_KEY=your_api_key_here
```

### 启动开发服务器

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看应用。

### 构建生产版本

```bash
npm run build
npm start
```

## 项目结构

```
ai-image-generator/
├── app/
│   ├── api/generate-image/    # API路由
│   ├── layout.tsx             # 根布局
│   ├── page.tsx               # 主页面
│   └── globals.css            # 全局样式
├── components/
│   ├── ui/                    # 基础UI组件
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Select.tsx
│   │   └── Loading.tsx
│   ├── CascadeSelector.tsx    # 级联选择器
│   ├── PromptPreview.tsx      # 提示词预览
│   ├── ImageResult.tsx        # 结果展示
│   └── ImageGenerator.tsx     # 主容器组件
├── lib/
│   ├── ai-client.ts           # AI客户端抽象层
│   ├── prompt-loader.ts       # 提示词数据加载器
│   ├── types.ts               # TypeScript类型定义
│   └── utils.ts               # 工具函数
├── data/
│   └── prompts.json           # 提示词配置文件
└── public/
    └── previews/              # 预览图片目录
```

## AI集成说明

### Mock模式（默认）

用于开发测试，使用随机占位图片：

```env
IMAGE_GEN_MODE=mock
```

### HTTP API模式

对接标准的图片生成API：

```env
IMAGE_GEN_MODE=http
IMAGE_API_ENDPOINT=https://api.example.com/generate
IMAGE_API_KEY=your_api_key
```

API请求格式：
```json
{
  "prompt": "提示词",
  "negative_prompt": "负向提示词",
  "width": 1024,
  "height": 1024,
  "num_inference_steps": 30,
  "guidance_scale": 7.5
}
```

### AI SDK模式

使用Vercel AI SDK或其他AI SDK：

```env
IMAGE_GEN_MODE=ai-sdk
OPENAI_API_KEY=your_key
```

需要在 `lib/ai-client.ts` 中实现具体的SDK集成逻辑。

## 自定义提示词

编辑 `data/prompts.json` 文件添加新的场景、标签和提示词模板：

```json
{
  "version": "1.0",
  "scenes": [
    {
      "id": "your-scene",
      "name": "场景名称",
      "description": "场景描述",
      "tags": [
        {
          "id": "your-tag",
          "name": "标签名称",
          "prompts": [
            {
              "id": "your-prompt",
              "title": "提示词标题",
              "prompt": "正向提示词",
              "negativePrompt": "负向提示词",
              "previewUrl": "/previews/your-image.jpg",
              "parameters": {
                "width": 1024,
                "height": 1024,
                "steps": 30,
                "guidance": 7.5
              }
            }
          ]
        }
      ]
    }
  ]
}
```

## API测试

使用curl测试API端点：

```bash
curl -X POST http://localhost:3000/api/generate-image \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "a magical castle",
    "width": 1024,
    "height": 1024,
    "steps": 30,
    "guidance": 7.5
  }'
```

## 部署

### Vercel部署

1. 将项目推送到GitHub
2. 在Vercel中导入项目
3. 配置环境变量
4. 部署

### 其他平台

确保配置以下内容：
- Node.js版本：20.x或更高
- 构建命令：`npm run build`
- 启动命令：`npm start`
- 环境变量：根据需要配置

## 浏览器兼容性

- Chrome/Edge (最新版本)
- Firefox (最新版本)
- Safari (最新版本)

## 开发计划

- [ ] 历史记录功能
- [ ] 收藏功能
- [ ] 批量生成
- [ ] 参数调节面板
- [ ] 用户系统
- [ ] 模板市场

## 许可证

ISC

## 贡献

欢迎提交Issue和Pull Request！
