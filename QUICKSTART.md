# 快速开始指南

## 5分钟启动项目

### 1️⃣ 检查Node版本

```bash
node --version
```

**要求：>= 20.9.0**

如果版本过低，请访问 https://nodejs.org/ 下载最新LTS版本。

### 2️⃣ 安装依赖

```bash
cd ai-image-generator
npm install
```

### 3️⃣ 验证设置

```bash
npm run verify
```

应该看到所有检查项都显示 ✅

### 4️⃣ 启动开发服务器

```bash
npm run dev
```

### 5️⃣ 打开浏览器

访问 http://localhost:3000

## 基本使用

1. **选择场景**：从下拉框选择一个场景（如"奇幻世界"）
2. **选择标签**：选择一个标签（如"城堡"）
3. **选择提示词**：选择具体的提示词模板（如"魔法城堡"）
4. **查看预览**：中间会显示预览图和详细信息
5. **生成图片**：点击"生成图片"按钮
6. **查看结果**：等待几秒后在右侧看到生成的图片
7. **下载图片**：点击"下载图片"保存到本地

## 当前模式

默认使用 **Mock模式**，会生成随机占位图片，用于测试功能。

要使用真实的AI生成，需要：
1. 编辑 `.env.local` 文件
2. 将 `IMAGE_GEN_MODE=mock` 改为 `IMAGE_GEN_MODE=http`
3. 配置 `IMAGE_API_ENDPOINT` 和 `IMAGE_API_KEY`
4. 重启开发服务器

## 添加新提示词

编辑 `data/prompts.json`：

```json
{
  "id": "my-prompt",
  "title": "我的提示词",
  "prompt": "详细的正向提示词",
  "negativePrompt": "负向提示词",
  "previewUrl": "/previews/my-image.jpg",
  "parameters": {
    "width": 1024,
    "height": 1024,
    "steps": 30,
    "guidance": 7.5
  }
}
```

## 常见问题

### Q: Node版本错误
A: 升级Node到20.9.0或更高版本

### Q: 预览图片不显示
A: 检查 `previewUrl` 路径是否正确，或使用外部图片URL

### Q: 生成图片失败
A: 检查 `.env.local` 配置，确认AI服务配置正确

### Q: 端口被占用
A: 使用 `npm run dev -- -p 3001` 指定其他端口

## 下一步

- 📖 阅读 [README.md](./README.md) 了解详细功能
- 📚 查看 [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) 了解技术实现
- 🔧 修改 `data/prompts.json` 添加自己的提示词
- 🎨 自定义 Tailwind 主题色
- 🚀 部署到 Vercel 或其他平台

## 获取帮助

遇到问题？
1. 运行 `npm run verify` 检查环境
2. 查看控制台错误信息
3. 检查 `.env.local` 配置
4. 阅读完整文档

祝使用愉快！ 🎉
