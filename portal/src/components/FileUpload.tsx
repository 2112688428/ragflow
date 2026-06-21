import { useState, useRef, useCallback } from 'react';
import {
  Upload,
  File,
  FileText,
  FileSpreadsheet,
  Presentation,
  X,
  CheckCircle,
  AlertCircle,
  Loader2,
  Trash2,
} from 'lucide-react';
import { cn } from '@/utils';
import { useKnowledgeStore, formatFileSize } from '@/stores/useKnowledgeStore';
import type { UploadedFile } from '@/stores/useKnowledgeStore';

interface FileUploadProps {
  docId: string;
  maxFiles?: number;
  maxSize?: number; // in MB
  accept?: string;
  onFileUploaded?: (file: UploadedFile) => void;
}

const fileIcons: Record<string, React.ReactNode> = {
  pdf: <FileText className="w-8 h-8 text-red-500" />,
  doc: <FileText className="w-8 h-8 text-blue-500" />,
  excel: <FileSpreadsheet className="w-8 h-8 text-green-500" />,
  ppt: <Presentation className="w-8 h-8 text-orange-500" />,
  txt: <File className="w-8 h-8 text-slate-500" />,
  md: <FileText className="w-8 h-8 text-purple-500" />,
};

export default function FileUpload({
  docId,
  maxFiles = 10,
  maxSize = 50,
  accept = '.pdf,.doc,.docx,.txt,.md,.xls,.xlsx,.ppt,.pptx',
  onFileUploaded,
}: FileUploadProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  
  const { documents, uploadFile, removeFile } = useKnowledgeStore();
  const currentDoc = documents.find((d) => d.id === docId);
  const files = currentDoc?.files || [];

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback(
    async (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragOver(false);

      const droppedFiles = Array.from(e.dataTransfer.files);
      await processFiles(droppedFiles);
    },
    [docId]
  );

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      await processFiles(selectedFiles);
      // 重置 input 以便重复选择同一文件
      e.target.value = '';
    }
  };

  const processFiles = async (fileList: File[]) => {
    // 检查数量限制
    if (files.length + fileList.length > maxFiles) {
      alert(`最多只能上传 ${maxFiles} 个文件`);
      return;
    }

    for (const file of fileList) {
      // 检查大小限制
      if (file.size > maxSize * 1024 * 1024) {
        alert(`文件 "${file.name}" 超过 ${maxSize}MB 限制`);
        continue;
      }

      try {
        const uploadedFile = await uploadFile(docId, file);
        onFileUploaded?.(uploadedFile);
      } catch (error) {
        console.error('上传失败:', error);
      }
    }
  };

  const handleRemoveFile = (fileId: string) => {
    removeFile(docId, fileId);
  };

  const handleClick = () => {
    inputRef.current?.click();
  };

  return (
    <div className="space-y-4">
      {/* 上传区域 */}
      <div
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          'relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all',
          isDragOver
            ? 'border-primary-500 bg-primary-50'
            : 'border-slate-300 hover:border-slate-400 hover:bg-slate-50',
          files.length >= maxFiles && 'opacity-50 cursor-not-allowed pointer-events-none'
        )}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept={accept}
          onChange={handleFileSelect}
          className="hidden"
        />

        <div className="space-y-3">
          <div className="mx-auto w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center">
            <Upload className="w-7 h-7 text-slate-400" />
          </div>

          <div>
            <p className="text-sm font-medium text-slate-700">
              拖拽文件到此处，或 <span className="text-primary-600">点击上传</span>
            </p>
            <p className="text-xs text-slate-400 mt-1">
              支持 PDF、Word、Excel、PPT、TXT、Markdown 格式
            </p>
            <p className="text-xs text-slate-400">
              单个文件最大 {maxSize}MB，最多 {maxFiles} 个文件
            </p>
          </div>
        </div>
      </div>

      {/* 文件列表 */}
      {files.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-medium text-slate-700">
            已上传文件 ({files.length}/{maxFiles})
          </p>
          
          <div className="space-y-2">
            {files.map((file) => (
              <FileItem
                key={file.id}
                file={file}
                onRemove={() => handleRemoveFile(file.id)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// 单个文件项组件
function FileItem({
  file,
  onRemove,
}: {
  file: UploadedFile;
  onRemove: () => void;
}) {
  const statusConfig = {
    uploading: {
      icon: <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />,
      text: '上传中',
      color: 'text-blue-600',
      bg: 'bg-blue-50',
    },
    parsing: {
      icon: <Loader2 className="w-5 h-5 text-purple-500 animate-spin" />,
      text: '解析中',
      color: 'text-purple-600',
      bg: 'bg-purple-50',
    },
    ready: {
      icon: <CheckCircle className="w-5 h-5 text-green-500" />,
      text: '就绪',
      color: 'text-green-600',
      bg: 'bg-green-50',
    },
    error: {
      icon: <AlertCircle className="w-5 h-5 text-red-500" />,
      text: file.error || '错误',
      color: 'text-red-600',
      bg: 'bg-red-50',
    },
  };

  const config = statusConfig[file.status];

  return (
    <div
      className={cn(
        'flex items-center gap-3 p-3 rounded-lg border transition-colors',
        file.status === 'ready' ? 'border-green-200 bg-green-50/30' : 'border-slate-200 bg-white',
        file.status === 'error' && 'border-red-200 bg-red-50/30'
      )}
    >
      {/* 文件图标 */}
      <div className="flex-shrink-0">{fileIcons[file.type] || fileIcons.txt}</div>

      {/* 文件信息 */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-slate-800 truncate">
          {file.originalName}
        </p>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-xs text-slate-400">{formatFileSize(file.size)}</span>
          
          {/* 状态显示 */}
          <span className={cn('inline-flex items-center gap-1 text-xs', config.color)}>
            {config.icon}
            {config.text}
          </span>

          {/* 解析结果 */}
          {file.status === 'ready' && file.parseResult && (
            <span className="text-xs text-green-600">
              · {file.parseResult.chunkCount} 个内容块
            </span>
          )}
        </div>

        {/* 进度条（上传/解析中） */}
        {(file.status === 'uploading' || file.status === 'parsing') && (
          <div className="mt-2 h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-300"
              style={{ width: `${file.progress}%` }}
            />
          </div>
        )}
      </div>

      {/* 删除按钮 */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onRemove();
        }}
        className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
        title="删除文件"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}
