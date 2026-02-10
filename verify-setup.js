#!/usr/bin/env node

/**
 * 项目设置验证脚本
 * 检查Node版本、依赖安装和配置文件
 */

const fs = require('fs');
const path = require('path');

console.log('🔍 正在验证项目设置...\n');

let hasErrors = false;

// 检查Node版本
const nodeVersion = process.version;
const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0]);

console.log(`📦 Node.js版本: ${nodeVersion}`);
if (majorVersion >= 20) {
  console.log('✅ Node版本符合要求 (>= 20.9.0)\n');
} else {
  console.log('❌ Node版本过低，需要 >= 20.9.0');
  console.log('   请升级Node.js: https://nodejs.org/\n');
  hasErrors = true;
}

// 检查必需文件
const requiredFiles = [
  'package.json',
  'tsconfig.json',
  'next.config.ts',
  'tailwind.config.ts',
  '.env.local',
  'data/prompts.json',
  'lib/types.ts',
  'lib/ai-client.ts',
  'components/ImageGenerator.tsx',
  'app/page.tsx'
];

console.log('📄 检查必需文件:');
let allFilesExist = true;
requiredFiles.forEach(file => {
  const exists = fs.existsSync(path.join(__dirname, file));
  console.log(`${exists ? '✅' : '❌'} ${file}`);
  if (!exists) {
    allFilesExist = false;
    hasErrors = true;
  }
});

if (allFilesExist) {
  console.log('\n✅ 所有必需文件都存在\n');
} else {
  console.log('\n❌ 缺少必需文件\n');
}

// 检查node_modules
const nodeModulesExists = fs.existsSync(path.join(__dirname, 'node_modules'));
console.log('📦 检查依赖安装:');
if (nodeModulesExists) {
  console.log('✅ node_modules 存在\n');
} else {
  console.log('❌ node_modules 不存在');
  console.log('   请运行: npm install\n');
  hasErrors = true;
}

// 检查环境变量配置
console.log('⚙️  检查环境配置:');
const envPath = path.join(__dirname, '.env.local');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf-8');
  const mode = envContent.match(/IMAGE_GEN_MODE=(\w+)/);
  if (mode) {
    console.log(`✅ 图片生成模式: ${mode[1]}`);

    if (mode[1] === 'http') {
      const hasEndpoint = envContent.includes('IMAGE_API_ENDPOINT=http');
      const hasKey = envContent.includes('IMAGE_API_KEY=');
      if (!hasEndpoint || !hasKey) {
        console.log('⚠️  HTTP模式需要配置 IMAGE_API_ENDPOINT 和 IMAGE_API_KEY');
      }
    }
  }
  console.log('✅ 环境配置文件存在\n');
} else {
  console.log('❌ .env.local 不存在\n');
  hasErrors = true;
}

// 检查prompts.json
console.log('📝 检查提示词配置:');
const promptsPath = path.join(__dirname, 'data/prompts.json');
if (fs.existsSync(promptsPath)) {
  try {
    const prompts = JSON.parse(fs.readFileSync(promptsPath, 'utf-8'));
    const sceneCount = prompts.scenes?.length || 0;
    const promptCount = prompts.scenes?.reduce((sum, scene) => {
      return sum + scene.tags.reduce((tagSum, tag) => tagSum + tag.prompts.length, 0);
    }, 0) || 0;

    console.log(`✅ 提示词数据有效`);
    console.log(`   - ${sceneCount} 个场景`);
    console.log(`   - ${promptCount} 个提示词模板\n`);
  } catch (e) {
    console.log('❌ prompts.json 格式错误:', e.message, '\n');
    hasErrors = true;
  }
} else {
  console.log('❌ prompts.json 不存在\n');
  hasErrors = true;
}

// 最终结果
console.log('═'.repeat(50));
if (hasErrors) {
  console.log('\n❌ 发现错误，请修复后再运行项目\n');
  process.exit(1);
} else {
  console.log('\n✅ 所有检查通过！可以运行项目了');
  console.log('\n运行命令:');
  console.log('  开发模式: npm run dev');
  console.log('  生产构建: npm run build');
  console.log('  启动服务: npm start\n');
}
