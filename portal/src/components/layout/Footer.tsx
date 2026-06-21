import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, ArrowUpRight, Bot, MessageCircle } from 'lucide-react';
import { brandInfo } from '@/data/navigation';
import { ROUTES } from '@/constants/routes';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary-900 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-1">
            <Link to={ROUTES.HOME} className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white font-display font-bold text-lg">
                名
              </div>
              <span className="font-display font-bold text-xl">{brandInfo.name}</span>
            </Link>
            <p className="text-primary-200 text-sm leading-relaxed mb-6">
              {brandInfo.description}
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z"/></svg>
              </a>
              <a href={`mailto:${brandInfo.email}`} className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">快速链接</h3>
            <ul className="space-y-3">
              {[
                { label: '关于我们', path: ROUTES.ABOUT },
                { label: '家居指南', path: ROUTES.NEWS },
                { label: '产品中心', path: ROUTES.PRODUCTS },
                { label: '联系我们', path: ROUTES.CONTACT },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-primary-200 hover:text-white text-sm flex items-center gap-1.5 transition-colors group"
                  >
                    <ArrowUpRight size={13} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* AI Services */}
          <div>
            <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
              <Bot size={16} className="text-ai-400" />
              智能服务
            </h3>
            <ul className="space-y-3">
              {[
                { label: '智能问答', path: ROUTES.CHAT },
                { label: '知识库中心', path: ROUTES.KNOWLEDGE_BASE },
                { label: 'AI 应用商店', path: ROUTES.AGENTS },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-primary-200 hover:text-white text-sm flex items-center gap-1.5 transition-colors group"
                  >
                    <ArrowUpRight size={13} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-white mb-4">联系方式</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-primary-200">
                <MapPin size={16} className="mt-0.5 shrink-0 text-accent-400" />
                <span>{brandInfo.address}</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-primary-200">
                <Phone size={16} className="shrink-0 text-accent-400" />
                <a href={`tel:${brandInfo.phone}`} className="hover:text-white transition-colors">
                  {brandInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-primary-200">
                <Mail size={16} className="shrink-0 text-accent-400" />
                <a href={`mailto:${brandInfo.email}`} className="hover:text-white transition-colors">
                  {brandInfo.email}
                </a>
              </li>
              {brandInfo.wechat && (
                <li className="flex items-center gap-3 text-sm text-primary-200">
                  <MessageCircle size={16} className="shrink-0 text-accent-400" />
                  <span>微信：{brandInfo.wechat}</span>
                </li>
              )}
              {brandInfo.douyin && (
                <li className="flex items-center gap-3 text-sm text-primary-200">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0 fill-current text-accent-400" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
                  </svg>
                  <span>抖音：{brandInfo.douyin}</span>
                </li>
              )}
              <li className="flex items-start gap-3 text-sm text-primary-200">
                <Clock size={16} className="mt-0.5 shrink-0 text-accent-400" />
                <span>周一至周六 9:00-18:00</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-sm text-primary-300">
              © {currentYear} 武汉名辉家具. All rights reserved.
            </p>
            <p className="text-xs text-primary-400">
              设计由熊鹏
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
