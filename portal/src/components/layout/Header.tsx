import { useState, useRef, useEffect, useCallback } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ChevronDown, Bot, Sparkles } from 'lucide-react';
import { cn } from '@/utils';
import { navigation, brandInfo } from '@/data/navigation';
import { ROUTES } from '@/constants/routes';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // 路由变化时关闭
  useEffect(() => {
    setOpenDropdown(null);
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    return () => { if (closeTimerRef.current) clearTimeout(closeTimerRef.current); };
  }, []);

  // 关闭下拉框（延迟）
  const scheduleClose = useCallback(() => {
    closeTimerRef.current = setTimeout(() => setOpenDropdown(null), 300);
  }, []);

  // 取消关闭 + 打开指定下拉框
  const openMenu = useCallback((label: string) => {
    if (closeTimerRef.current) { clearTimeout(closeTimerRef.current); closeTimerRef.current = null; }
    setOpenDropdown(label);
  }, []);

  // 点击子菜单项
  const goTo = useCallback((path: string) => {
    setOpenDropdown(null);
    if (closeTimerRef.current) { clearTimeout(closeTimerRef.current); }
    navigate(path);
  }, [navigate]);

  return (
    <header className="fixed top-0 left-0 right-0 z-[9999] bg-white/95 backdrop-blur-md border-b border-slate-200/50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 lg:h-18">
          {/* Logo */}
          <Link to={ROUTES.HOME} className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-gradient-to-br from-primary-800 to-primary-600 rounded-lg flex items-center justify-center text-white font-display font-bold text-lg">
              名
            </div>
            <div className="hidden sm:block">
              <span className="font-display font-bold text-xl text-slate-900">{brandInfo.name}</span>
              <span className="hidden md:inline-block ml-2 text-xs text-slate-400">品质生活</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1" onMouseLeave={scheduleClose}>
            {navigation.map((item) => {
              const hasChildren = item.children && item.children.length > 0;
              const isOpen = openDropdown === item.label;

              return (
                <div
                  key={item.path}
                  ref={isOpen ? dropdownRef : undefined}
                  className="relative"
                  onMouseEnter={() => hasChildren && openMenu(item.label)}
                >
                  {/* 有子菜单 → div(可toggle)；无子菜单 → Link */}
                  {hasChildren ? (
                    <div
                      className={cn(
                        'flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium cursor-pointer select-none',
                        'transition-colors duration-150',
                        isOpen ? 'text-primary-800 bg-primary-50' : 'text-slate-600 hover:text-primary-800 hover:bg-slate-50'
                      )}
                      onClick={() => isOpen ? setOpenDropdown(null) : openMenu(item.label)}
                    >
                      {item.icon && <span>{item.icon}</span>}
                      {item.label === '智能服务' && <Bot size={16} className="text-ai-500" />}
                      {item.label}
                      <ChevronDown size={14} className={cn('mt-0.5 transition-transform duration-200', isOpen && 'rotate-180')} />
                    </div>
                  ) : (
                    <Link to={item.path}
                      className={cn(
                        'flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-150',
                        location.pathname === item.path ? 'text-primary-800 bg-primary-50' : 'text-slate-600 hover:text-primary-800 hover:bg-slate-50'
                      )}>
                      {item.icon && <span>{item.icon}</span>}
                      {item.label}
                    </Link>
                  )}

                  {/* 下拉面板 */}
                  {hasChildren && isOpen && (
                    <div
                      className="absolute top-full left-0 pt-2 w-56 z-[9999]"
                      onMouseEnter={() => openMenu(item.label)}
                    >
                      <div className="bg-white rounded-xl shadow-xl border border-slate-100 py-2 animate-fade-in">
                        {item.children!.map((child) => (
                          <div
                            key={child.path}
                            onClick={() => goTo(child.path)}
                            className={cn(
                              'flex items-center gap-2.5 px-4 py-2.5 mx-1 rounded-lg cursor-pointer',
                              'text-sm transition-colors duration-100 select-none',
                              location.pathname === child.path
                                ? 'text-ai-600 bg-ai-50'
                                : 'text-slate-700 hover:text-ai-600 hover:bg-slate-50'
                            )}
                          >
                            {child.label === '智能问答' && <Sparkles size={14} />}
                            {child.label}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right */}
          <div className="flex items-center gap-3">
            <Link to={ROUTES.CHAT}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-ai-500 to-ai-600 text-white text-sm font-medium rounded-lg hover:from-ai-600 hover:to-ai-700 transition-all shadow-md">
              <Bot size={16} /> AI 助手
            </Link>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100">
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 shadow-lg animate-slide-up">
          <nav className="container mx-auto px-4 py-4 space-y-1">
            {navigation.map((item) => (
              <div key={item.path}>
                <Link to={item.path} onClick={() => setIsMenuOpen(false)}
                  className={cn('flex items-center justify-between px-4 py-3 rounded-lg text-base font-medium', location.pathname === item.path ? 'text-primary-800 bg-primary-50' : 'text-slate-700')}>
                  <span className="flex items-center gap-2">{item.icon && <span>{item.icon}</span>}{item.label}</span>
                  {item.children && <ChevronDown size={16} />}
                </Link>
                {item.children && (
                  <div className="ml-6 mt-1 space-y-1">
                    {item.children.map((child) => (
                      <Link key={child.path} to={child.path} onClick={() => setIsMenuOpen(false)}
                        className={cn('flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm', location.pathname === child.path ? 'text-ai-600 bg-ai-50' : 'text-slate-600 hover:text-ai-600')}>
                        {child.label === '智能问答' && <Sparkles size={14} />}{child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
