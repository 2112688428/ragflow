import { cn } from '@/utils';

interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'circular' | 'rectangular';
  width?: string | number;
  height?: string | number;
  lines?: number;
}

export default function Skeleton({
  className,
  variant = 'text',
  width,
  height,
  lines = 1,
}: SkeletonProps) {
  if (variant === 'circular') {
    return (
      <div
        className={cn('animate-pulse rounded-full bg-slate-200', className)}
        style={{ width: width || height || 40, height: height || width || 40 }}
      />
    );
  }

  if (variant === 'rectangular') {
    return (
      <div
        className={cn('animate-pulse rounded-lg bg-slate-200', className)}
        style={{ width: width || '100%', height: height || 200 }}
      />
    );
  }

  // Text variant with multiple lines
  return (
    <div className={cn('space-y-2', className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="animate-pulse rounded bg-slate-200"
          style={{
            width: i === lines - 1 ? '60%' : '100%',
            height: height || 16,
          }}
        />
      ))}
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm">
      <Skeleton variant="rectangular" height={180} />
      <div className="p-5 space-y-3">
        <Skeleton variant="text" width="70%" height={20} />
        <Skeleton variant="text" lines={2} height={14} />
        <div className="flex gap-2 pt-2">
          <Skeleton variant="rectangular" width={60} height={24} />
          <Skeleton variant="rectangular" width={60} height={24} />
        </div>
      </div>
    </div>
  );
}
