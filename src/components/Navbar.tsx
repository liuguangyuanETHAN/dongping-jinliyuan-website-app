import { useState, useEffect } from 'react';
import { Menu, X, BookOpen, Calendar, HelpCircle } from 'lucide-react';

interface NavbarProps {
  onOpenGuidelines: () => void;
  onOpenBooking: () => void;
}

export default function Navbar({ onOpenGuidelines, onOpenBooking }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of the navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#0a0a0c]/90 backdrop-blur-md border-b border-outline-variant/15 py-3 shadow-lg' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 md:px-10 flex justify-between items-center">
        {/* Brand Logo */}
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
          className="text-left flex flex-col hover:opacity-90 transition-opacity"
        >
          <span className="text-xl md:text-2xl font-bold tracking-tight text-[#b3c5ff]">
            东平金利源机动车检测中心
          </span>
          <span className="text-[10px] text-primary tracking-widest hidden sm:inline-block">
            数字化服务概念演示
          </span>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8">
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
            className="text-sm font-medium text-white hover:text-primary transition-colors cursor-pointer"
          >
            首页
          </button>
          <button 
            onClick={() => scrollToSection('services')} 
            className="text-sm font-medium text-[#c2c6d8] hover:text-primary transition-colors cursor-pointer"
          >
            检测服务
          </button>
          <button 
            onClick={() => scrollToSection('process')} 
            className="text-sm font-medium text-[#c2c6d8] hover:text-primary transition-colors cursor-pointer"
          >
            办理流程
          </button>
          <button 
            onClick={() => scrollToSection('appointment')} 
            className="text-sm font-medium text-[#c2c6d8] hover:text-primary transition-colors cursor-pointer"
          >
            预约检测
          </button>
          <button 
            onClick={() => scrollToSection('query')} 
            className="text-sm font-medium text-[#c2c6d8] hover:text-primary transition-colors cursor-pointer"
          >
            进度查询
          </button>
          <button 
            onClick={() => scrollToSection('contact')} 
            className="text-sm font-medium text-[#c2c6d8] hover:text-primary transition-colors cursor-pointer"
          >
            联系我们
          </button>
        </nav>

        {/* Desktop Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          <button 
            onClick={() => scrollToSection('appointment')} 
            className="bg-primary hover:bg-primary-dark text-on-primary font-bold px-5 py-2 text-sm transition-all"
          >
            预约检测
          </button>
          <button 
            onClick={onOpenGuidelines} 
            className="border border-outline-variant hover:bg-white/5 text-white font-bold px-5 py-2 text-sm transition-all flex items-center gap-1.5"
          >
            <BookOpen className="w-4 h-4" />
            办事指南
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
          className="lg:hidden text-white p-2 hover:text-primary transition-colors"
          aria-label="菜单"
        >
          {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <div 
        className={`fixed inset-0 top-[60px] bg-[#0a0a0c]/98 z-30 transition-all duration-300 lg:hidden flex flex-col p-6 ${
          isMobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
        }`}
      >
        <nav className="flex flex-col gap-5 text-lg font-medium border-b border-outline-variant/10 pb-6 mb-6">
          <button 
            onClick={() => { setIsMobileMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }} 
            className="text-left text-white py-2"
          >
            首页
          </button>
          <button 
            onClick={() => scrollToSection('services')} 
            className="text-left text-[#c2c6d8] py-2"
          >
            检测服务
          </button>
          <button 
            onClick={() => scrollToSection('process')} 
            className="text-left text-[#c2c6d8] py-2"
          >
            办理流程
          </button>
          <button 
            onClick={() => scrollToSection('appointment')} 
            className="text-left text-[#c2c6d8] py-2"
          >
            预约检测
          </button>
          <button 
            onClick={() => scrollToSection('query')} 
            className="text-left text-[#c2c6d8] py-2"
          >
            进度查询
          </button>
          <button 
            onClick={() => scrollToSection('contact')} 
            className="text-left text-[#c2c6d8] py-2"
          >
            联系我们
          </button>
        </nav>

        <div className="flex flex-col gap-4 mt-auto">
          <button 
            onClick={() => { setIsMobileMenuOpen(false); scrollToSection('appointment'); }} 
            className="w-full bg-primary hover:bg-primary-dark text-on-primary font-bold py-3.5 text-center flex items-center justify-center gap-2"
          >
            <Calendar className="w-5 h-5" />
            预约检测
          </button>
          <button 
            onClick={() => { setIsMobileMenuOpen(false); onOpenGuidelines(); }} 
            className="w-full border border-outline-variant hover:bg-white/5 text-white font-bold py-3.5 text-center flex items-center justify-center gap-2"
          >
            <BookOpen className="w-5 h-5" />
            办事指南
          </button>
        </div>
      </div>
    </header>
  );
}
