import { Sparkles, HelpCircle, ShoppingCart, Shield, Ruler, DollarSign } from 'lucide-react';

interface QuickQuestionsProps {
  onSelectQuestion: (question: string) => void;
}

const quickQuestions = [
  {
    icon: ShoppingCart,
    question: '定制家具和成品家具哪个好？',
    category: '选购指南',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Shield,
    question: 'E0级和ENF级板材有什么区别？',
    category: '材质科普',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    icon: Sparkles,
    question: '新做的柜子有味道怎么去除？',
    category: '保养维护',
    color: 'from-amber-500 to-orange-500',
  },
  {
    icon: Ruler,
    question: '全屋定制的设计流程是怎样的？',
    category: '定制相关',
    color: 'from-violet-500 to-purple-500',
  },
  {
    icon: DollarSign,
    question: '全屋定制一般多少钱？',
    category: '价格咨询',
    color: 'from-rose-500 to-pink-500',
  },
  {
    icon: HelpCircle,
    question: '如何预约免费上门测量？',
    category: '服务预约',
    color: 'from-indigo-500 to-blue-500',
  },
];

export default function QuickQuestions({ onSelectQuestion }: QuickQuestionsProps) {
  return (
    <div className="py-8 animate-fade-in">
      {/* Welcome Message */}
      <div className="text-center mb-8">
        <div className="w-20 h-20 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-primary-600 via-ai-500 to-purple-600 flex items-center justify-center shadow-xl shadow-ai-500/30 animate-pulse-slow">
          <Sparkles size={36} className="text-white" />
        </div>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-3">
          您好！我是名辉AI智能助手 🤖
        </h2>
        <p className="text-slate-500 max-w-lg mx-auto leading-relaxed">
          我已掌握<span className="font-semibold text-ai-600">100+条</span>专业家具知识，
          可以帮您解答选购、材质、保养、定制等各类问题
        </p>

        {/* 能力标签 */}
        <div className="flex flex-wrap justify-center gap-2 mt-4">
          {['选购指南', '材质科普', '保养维护', '定制流程', '安装教程', '售后服务'].map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full text-xs font-medium bg-ai-50 text-ai-700 border border-ai-200"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Quick Question Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
        {quickQuestions.map((item, index) => {
          const IconComponent = item.icon;
          return (
            <button
              key={index}
              onClick={() => onSelectQuestion(item.question)}
              className="group flex items-start gap-4 p-4 text-left bg-white border border-slate-200 rounded-xl hover:border-transparent hover:shadow-lg hover:shadow-ai-500/10 transition-all duration-300 hover:-translate-y-0.5"
            >
              <div
                className={`w-11 h-11 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shrink-0 shadow-md group-hover:scale-110 transition-transform`}
              >
                <IconComponent size={20} className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-800 group-hover:text-ai-700 transition-colors line-clamp-2 mb-1">
                  {item.question}
                </p>
                <p className="text-xs text-slate-400">{item.category}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* 提示文字 */}
      <div className="mt-8 text-center">
        <p className="text-sm text-slate-400">
          💡 您也可以直接输入任何关于家具的问题，我会尽力为您解答
        </p>
      </div>
    </div>
  );
}
