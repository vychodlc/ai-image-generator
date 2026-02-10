// IndexedDB 图片历史管理

export interface ImageHistoryItem {
  id: string;
  imageUrl: string;
  prompt: string;
  negativePrompt: string;
  parameters: {
    width: number;
    height: number;
    steps: number;
    guidance: number;
  };
  metadata: {
    timeTaken: number;
    seed: number;
  };
  createdAt: number;
}

const DB_NAME = 'AIImageGeneratorDB';
const STORE_NAME = 'imageHistory';
const DB_VERSION = 1;

// 初始化数据库
function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;

      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const objectStore = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        objectStore.createIndex('createdAt', 'createdAt', { unique: false });
      }
    };
  });
}

// 保存图片到历史
export async function saveImageToHistory(
  imageUrl: string,
  prompt: string,
  negativePrompt: string,
  parameters: ImageHistoryItem['parameters'],
  metadata: ImageHistoryItem['metadata']
): Promise<string> {
  const db = await openDB();
  const id = Date.now().toString() + Math.random().toString(36).substr(2, 9);

  const item: ImageHistoryItem = {
    id,
    imageUrl,
    prompt,
    negativePrompt,
    parameters,
    metadata,
    createdAt: Date.now(),
  };

  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const objectStore = transaction.objectStore(STORE_NAME);
    const request = objectStore.add(item);

    request.onsuccess = () => resolve(id);
    request.onerror = () => reject(request.error);
  });
}

// 获取所有历史记录（按时间倒序）
export async function getAllHistory(): Promise<ImageHistoryItem[]> {
  const db = await openDB();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readonly');
    const objectStore = transaction.objectStore(STORE_NAME);
    const request = objectStore.getAll();

    request.onsuccess = () => {
      const items = request.result as ImageHistoryItem[];
      // 按创建时间倒序排序
      items.sort((a, b) => b.createdAt - a.createdAt);
      resolve(items);
    };
    request.onerror = () => reject(request.error);
  });
}

// 删除单条历史记录
export async function deleteHistoryItem(id: string): Promise<void> {
  const db = await openDB();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const objectStore = transaction.objectStore(STORE_NAME);
    const request = objectStore.delete(id);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

// 清空所有历史记录
export async function clearAllHistory(): Promise<void> {
  const db = await openDB();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const objectStore = transaction.objectStore(STORE_NAME);
    const request = objectStore.clear();

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}
