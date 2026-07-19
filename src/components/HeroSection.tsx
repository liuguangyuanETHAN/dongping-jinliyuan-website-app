import { useEffect, useState } from 'react';
import { Calendar, Search, RefreshCw, Clock } from 'lucide-react';

interface HeroSectionProps {
  onStartBooking: () => void;
  onStartQuery: () => void;
}

export default function HeroSection({ onStartBooking, onStartQuery }: HeroSectionProps) {
  const [liveTime, setLiveTime] = useState('');
  const [queueCount, setQueueCount] = useState(8);
  const [inspectedCount, setInspectedCount] = useState(128);

  // High-tech live timer updating seconds
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const pad = (num: number) => String(num).padStart(2, '0');
      setLiveTime(`${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`);
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  // Simulating minor shifts in real-time metrics to show interactive dynamism
  useEffect(() => {
    const interval = setInterval(() => {
      // randomly shift queue slightly
      setQueueCount(prev => {
        const delta = Math.random() > 0.65 ? (Math.random() > 0.5 ? 1 : -1) : 0;
        const next = prev + delta;
        return next > 2 && next < 15 ? next : prev;
      });
      // increment inspected count occasionally
      if (Math.random() > 0.8) {
        setInspectedCount(prev => prev + 1);
      }
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-[650px] lg:min-h-[800px] flex items-center px-4 md:px-10 overflow-hidden bg-background-dark py-12 md:py-20">
      {/* Background with Ambient Overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="w-full h-full bg-cover bg-center scale-105" 
          style={{ 
            backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAkeCUVLZwfgxxiYkI2pT_4SjADv6jA9DmxPCKwGShvv1PHY-ZfQG7Lqh2ew9LZbt8SKmEtibh41CUqpHoK9iBcDWWBOUWbr5sBKpeZX8x8FiInk5JhTNER5Rnw8IayV_VW04JMGbmA0r_Ke5WMS0DFYn2JUAQIk2DDsJn9F1KadPZwZycZ_eVukwGx0Y5Z8OYPB9aXSGqoBIjlFi1ESLD5U1lfJgnZ7flHb0uDUjGLgFa5_uQiy2BPVSD6Uf0gymzKAAKT1qaE05EV')" 
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0c] via-[#0a0a0c]/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-transparent to-transparent"></div>
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 max-w-[1440px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-8">
        
        {/* Left Side: Brand Messages */}
        <div className="col-span-12 lg:col-span-7 space-y-6 md:space-y-8">
          <div>
            <span className="inline-block bg-primary/10 border border-primary/20 text-[#b3c5ff] text-xs font-bold px-3 py-1 mb-4 uppercase tracking-wider">
              官方资质检测站 · 放心托付
            </span>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight font-sans">
              专业高效 <br />
              <span className="text-[#b3c5ff]">机动车检测与登记</span>
            </h1>
            <p className="text-lg md:text-xl text-[#00e0b3] mt-4 font-semibold border-l-4 border-[#00e0b3] pl-4">
              每一次严格检测，都是对安全出行的负责
            </p>
            <p className="text-sm md:text-base text-[#c2c6d8] mt-4 max-w-xl leading-relaxed">
              东平金利源机动车检测中心提供全方位机动车安全技术检验、尾气排放检测及车辆登记代办服务，用先进设备与专业技术守护您的平安旅程。
            </p>
          </div>

          {/* Call to Actions */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={onStartBooking}
              className="bg-primary hover:bg-primary-dark text-white font-bold py-4 px-8 text-sm md:text-base transition-all shadow-[0_0_20px_rgba(0,102,255,0.2)] hover:shadow-[0_0_30px_rgba(0,102,255,0.4)] active:scale-98"
            >
              立即预约检测
            </button>
            <button 
              onClick={onStartQuery}
              className="border border-white/20 hover:border-white/50 hover:bg-white/5 text-white font-bold py-4 px-8 text-sm md:text-base transition-all active:scale-98 flex items-center justify-center gap-2"
            >
              <Search className="w-4 h-4" />
              查询检测进度
            </button>
          </div>
        </div>

        {/* Right Side: Operational Dashboard Terminal */}
        <div className="col-span-12 lg:col-span-5">
          <div className="bg-[#131317] border border-primary/20 p-6 md:p-8 relative overflow-hidden shadow-2xl">
            {/* Tech Scan Laser Line Overlay */}
            <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent animate-[scan_3s_linear_infinite] opacity-50"></div>
            
            <div className="flex justify-between items-center border-b border-outline-variant/20 pb-4 mb-6">
              <span className="text-sm font-bold text-white flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#00e0b3] shadow-[0_0_10px_#00e0b3] animate-pulse"></span>
                检测流水线运行正常
              </span>
              <span className="text-xs text-outline font-mono flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-primary" />
                更新时间: {liveTime || '09:42:15'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="p-4 bg-background-dark border border-outline-variant/10">
                <p className="text-xs text-outline mb-1">今日已检车辆</p>
                <p className="text-3xl md:text-4xl font-bold font-mono text-primary">
                  {inspectedCount} <span className="text-xs font-normal text-outline">辆</span>
                </p>
              </div>

              <div className="p-4 bg-background-dark border border-outline-variant/10">
                <p className="text-xs text-outline mb-1">当前上线排队</p>
                <p className="text-3xl md:text-4xl font-bold font-mono text-amber-400">
                  {String(queueCount).padStart(2, '0')} <span className="text-xs font-normal text-outline">辆</span>
                </p>
              </div>

              <div className="col-span-2 p-4 bg-background-dark border border-outline-variant/10">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-xs text-outline mb-1">预计排队等待时间</p>
                    <p className="text-xl md:text-2xl font-bold font-mono text-white">
                      15 <span className="text-xs font-normal text-outline">分钟</span>
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-outline mb-1">当前时段可预约</p>
                    <p className="text-sm font-bold text-[#00e0b3] bg-[#00e0b3]/10 px-2 py-1 inline-block mt-1">
                      余 12 位
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between text-[10px] text-outline/40 italic">
              <span>* 数据采用本地演示轮询算法实时更新</span>
              <span>页面数据仅用于界面展示</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
