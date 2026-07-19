import { QrCode, Shield } from 'lucide-react';

export default function FooterSection() {
  return (
    <footer className="w-full py-16 px-4 md:px-10 border-t border-outline-variant/15 bg-[#0e0e12]">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        
        {/* Left column: Branding details */}
        <div className="space-y-6 text-center lg:text-left">
          <div className="text-2xl md:text-3xl font-bold text-[#b3c5ff]">
            东平金利源机动车检测中心
          </div>
          <p className="text-xs md:text-sm text-[#c2c6d8] max-w-md mx-auto lg:mx-0 leading-relaxed">
            秉承“公正、科学、准确、高效”的服务宗旨，致力于为广大车主提供全方位、高质量的机动车安全技术检验、尾气排放检测及车管行政业务代办。
          </p>
          
          <div className="flex justify-center lg:justify-start gap-6 pt-2 text-xs text-outline">
            <a href="#" className="hover:text-primary transition-colors underline decoration-primary/20 underline-offset-4">
              法律声明
            </a>
            <a href="#" className="hover:text-primary transition-colors underline decoration-primary/20 underline-offset-4">
              隐私政策
            </a>
            <a href="#" className="hover:text-primary transition-colors underline decoration-primary/20 underline-offset-4">
              服务协议
            </a>
          </div>
        </div>

        {/* Right column: Action badges and QRs */}
        <div className="flex flex-col items-center lg:items-end justify-between gap-8">
          
          <div className="flex gap-8 md:gap-12">
            
            {/* QR 1 */}
            <div className="text-center group">
              <div className="w-20 h-20 md:w-24 md:h-24 bg-[#1b1b1f] mb-2.5 flex items-center justify-center border border-outline-variant/10 group-hover:border-primary transition-colors duration-300">
                <QrCode className="w-12 h-12 text-outline group-hover:text-primary transition-colors" />
              </div>
              <span className="text-[10px] text-outline block">官方微信公众号</span>
            </div>

            {/* QR 2 */}
            <div className="text-center group">
              <div className="w-20 h-20 md:w-24 md:h-24 bg-[#1b1b1f] mb-2.5 flex items-center justify-center border border-outline-variant/10 group-hover:border-primary transition-colors duration-300">
                <QrCode className="w-12 h-12 text-outline group-hover:text-primary transition-colors" />
              </div>
              <span className="text-[10px] text-outline block">在线进度查询</span>
            </div>

          </div>

          {/* Copyright details */}
          <div className="text-center lg:text-right space-y-1.5 text-xs text-outline/60">
            <p className="flex items-center justify-center lg:justify-end gap-1.5">
              <Shield className="w-3.5 h-3.5 text-primary" />
              <span>© 东平金利源机动车检测中心 版权所有</span>
            </p>
            <p className="text-[10px]">技术支持：数字化服务平台演示系统</p>
          </div>

        </div>

      </div>
    </footer>
  );
}
