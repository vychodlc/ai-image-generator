# 预览图片目录

将提示词的预览图片放置在此目录中。

图片命名应与 `data/prompts.json` 中的 `previewUrl` 字段对应。

例如：
- fantasy-castle-1.jpg
- fantasy-castle-2.jpg
- fantasy-forest-1.jpg
- scifi-city-1.jpg
- 等等

**注意**：由于预览图片可能很大，建议使用外部图床服务（如阿里云OSS、七牛云等）存储图片，然后在prompts.json中使用完整URL。

如果使用本地图片，请确保图片尺寸适中（建议不超过500KB），并且使用优化过的格式（如WebP、优化的JPEG）。
