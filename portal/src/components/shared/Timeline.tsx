import { cn } from '@/utils';
import type { TimelineEvent } from '@/types';

interface TimelineProps {
  events: TimelineEvent[];
  className?: string;
}

export default function Timeline({ events, className }: TimelineProps) {
  return (
    <div className={cn('relative', className)}>
      {/* Vertical line */}
      <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-primary-200" />

      <div className="space-y-8">
        {events.map((event, index) => (
          <div key={index} className="relative pl-14 animate-fade-in" style={{ animationDelay: `${index * 150}ms` }}>
            {/* Dot */}
            <div className="absolute left-4 top-1 w-5 h-5 rounded-full bg-primary-800 border-4 border-white shadow-md z-10" />

            <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-2xl font-display font-bold text-primary-800">
                  {event.year}
                </span>
                <h3 className="font-semibold text-slate-900">{event.title}</h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{event.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
