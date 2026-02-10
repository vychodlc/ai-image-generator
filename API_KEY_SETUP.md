# 🔑 API Key Configuration Guide

## ⚠️ Important: Your API Key Goes Here

---

## 📍 Configuration Location

**File**: `.env.local` (in the project root directory)

```
/ai-image-generator/.env.local
```

---

## 📝 Step-by-Step Instructions

### Step 1: Open the Configuration File

Use any text editor to open `.env.local`:

```bash
# Using nano
nano .env.local

# Or using VS Code
code .env.local

# Or any other editor
```

### Step 2: Find the API Key Line

Look for this section:

```env
# ⚠️  Add your API Key here
GEMINI_API_KEY=your_api_key_here
```

### Step 3: Replace with Your API Key

Change the line to:

```env
GEMINI_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxx
```

Replace `sk-xxxxxxxxxxxxxxxxxxxxxx` with your **actual API key**.

### Step 4: Save the File

Save and close the editor.

### Step 5: Restart the Server

```bash
# Stop the current server (Ctrl+C)
# Then restart
npm run dev
```

---

## ✅ Verify Configuration

When the server starts, you should see:

```
✨ Using Gemini 2.5 Flash Image for generation
```

If you see an error, your API key is not configured correctly.

---

## 📋 Complete Configuration Example

Your `.env.local` should look like this:

```env
# ====================================
# 🎨 AI Image Generation Configuration
# ====================================

IMAGE_GEN_MODE=gemini

# ====================================
# 🚀 Gemini 2.5 Flash Image Configuration
# ====================================

GEMINI_BASE_URL=https://idealab.alibaba-inc.com/api/openai/v1/chat/completions
GEMINI_MODEL=gemini-2.5-flash-image

# ⚠️  Add your API Key here
GEMINI_API_KEY=sk-your-actual-key-here-no-quotes
```

---

## ⚠️ Important Notes

### 1. No Quotes Needed

❌ Wrong:
```env
GEMINI_API_KEY="sk-xxxxxx"
GEMINI_API_KEY='sk-xxxxxx'
```

✅ Correct:
```env
GEMINI_API_KEY=sk-xxxxxx
```

### 2. No Spaces

❌ Wrong:
```env
GEMINI_API_KEY = sk-xxxxxx
GEMINI_API_KEY= sk-xxxxxx
```

✅ Correct:
```env
GEMINI_API_KEY=sk-xxxxxx
```

### 3. Keep It Secret

- ✅ `.env.local` is already in `.gitignore`
- ✅ Never commit API keys to Git
- ✅ Never share your API key publicly

---

## 🔄 Switching Modes

### Gemini Mode (Default)
```env
IMAGE_GEN_MODE=gemini
GEMINI_API_KEY=your_key_here
```

### Custom HTTP API
```env
IMAGE_GEN_MODE=http
IMAGE_API_ENDPOINT=https://your-api.com/generate
IMAGE_API_KEY=your_key_here
```

---

## 🚀 Ready to Generate!

Once configured:

1. Visit http://localhost:3000
2. Choose "Custom Create"
3. Enter a prompt like:
   ```
   A majestic dragon flying over mountains at sunset, fantasy art style
   ```
4. Click "Generate Image"
5. Wait 5-10 seconds
6. Enjoy your AI-generated art! 🎨

---

## 🛟 Troubleshooting

| Problem | Solution |
|---------|----------|
| Server crashes on start | Check API key is correctly set |
| "API request failed" error | Verify API key is valid and has credits |
| Server won't start | Check for syntax errors in `.env.local` |
| Changes not applying | Must restart server after editing `.env.local` |

---

## 📚 More Information

- **Full Setup Guide**: `GEMINI_SETUP.md`
- **Quick Start**: `QUICK_START.md`
- **Project Documentation**: See other `.md` files in root

**Need help? Check the documentation!**

🎨 **Happy Creating!** ✨
