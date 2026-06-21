// 知识库文档上传与管理
import { create } from 'zustand';

export interface UploadedFile {
  id: string;
  name: string;
  originalName: string;
  type: string; // 'pdf' | 'doc' | 'docx' | 'txt' | 'md' | 'excel' | 'ppt'
  size: number; // bytes
  uploadTime: string;
  status: 'uploading' | 'parsing' | 'ready' | 'error';
  progress: number; // 0-100
  parseResult?: {
    chunkCount: number;
    extractedText?: string;
    summary?: string;
    keywords?: string[];
  };
  error?: string;
}

export interface KnowledgeDocument {
  id: string;
  title: string;
  description?: string;
  files: UploadedFile[];
  createdAt: string;
  updatedAt: string;
  isPublic: boolean;
  category: string;
  tags: string[];
  // 解析后的内容用于智能问答
  contentChunks: Array<{
    id: string;
    content: string;
    source: string;
    metadata: Record<string, unknown>;
  }>;
}

interface KnowledgeStore {
  documents: KnowledgeDocument[];
  currentDocId: string | null;
  isLoading: boolean;

  // Actions
  addDocument: (doc: Omit<KnowledgeDocument, 'id' | 'createdAt' | 'updatedAt' | 'contentChunks'>) => string;
  updateDocument: (id: string, updates: Partial<KnowledgeDocument>) => void;
  deleteDocument: (id: string) => void;
  setCurrentDoc: (id: string | null) => void;

  // File operations
  uploadFile: (docId: string, file: File) => Promise<UploadedFile>;
  removeFile: (docId: string, fileId: string) => void;

  // Search in documents
  searchDocuments: (query: string) => Array<{
    docId: string;
    docTitle: string;
    fileId: string;
    fileName: string;
    content: string;
    score: number;
  }>;

  // Get parsed content for chat
  getParsedContent: () => string[];
}

// 模拟解析延迟
const simulateParsing = async (
  file: File,
  onProgress: (progress: number) => void
): Promise<UploadedFile['parseResult']> => {
  // 模拟解析过程
  const steps = [
    { progress: 20, delay: 500 },
    { progress: 40, delay: 800 },
    { progress: 60, delay: 600 },
    { progress: 80, delay: 700 },
    { progress: 95, delay: 400 },
    { progress: 100, delay: 300 },
  ];

  for (const step of steps) {
    await new Promise((resolve) => setTimeout(resolve, step.delay));
    onProgress(step.progress);
  }

  // 根据文件类型生成模拟的解析结果
  const fileType = file.name.split('.').pop()?.toLowerCase() || 'txt';
  
  return {
    chunkCount: Math.floor(Math.random() * 50) + 10,
    summary: `已成功解析文件《${file.name}》，提取了关于家居/家具相关的专业知识内容。`,
    keywords: ['家具', '定制', '保养', '设计', '材质', '安装', '选购'].slice(
      0,
      Math.floor(Math.random() * 5) + 2
    ),
  };
};

