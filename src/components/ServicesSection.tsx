import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { CORE_SERVICES } from '../data';

interface ServicesSectionProps {
  onOpenGuidelines: () => void;
  onOpenBooking: () => void;
}

export default function ServicesSection({ onOpenGuidelines, onOpenBooking }: ServicesSectionProps) {
  return (
    <section id="services" className="py-16 md:py-28 px-4 md:px-10 bg-[#0e0e12]">
      <div className="max-w-[1440px] mx-auto">
        
        {/* Section Header */}
        <div className="mb-12 md:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-primary uppercase tracking-widest block mb-2">
              专业服务 · 放心保障
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">核心业务范围</h2>
            <p className="text-[#c2c6d8] mt-2 text-sm md:text-base">
              官方资质检验机构，为您提供一站式机动车检测与车辆行政事务登记代办。
            </p>
          </div>
          <div className="hidden md:block h-[1px] flex-1 bg-outline-variant/20 mx-8"></div>
          <div className="text-right">
            <span className="text-xs text-outline italic">
              所有项目均严格依据国家公安、环保部门检测规范执行。
            </span>
          </div>
        </div>

        {/* Services List - Mobile stacked / Desktop alternates */}
        <div className="space-y-12 md:space-y-20">
          {CORE_SERVICES.map((service, index) => {
            const isEven = index % 2 === 1;
            return (
              <div 
                key={service.id} 
                className={`group grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 bg-[#131317] border border-[#0066ff]/10 hover:border-[#0066ff]/50 hover:shadow-[0_0_30px_rgba(0,102,255,0.12)] transition-all duration-500 overflow-hidden`}
              >
                {/* Image Area */}
                <div className={`col-span-12 lg:col-span-6 h-[240px] md:h-[380px] overflow-hidden relative ${isEven ? 'lg:order-2' : ''}`}>
                  <img 
                    src={service.imageUrl} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#131317]/50 to-transparent"></div>
                  {/* Floating Number Accent */}
                  <div className="absolute top-4 left-4 bg-[#0a0a0c]/80 backdrop-blur-md px-3 py-1 text-xs font-mono font-bold text-primary border border-primary/20">
                    0{index + 1}
                  </div>
                </div>

                {/* Info Text Area */}
                <div className="col-span-12 lg:col-span-6 p-6 md:p-10 flex flex-col justify-center space-y-4 md:space-y-6">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-primary transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-sm md:text-base text-outline mt-3 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {/* Bullet points */}
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {service.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-center gap-2.5 text-xs md:text-sm text-[#c2c6d8]">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Actions inside card with micro hover glow */}
                  <div className="pt-4 flex flex-wrap gap-4">
                    {service.id === 'registration' ? (
                      <button 
                        onClick={onOpenGuidelines}
                        className="border border-primary/20 hover:border-primary hover:bg-primary/5 text-[#b3c5ff] hover:text-white font-bold py-2.5 px-6 text-xs md:text-sm transition-all flex items-center gap-2"
                      >
                        <span>办事指南</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    ) : (
                      <button 
                        onClick={onOpenBooking}
                        className="bg-primary/10 hover:bg-primary/20 border border-primary/30 hover:border-primary text-[#b3c5ff] hover:text-white font-bold py-2.5 px-6 text-xs md:text-sm transition-all flex items-center gap-2"
                      >
                        <span>预约此服务</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
