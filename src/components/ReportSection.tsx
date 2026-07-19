import { SAMPLE_REPORT } from '../data';
import { FileText, CheckCircle } from 'lucide-react';

interface ReportSectionProps {
  onOpenReport: () => void;
}

export default function ReportSection({ onOpenReport }: ReportSectionProps) {
  return (
    <section className="py-16 md:py-24 px-4 md:px-10 bg-[#0e0e12]">
      <div className="max-w-[1440px] mx-auto text-center">
        
        {/* Section Title */}
        <div className="mb-12">
          <span className="text-xs font-bold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1 inline-block mb-3">
            电子化报告归档
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white">数字化服务报告</h2>
          <p className="text-outline mt-2 text-sm md:text-base max-w-2xl mx-auto">
            检测数据云端实时生成，车主可通过手机端随时查阅和下载电子版机动车技术性能诊断简报。
          </p>
        </div>

        {/* Paper Mockup Container */}
        <div className="bg-white text-black max-w-3xl mx-auto p-6 md:p-10 shadow-2xl relative overflow-hidden border-t-8 border-primary text-left">
          
          {/* Watermark/Stamp */}
          <div className="absolute top-4 right-4 md:top-8 md:right-8 w-20 h-20 md:w-28 md:h-28 bg-[#00e0b3]/10 flex items-center justify-center -rotate-12 translate-x-3 -translate-y-3 md:translate-x-6 md:-translate-y-6 border-4 border-dashed border-[#00e0b3] rounded-none">
            <span className="text-[#00513f] font-bold text-lg md:text-xl tracking-widest">
              合格印章
            </span>
          </div>

          {/* Warning Banner inside the paper */}
          <div className="bg-amber-500/10 border border-amber-500/20 p-2.5 mb-6 text-center text-[11px] text-amber-700 font-semibold">
            本页面为数字化服务概念界面，不代替正式机动车检验报告。
          </div>

          {/* Header metadata */}
          <div className="flex flex-col sm:flex-row justify-between border-b-2 border-black/10 pb-6 mb-6 gap-3">
            <div>
              <p className="text-[10px] text-black/40 uppercase tracking-widest font-bold">
                Digital Inspection Brief
              </p>
              <h3 className="text-2xl font-bold mt-1 text-gray-900">
                {SAMPLE_REPORT.plateNumber}
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                大众 途观L | 注册日期: 2021-05
              </p>
            </div>
            <div className="sm:text-right text-xs">
              <p className="font-bold text-gray-800">
                报告编号: JLY-20231027-0042
              </p>
              <p className="text-gray-500 mt-0.5">
                检测日期: {SAMPLE_REPORT.inspectionDate}
              </p>
            </div>
          </div>

          {/* Grid list of status items */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3.5 mb-8">
            <div className="flex justify-between items-center border-b border-gray-100 pb-1.5">
              <span className="text-xs font-bold text-gray-700">制动性能 (刹车系统)</span>
              <span className="text-[#00513f] font-bold text-xs bg-[#24ffcd]/20 px-2 py-0.5 flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5" /> 合格
              </span>
            </div>
            <div className="flex justify-between items-center border-b border-gray-100 pb-1.5">
              <span className="text-xs font-bold text-gray-700">灯光系统 (发光强度)</span>
              <span className="text-[#00513f] font-bold text-xs bg-[#24ffcd]/20 px-2 py-0.5 flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5" /> 合格
              </span>
            </div>
            <div className="flex justify-between items-center border-b border-gray-100 pb-1.5">
              <span className="text-xs font-bold text-gray-700">底盘结构 (部件紧固)</span>
              <span className="text-[#00513f] font-bold text-xs bg-[#24ffcd]/20 px-2 py-0.5 flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5" /> 合格
              </span>
            </div>
            <div className="flex justify-between items-center border-b border-gray-100 pb-1.5">
              <span className="text-xs font-bold text-gray-700">轮胎及外观 (花纹与车身)</span>
              <span className="text-[#00513f] font-bold text-xs bg-[#24ffcd]/20 px-2 py-0.5 flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5" /> 合格
              </span>
            </div>
            <div className="flex justify-between items-center border-b border-gray-100 pb-1.5">
              <span className="text-xs font-bold text-gray-700">尾气排放 (污染物分析)</span>
              <span className="text-[#00513f] font-bold text-xs bg-[#24ffcd]/20 px-2 py-0.5 flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5" /> 合格
              </span>
            </div>
            <div className="flex justify-between items-center border-b border-gray-100 pb-1.5">
              <span className="text-xs font-bold text-gray-700">悬架状态 (减震阻尼)</span>
              <span className="text-[#00513f] font-bold text-xs bg-[#24ffcd]/20 px-2 py-0.5 flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5" /> 合格
              </span>
            </div>
          </div>

          {/* Verdict Box */}
          <div className="bg-gray-50 border border-gray-200/50 p-4 mb-6 text-xs text-gray-800">
            <p className="font-bold mb-1">系统诊断建议:</p>
            <p>本阶段各项性能测试参数符合标准检测门槛。请注意日常对前照灯表面及轮胎花纹深度进行检查，确保不良气象条件下的行车视野与附着力稳定性。</p>
          </div>

          {/* Button trigger */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-4 border-t border-black/5">
            <span className="text-[10px] text-gray-400">
              * 检测数据仅供数字化服务功能演示使用
            </span>
            <button 
              onClick={onOpenReport}
              className="w-full sm:w-auto bg-black hover:bg-gray-800 text-white font-bold py-3 px-8 text-xs transition-all tracking-wider flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4" />
              查看完整报告
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
