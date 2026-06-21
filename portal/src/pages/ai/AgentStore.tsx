import AgentStoreComponent from '@/components/ai/agent/AgentStore';

export default function AgentStorePage() {
  return (
    <div>
      {/* Header */}
      <div className="bg-gradient-to-br from-ai-900 via-purple-900 to-primary-900 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-3">AI 应用商店</h1>
          <p className="text-ai-200 text-lg max-w-xl mx-auto">
            探索专为名辉家具打造的专业 AI 助手，让智能服务触手可及
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="py-12 md:py-16 bg-slate-50 min-h-[60vh]">
        <div className="container mx-auto px-4">
          <AgentStoreComponent />
        </div>
      </div>
    </div>
  );
}
