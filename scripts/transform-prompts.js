/**
 * Transform prompts.json from flat structure to hierarchical structure
 * Run with: node scripts/transform-prompts.js
 */

const fs = require('fs');
const path = require('path');

// Read the original prompts.json
const originalData = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../data/prompts.json'), 'utf-8')
);

// Group prompts by scene and tags
const sceneMap = new Map();

originalData.data.forEach((item) => {
  const sceneId = item.scene;
  const sceneName = sceneId.replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, l => l.toUpperCase());

  if (!sceneMap.has(sceneId)) {
    sceneMap.set(sceneId, {
      id: sceneId.toLowerCase(),
      name: sceneName,
      description: `${sceneName} related prompts`,
      tags: new Map()
    });
  }

  const scene = sceneMap.get(sceneId);

  // Process each tag
  item.tags.forEach((tagName) => {
    const tagId = tagName.replace(/\s+/g, '-').toLowerCase();

    if (!scene.tags.has(tagId)) {
      scene.tags.set(tagId, {
        id: tagId,
        name: tagName,
        prompts: []
      });
    }

    const tag = scene.tags.get(tagId);

    // Add prompt to this tag
    tag.prompts.push({
      id: item.id,
      title: item.title,
      prompt: item.prompt,
      negativePrompt: item.negativePrompt || '',
      previewUrl: item.coverUrl,
      parameters: {
        width: 1024,
        height: 1024,
        steps: 30,
        guidance: 7.5
      }
    });
  });
});

// Convert maps to arrays
const scenes = Array.from(sceneMap.values()).map(scene => ({
  id: scene.id,
  name: scene.name,
  description: scene.description,
  tags: Array.from(scene.tags.values())
}));

// Create the new structure
const transformedData = {
  version: originalData.version,
  scenes: scenes
};

// Write the transformed data
fs.writeFileSync(
  path.join(__dirname, '../data/prompts.json'),
  JSON.stringify(transformedData, null, 2),
  'utf-8'
);

console.log('✓ Prompts transformed successfully!');
console.log(`  - ${scenes.length} scenes`);
console.log(`  - ${scenes.reduce((acc, s) => acc + s.tags.length, 0)} tags`);
console.log(`  - ${originalData.data.length} prompts`);
