# 🚀 Gemini 2.5 Flash Image Setup Guide

## 📋 Overview

This project integrates **Gemini 2.5 Flash Image** model for AI image generation through OpenAI-compatible API format.

---

## ⚙️ Quick Setup (3 Steps)

### 1️⃣ Open Configuration File

Edit `.env.local` in the project root:

```bash
/ai-image-generator/.env.local
```

### 2️⃣ Add Your API Key

Find this line:

```env
GEMINI_API_KEY=your_api_key_here
```

Replace with your actual API Key:

```env
GEMINI_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxx
```

### 3️⃣ Restart Development Server

```bash
# Stop current server (Ctrl+C)
# Then restart
npm run dev
```

✅ **Done!** You can now generate images with Gemini!

---

## 📝 Configuration Details

### Complete Configuration

In `.env.local`:

```env
# Select Gemini mode
IMAGE_GEN_MODE=gemini

# API Base URL (pre-configured)
GEMINI_BASE_URL=https://idealab.alibaba-inc.com/api/openai/v1/chat/completions

# Model name (pre-configured)
GEMINI_MODEL=gemini-2.5-flash-image

# ⚠️ Your API Key (required)
GEMINI_API_KEY=your_api_key_here
```

### Configuration Options

| Option | Description | Required | Default |
|--------|-------------|----------|---------|
| `IMAGE_GEN_MODE` | Generation mode | ✅ Yes | `gemini` |
| `GEMINI_BASE_URL` | API endpoint URL | ✅ Yes | Pre-configured |
| `GEMINI_MODEL` | Model name | ❌ No | `gemini-2.5-flash-image` |
| `GEMINI_API_KEY` | Your API key | ✅ Yes | Must be provided |

---

## 🔍 How It Works

### API Call Flow

```
User enters prompt
    ↓
Frontend sends to /api/generate-image
    ↓
Backend builds OpenAI format request
    ↓
Calls Gemini API
    ↓
Parses returned image
    ↓
Returns to frontend for display
```

### OpenAI Compatible Format

Gemini API uses OpenAI-compatible call format:

```typescript
{
  model: "gemini-2.5-flash-image",
  messages: [
    {
      role: "user",
      content: "Generate an image with the following specifications:..."
    }
  ],
  temperature: 0.7,
  max_tokens: 4096
}
```

### Prompt Building

System automatically converts user input into complete prompt:

```
Generate an image with the following specifications:

Prompt: [User's positive prompt]

Avoid: [User's negative prompt]

Image specifications:
- Size: 1024x1024
- Quality: High quality, detailed
- Style: As described in the prompt
- Inference steps: 30
- Guidance scale: 7.5
```

---

## 🛠️ Advanced Configuration

### Custom Model

To use a different Gemini model:

```env
GEMINI_MODEL=gemini-2.0-flash-image
```

### Use Custom HTTP API

To switch to another image generation API:

```env
IMAGE_GEN_MODE=http
IMAGE_API_ENDPOINT=https://your-api.com/generate
IMAGE_API_KEY=your_key_here
```

---

## 🐛 Troubleshooting

### Issue 1: "Missing API Key" Error

**Symptom**: Server crashes on startup with error message

**Solution**:
1. Check that `GEMINI_API_KEY` is filled in `.env.local`
2. Ensure no extra spaces or quotes
3. Restart development server

### Issue 2: API Call Fails

**Symptom**: Frontend shows "Generation failed"

**Solution**:
1. Verify API key is valid
2. Check browser console and server logs
3. Confirm network connection is working
4. Verify `GEMINI_BASE_URL` is correct

### Issue 3: Response Format Error

**Symptom**: Logs show "Could not extract image URL"

**Solution**:
- Gemini API response format may have changed
- Check response parsing logic in `lib/ai-client.ts`
- View complete API response structure
- Adjust parsing code based on actual return format

---

## 📊 Monitoring & Debugging

### View Logs

Development server outputs debug info:

```bash
✨ Using Gemini 2.5 Flash Image for generation
```

### API Call Logs

All errors output to console in `lib/ai-client.ts`:

```typescript
console.error('Gemini image generation error:', error);
```

---

## 🔐 Security Recommendations

1. ✅ **Never commit API Key to Git**
   - `.env.local` is already in `.gitignore`
   - Never hardcode API Key in code

2. ✅ **Protect Your API Key**
   - Don't expose in frontend code
   - Only use on server-side

3. ✅ **Rotate API Key Regularly**
   - Recommended to change periodically
   - Reset immediately if leaked

---

## 📚 Related Files

| File | Description |
|------|-------------|
| `.env.local` | Environment config (need to fill API Key) |
| `lib/ai-client.ts` | AI client implementation |
| `app/api/generate-image/route.ts` | API route handler |
| `lib/types.ts` | TypeScript type definitions |

---

## 🎉 Start Using

After configuration:

1. Visit http://localhost:3000
2. Choose "Custom Create" mode
3. Enter a prompt like:
   ```
   A cute cat sitting on a rainbow, digital art style, vibrant colors
   ```
4. Click "Generate Image"
5. Wait 5-10 seconds
6. View your generated image!

**Happy Creating! 🎨✨**