export const useKnowledgeStore = create<KnowledgeStore>((set, get) => ({
  documents: [],
  currentDocId: null,
  isLoading: false,

  addDocument: (docData) => {
    const id = `kb-doc-${Date.now()}`;
    const now = new Date().toISOString();
    
    const newDoc: KnowledgeDocument = {
      ...docData,
      id,
      createdAt: now,
      updatedAt: now,
      contentChunks: [],
    };

    set((state) => ({
      documents: [newDoc, ...state.documents],
    }));

    return id;
  },

  updateDocument: (id, updates) => {
    set((state) => ({
      documents: state.documents.map((doc) =>
        doc.id === id ? { ...doc, ...updates, updatedAt: new Date().toISOString() } : doc
      ),
    }));
  },

  deleteDocument: (id) => {
    set((state) => ({
      documents: state.documents.filter((doc) => doc.id !== id),
      currentDocId: state.currentDocId === id ? null : state.currentDocId,
    }));
  },

  setCurrentDoc: (id) => {
    set({ currentDocId: id });
  },

  uploadFile: async (docId, file) => {
    const fileId = `file-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    // 创建上传中的文件记录
    const uploadedFile: UploadedFile = {
      id: fileId,
      name: file.name,
      originalName: file.name,
      type: getFileType(file.name),
      size: file.size,
      uploadTime: new Date().toISOString(),
      status: 'uploading',
      progress: 0,
    };

    // 更新文档，添加文件
    set((state) => ({
      documents: state.documents.map((doc) =>
        doc.id === docId
          ? { ...doc, files: [...doc.files, uploadedFile] }
          : doc
      ),
    }));

    try {
      // 模拟上传进度
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      // 更新为解析中状态
      set((state) => ({
        documents: state.documents.map((doc) =>
          doc.id === docId
            ? {
                ...doc,
                files: doc.files.map((f) =>
                  f.id === fileId ? { ...f, status: 'parsing' as const, progress: 20 } : f
                ),
              }
            : doc
        ),
      }));

      // 开始解析
      const parseResult = await simulateParsing(file, (progress) => {
        set((state) => ({
          documents: state.documents.map((doc) =>
            doc.id === docId
              ? {
                  ...doc,
                  files: doc.files.map((f) =>
                    f.id === fileId ? { ...f, progress, status: 'parsing' as const } : f
                  ),
                }
              : doc
          ),
        }));
      });

      // 解析完成
      set((state) => ({
        documents: state.documents.map((doc) =>
          doc.id === docId
            ? {
                ...doc,
                files: doc.files.map((f) =>
                  f.id === fileId
                    ? { ...f, status: 'ready' as const, progress: 100, parseResult }
                    : f
                ),
                // 生成内容块用于智能问答
                contentChunks: generateContentChunks(file.name, parseResult.chunkCount),
              }
            : doc
        ),
      }));

      // 返回最终状态
      const finalState = get();
      const finalDoc = finalState.documents.find((d) => d.id === docId);
      const finalFile = finalDoc?.files.find((f) => f.id === fileId);

      return finalFile || uploadedFile;
    } catch (error) {
      // 上传失败
      set((state) => ({
        documents: state.documents.map((doc) =>
          doc.id === docId
            ? {
                ...doc,
                files: doc.files.map((f) =>
                  f.id === fileId
                    ? {
                        ...f,
                        status: 'error' as const,
                        error: (error as Error).message || '上传失败',
                      }
                    : f
                ),
              }
            : doc
        ),
      }));

      throw error;
    }
  },

  removeFile: (docId, fileId) => {
    set((state) => ({
      documents: state.documents.map((doc) =>
        doc.id === docId
          ? { ...doc, files: doc.files.filter((f) => f.id !== fileId) }
          : doc
      ),
    }));
  },

  searchDocuments: (query) => {
    const state = get();
    const results: ReturnType<KnowledgeStore['searchDocuments']> = [];
    const queryLower = query.toLowerCase();

    state.documents.forEach((doc) => {
      doc.contentChunks.forEach((chunk) => {
        const keywords = chunk.metadata.keywords as string[] | undefined;
        if (
          chunk.content.toLowerCase().includes(queryLower) ||
          keywords?.some((k: string) => k.includes(queryLower))
        ) {
          results.push({
            docId: doc.id,
            docTitle: doc.title,
            fileId: chunk.source,
            fileName: doc.files.find((f) => f.id === chunk.source)?.name || '',
            content: chunk.content,
            score: calculateScore(queryLower, chunk.content),
          });
        }
      });
    });

    // 按相关度排序
    return results.sort((a, b) => b.score - a.score).slice(0, 10);
  },

  getParsedContent: () => {
    const state = get();
    const allChunks: string[] = [];

    state.documents.forEach((doc) => {
      doc.contentChunks.forEach((chunk) => {
        allChunks.push(chunk.content);
      });
    });

    return allChunks;
  },
}));

// 辅助函数
function getFileType(filename: string): UploadedFile['type'] {
  const ext = filename.split('.').pop()?.toLowerCase();
  switch (ext) {
    case 'pdf':
      return 'pdf';
    case 'doc':
    case 'docx':
      return 'doc';
    case 'xls':
    case 'xlsx':
      return 'excel';
    case 'ppt':
    case 'pptx':
      return 'ppt';
    case 'md':
      return 'md';
    default:
      return 'txt';
  }
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

function generateContentChunks(fileName: string, count: number): KnowledgeDocument['contentChunks'] {
  const chunks: KnowledgeDocument['contentChunks'] = [];
  
  // 基于文件名生成相关的内容模板
  const templates = [
    `${fileName} 中提到：家具选购时要注意板材的环保等级，建议选择E0级或ENF级以上的产品。`,
    `根据 ${fileName} 的内容：定制家具前需要准确测量空间尺寸，预留安装缝隙。`,
    `${fileName} 建议：实木家具应避免阳光直射，定期使用专用护理油进行保养。`,
    `从 ${fileName} 中提取：小户型可以通过定制收纳柜来最大化利用空间。`,
    `${fileName} 指出：家具安装时要确保墙面平整，使用合适的固定方式。`,
    `${fileName} 提到：不同材质的家具有不同的保养方法，需针对性护理。`,
    `根据 ${fileName}：全屋定制设计要考虑整体风格统一性和功能性平衡。`,
    `${fileName} 强调：五金件质量直接影响家具使用寿命，建议选择品牌产品。`,
    `从 ${fileName} 获知：梅雨季节要注意家具防潮，保持室内通风干燥。`,
    `${fileName} 建议：家具摆放要远离热源和潮湿区域，延长使用寿命。`,
  ];

  for (let i = 0; i < count; i++) {
    chunks.push({
      id: `chunk-${Date.now()}-${i}`,
      content: templates[i % templates.length] + `\n\n[内容片段 ${i + 1}/${count}]`,
      source: fileName,
      metadata: {
        position: i,
        keywords: ['家具', '定制', '保养', '选购', '设计'].slice(
          0,
          Math.floor(Math.random() * 4) + 1
        ),
      },
    });
  }

  return chunks;
}

function calculateScore(query: string, content: string): number {
  let score = 0;
  const queryWords = query.split(/\s+/);
  
  queryWords.forEach((word) => {
    const regex = new RegExp(word, 'gi');
    const matches = content.match(regex);
    if (matches) {
      score += matches.length * 10;
    }
  });

  // 完整匹配加分
  if (content.includes(query)) {
    score += 50;
  }

  return Math.min(score, 100);
}

export { formatFileSize };
