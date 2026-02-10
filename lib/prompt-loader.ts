import { PromptsData, Scene, Tag, PromptTemplate } from './types';
import promptsData from '@/data/prompts.json';

// 加载所有提示词数据
export function loadPromptsData(): PromptsData {
  return promptsData as PromptsData;
}

// 根据ID查找场景
export function findSceneById(sceneId: string): Scene | undefined {
  const data = loadPromptsData();
  return data.scenes.find(scene => scene.id === sceneId);
}

// 根据场景ID和标签ID查找标签
export function findTagById(sceneId: string, tagId: string): Tag | undefined {
  const scene = findSceneById(sceneId);
  return scene?.tags.find(tag => tag.id === tagId);
}

// 根据场景ID、标签ID和提示词ID查找提示词
export function findPromptById(
  sceneId: string,
  tagId: string,
  promptId: string
): PromptTemplate | undefined {
  const tag = findTagById(sceneId, tagId);
  return tag?.prompts.find(prompt => prompt.id === promptId);
}

// 获取所有场景列表
export function getAllScenes(): Scene[] {
  const data = loadPromptsData();
  return data.scenes;
}

// 获取场景下的所有标签
export function getTagsBySceneId(sceneId: string): Tag[] {
  const scene = findSceneById(sceneId);
  return scene?.tags || [];
}

// 获取标签下的所有提示词
export function getPromptsByTagId(sceneId: string, tagId: string): PromptTemplate[] {
  const tag = findTagById(sceneId, tagId);
  return tag?.prompts || [];
}
