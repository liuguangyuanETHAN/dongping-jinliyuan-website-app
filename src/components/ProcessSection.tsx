import { PROCESS_FLOW_STEPS } from '../data';
import { CheckCircle2, ChevronRight, Zap } from 'lucide-react';

export default function ProcessSection() {
  return (
    <section id="process" className="py-16 md:py-24 bg-background-dark overflow-hidden border-y border-outline-variant/10">
      <div className="max-w-[1440px] mx-auto px-4 md:px-10">
        
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="text-xs font-bold text-[#00e0b3] uppercase tracking-widest bg-[#00e0b3]/10 px-3 py-1 inline-block mb-3">
            可视化流水作业
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white">检测流程示意廊</h2>
          <p className="text-outline mt-2 text-sm md:text-base max-w-2xl mx-auto">
            一站式标准全电控检测流水线，过程全程影像监控，客观公正，透明高效。
          </p>
        </div>

        {/* Process Flow Map (Scroll container) */}
        <div className="relative py-6 md:py-10 overflow-x-auto no-scrollbar scroll-smooth">
          <div className="flex justify-between items-center gap-4 min-w-[920px] px-4">
            
            {PROCESS_FLOW_STEPS.map((stepItem, index) => {
              const isCompleted = stepItem.status === 'completed';
              const isOngoing = stepItem.status === 'ongoing';
              const isLast = index === PROCESS_FLOW_STEPS.length - 1;

              return (
                <div key={stepItem.step} className="flex-1 flex items-center gap-2">
                  
                  {/* Step Card */}
                  <div className="flex flex-col items-center gap-3 text-center shrink-0 w-28 md:w-36">
                    {/* Circle Indicator */}
                    <div 
                      className={`w-14 h-14 md:w-16 md:h-16 rounded-full border-2 flex items-center justify-center transition-all duration-300 relative ${
                        isCompleted 
                          ? 'border-[#00e0b3] bg-[#00e0b3]/10 text-[#00e0b3]' 
                          : isOngoing 
                            ? 'border-primary bg-primary/20 text-white shadow-[0_0_20px_rgba(0,102,255,0.4)]' 
                            : 'border-outline-variant/40 bg-[#131317] text-outline'
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="w-6 h-6" />
                      ) : (
                        <span className="font-bold text-base md:text-lg">{stepItem.step}</span>
                      )}

                      {/* Flashing ongoing badge */}
                      {isOngoing && (
                        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-[9px] font-bold px-2 py-0.5 rounded-none animate-bounce whitespace-nowrap">
                          进行中
                        </span>
                      )}
                    </div>

                    {/* Step Title */}
                    <span 
                      className={`text-xs md:text-sm font-bold tracking-tight ${
                        isCompleted 
                          ? 'text-[#00e0b3]' 
                          : isOngoing 
                            ? 'text-primary' 
                            : 'text-outline'
                      }`}
                    >
                      {stepItem.name}
                    </span>
                  </div>

                  {/* Connector Line */}
                  {!isLast && (
                    <div className="flex-1 flex justify-center items-center">
                      <div 
                        className={`h-[2px] w-full relative ${
                          isCompleted 
                            ? 'bg-gradient-to-r from-[#00e0b3] to-[#0066ff]' 
                            : 'bg-outline-variant/20'
                        }`}
                      >
                        {isCompleted && (
                          <div className="absolute right-0 top-1/2 -translate-y-1/2">
                            <ChevronRight className="w-4 h-4 text-primary" />
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                </div>
              );
            })}

          </div>
        </div>

        {/* Swipe hint for mobile devices */}
        <div className="block lg:hidden text-center mt-4 text-[10px] text-outline/50">
          <span>* 检测流程支持左右拖拽横向滑动查看</span>
        </div>

      </div>
    </section>
  );
}
