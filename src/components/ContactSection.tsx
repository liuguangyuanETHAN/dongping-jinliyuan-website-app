import { Phone, Navigation, MapPin, Clock } from 'lucide-react';

export default function ContactSection() {
  
  const handleNavigation = () => {
    // Alert user first as requested by Section Five
    alert('实际位置请以地图导航结果为准。');
    
    // Open Gaode / AMap online search for the center
    const searchUrl = `https://uri.amap.com/search?keyword=${encodeURIComponent('东平金利源机动车检测中心')}`;
    window.open(searchUrl, '_blank');
  };

  return (
    <section id="contact" className="py-16 md:py-28 px-4 md:px-10 bg-background-dark max-w-[1440px] mx-auto">
      
      {/* Outer Grid Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-[#131317] border border-primary/20 relative overflow-hidden shadow-2xl">
        
        {/* Left Side: Contact Information Cards */}
        <div className="col-span-12 lg:col-span-5 p-6 md:p-12 flex flex-col justify-between space-y-10">
          
          <div>
            <span className="text-xs font-bold text-primary uppercase tracking-widest block mb-2">
              联系我们 · 贴心服务
            </span>
            <h2 className="text-3xl font-bold text-white">东平金利源机动车检测中心</h2>
            <p className="text-sm text-outline mt-2 leading-relaxed">
              随时欢迎您来电垂询。专业的服务顾问将为您解答关于机动车检测、尾气排放检验及车管业务的一切疑问。
            </p>
          </div>

          <div className="space-y-6">
            
            {/* Address */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">检测中心地址</p>
                <p className="text-xs text-outline mt-1">山东省泰安市东平县州城街道</p>
              </div>
            </div>

            {/* Hotlines */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">咨询服务热线</p>
                <p className="text-xs text-outline mt-1 font-mono">
                  0538-2451066 / 0538-2451088
                </p>
              </div>
            </div>

            {/* Business Hours */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">业务营业时间</p>
                <p className="text-xs text-outline mt-1">
                  具体营业时间请提前电话咨询检测中心
                </p>
              </div>
            </div>

          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-outline-variant/10">
            <button 
              onClick={handleNavigation}
              className="flex-1 bg-primary hover:bg-primary-dark text-white font-bold py-3.5 px-6 text-xs md:text-sm flex items-center justify-center gap-2 transition-all active:scale-98"
            >
              <Navigation className="w-4 h-4" />
              一键导航
            </button>
            <a 
              href="tel:0538-2451066"
              className="flex-1 border border-outline-variant hover:border-white/50 text-white font-bold py-3.5 px-6 text-xs md:text-sm flex items-center justify-center gap-2 transition-all active:scale-98 text-center"
            >
              <Phone className="w-4 h-4 text-primary" />
              电话咨询 (2451066)
            </a>
          </div>

        </div>

        {/* Right Side: Visual High-Tech Map Layout with mock location pointer */}
        <div className="col-span-12 lg:col-span-7 h-[350px] lg:h-auto min-h-[400px] relative bg-[#1b1b1f] overflow-hidden group">
          
          {/* Status Indicator overlay */}
          <div className="absolute top-4 left-4 z-20">
            <div className="bg-[#0a0a0c]/90 backdrop-blur-md px-4 py-1.5 border border-[#00e0b3]/30 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00e0b3] shadow-[0_0_8px_#00e0b3] animate-pulse"></span>
              <span className="text-[11px] font-bold text-[#00e0b3]">正在营业</span>
            </div>
          </div>

          {/* High Tech Map illustration with scale hover effect */}
          <div 
            className="w-full h-full bg-cover bg-center grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-90 transition-all duration-1000 ease-out"
            style={{ 
              backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDjGHV9ty3oKFXJhF2bwbROP5mOIKs47bom_JobPurKvdwP4f8ScMv-_JPRhuCrmyBNHnFt8_dpaV1NO45zRjY_OW6Q9cdlyZz0Ak6pcJ8cJ3Qxiic_cKnQthOepa_0m-vAT_ce3TgrDe1VR0wRjKBdxRMzMJz6RZuIraU7FlsIl9bqHMzHwKRFSgavaRdMYYE1t_JaPeooJVJ9hvC-grkFxS-zyvwzLNLlhhf2KSsVRSjTs3S-T7WgHpyrhqumAN6H6gOCgdPjPV6q')" 
            }}
          />

          {/* Location pin indicator */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="bg-[#0a0a0c]/90 backdrop-blur-md px-4 py-2.5 border border-primary/40 text-xs text-white max-w-[280px] text-center shadow-2xl leading-relaxed">
              <p className="font-bold text-[#b3c5ff]">东平金利源机动车检测中心</p>
              <p className="text-[10px] text-outline mt-1">位置示意，实际位置请以地图导航结果为准。</p>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}
