import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, MessageCircle } from 'lucide-react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Card from '@/components/ui/Card';
import { brandInfo } from '@/data/navigation';
import { validateEmail, validatePhone, validateRequired, validateMessage } from '@/utils/validators';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field: string, value: string) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate all fields
    const newErrors: Record<string, string> = {};
    const nameErr = validateRequired(formState.name, '姓名');
    if (!nameErr.valid) newErrors.name = nameErr.error!;
    const emailErr = validateEmail(formState.email);
    if (!emailErr.valid) newErrors.email = emailErr.error!;
    const phoneErr = validatePhone(formState.phone);
    if (!phoneErr.valid) newErrors.phone = phoneErr.error!;
    const subjectErr = validateRequired(formState.subject, '主题');
    if (!subjectErr.valid) newErrors.subject = subjectErr.error!;
    const msgErr = validateMessage(formState.message);
    if (!msgErr.valid) newErrors.message = msgErr.error!;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-900 to-primary-800 text-white py-16 md:py-22">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display text-4xl font-bold mb-4">联系我们</h1>
          <p className="text-primary-200 text-lg max-w-xl mx-auto">
            我们期待您的来信，无论是产品咨询还是合作洽谈，都将竭诚为您服务
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 md:py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Contact Info Cards */}
            <div className="space-y-4">
              <Card className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center shrink-0">
                    <MapPin size={18} className="text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-slate-900 text-sm">公司地址</h3>
                    <p className="text-sm text-slate-600 mt-0.5">{brandInfo.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center shrink-0">
                    <Phone size={18} className="text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-slate-900 text-sm">联系电话</h3>
                    <a href={`tel:${brandInfo.phone}`} className="text-sm text-primary-600 hover:underline mt-0.5 block">
                      {brandInfo.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center shrink-0">
                    <Mail size={18} className="text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-slate-900 text-sm">电子邮箱</h3>
                    <a href={`mailto:${brandInfo.email}`} className="text-sm text-primary-600 hover:underline mt-0.5 block">
                      {brandInfo.email}
                    </a>
                  </div>
                </div>
                {brandInfo.wechat && (
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center shrink-0">
                      <MessageCircle size={18} className="text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-medium text-slate-900 text-sm">微信</h3>
                      <p className="text-sm text-green-600 mt-0.5 font-mono">{brandInfo.wechat}</p>
                      <p className="text-xs text-slate-400 mt-0.5">扫码或搜索微信号添加</p>
                    </div>
                  </div>
                )}
                {brandInfo.douyin && (
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-pink-50 flex items-center justify-center shrink-0">
                      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-current text-pink-500" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-medium text-slate-900 text-sm">抖音</h3>
                      <p className="text-sm text-pink-600 mt-0.5 font-mono">{brandInfo.douyin}</p>
                      <p className="text-xs text-slate-400 mt-0.5">抖音搜索关注看案例</p>
                    </div>
                  </div>
                )}
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center shrink-0">
                    <Clock size={18} className="text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-slate-900 text-sm">营业时间</h3>
                    <p className="text-sm text-slate-600 mt-0.5">周一至周六 9:00 - 18:00</p>
                  </div>
                </div>
              </Card>

              {/* Map - 集成OpenStreetMap */}
              <div className="rounded-xl overflow-hidden bg-slate-200 aspect-[4/3] relative">
                <iframe
                  title="名辉家具位置地图"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=114.195%2C30.535%2C114.225%2C30.555&layer=mapnik&marker=30.545%2C114.21"
                  className="w-full h-full border-0"
                  loading="lazy"
                  allowFullScreen
                />
                {/* 地图覆盖层信息 */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <p className="text-white text-sm font-medium">名辉家具展厅</p>
                  <p className="text-white/80 text-xs mt-0.5">{brandInfo.address}</p>
                  <a
                    href="https://www.openstreetmap.org/?mlat=30.545&mlon=114.21#map=15/30.545/114.210"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-ai-300 hover:text-white mt-1 transition-colors"
                  >
                    在新窗口打开地图 →
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card>
                {isSubmitted ? (
                  <div className="text-center py-12 animate-fade-in">
                    <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 flex items-center justify-center mb-4">
                      <CheckCircle size={32} className="text-emerald-500" />
                    </div>
                    <h3 className="font-display text-xl font-semibold text-slate-900 mb-2">提交成功！</h3>
                    <p className="text-slate-600 mb-6">感谢您的留言，我们将在24小时内与您联系。</p>
                    <Button variant="outline" onClick={() => { setIsSubmitted(false); setFormState({ name: '', email: '', phone: '', subject: '', message: '' }); }}>
                      提交新的留言
                    </Button>
                  </div>
                ) : (
                  <>
                    <h2 className="font-display text-xl font-semibold text-slate-900 mb-6">在线留言</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input
                          label="姓名 *"
                          placeholder="请输入您的姓名"
                          value={formState.name}
                          onChange={(e) => handleChange('name', e.target.value)}
                          error={errors.name}
                        />
                        <Input
                          label="邮箱 *"
                          type="email"
                          placeholder="example@email.com"
                          value={formState.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          error={errors.email}
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input
                          label="手机号 *"
                          type="tel"
                          placeholder="请输入手机号码"
                          value={formState.phone}
                          onChange={(e) => handleChange('phone', e.target.value)}
                          error={errors.phone}
                        />
                        <Input
                          label="主题 *"
                          placeholder="请输入咨询主题"
                          value={formState.subject}
                          onChange={(e) => handleChange('subject', e.target.value)}
                          error={errors.subject}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">
                          留言内容 *
                        </label>
                        <textarea
                          rows={5}
                          placeholder="请详细描述您的需求..."
                          value={formState.message}
                          onChange={(e) => handleChange('message', e.target.value)}
                          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                        />
                        {errors.message && <p className="mt-1.5 text-sm text-red-500">{errors.message}</p>}
                      </div>
                      <Button
                        type="submit"
                        variant="accent"
                        size="lg"
                        isLoading={isSubmitting}
                        rightIcon={<Send size={18} />}
                        className="w-full sm:w-auto"
                      >
                        提交留言
                      </Button>
                    </form>
                  </>
                )}
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
