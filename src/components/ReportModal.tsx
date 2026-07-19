import { X, Check } from 'lucide-react';
import { InspectionReport } from '../types';

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  reportData: InspectionReport;
}

export default function ReportModal({ isOpen, onClose, reportData }: ReportModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-[#131317] border border-primary/20 max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-none p-6 md:p-8 relative shadow-2xl">
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-outline hover:text-white transition-colors p-2"
          aria-label="关闭"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Warning Badge at Top */}
        <div className="bg-amber-500/10 border border-amber-500/20 p-3 mb-6 text-center text-xs text-amber-400">
          本页面为数字化服务概念界面，不代替正式机动车检验报告。
        </div>

        {/* Traditional Report Style Wrapper (White background for authentic document layout) */}
        <div className="bg-white text-black p-6 md:p-8 font-sans border-t-8 border-primary">
          <div className="text-center border-b-2 border-black/10 pb-6 mb-6">
            <h3 className="text-2xl font-bold tracking-tight text-gray-900">东平金利源机动车检测中心</h3>
            <p className="text-xs font-semibold text-gray-500 tracking-widest uppercase mt-1">
              机动车安全技术检验 & 尾气排放检测报告
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs border-b border-black/5 pb-4 mb-6">
            <div>
              <p className="text-gray-500">检测车辆 (车牌号码):</p>
              <p className="font-bold text-lg text-gray-900">{reportData.plateNumber}</p>
            </div>
            <div>
              <p className="text-gray-500">报告单号:</p>
              <p className="font-mono text-gray-800">{reportData.reportNumber}</p>
            </div>
            <div>
              <p className="text-gray-500">车型与说明:</p>
              <p className="text-gray-800 font-medium">{reportData.vehicleModel}</p>
            </div>
            <div>
              <p className="text-gray-500">检测日期:</p>
              <p className="text-gray-800 font-medium">{reportData.inspectionDate}</p>
            </div>
          </div>

          {/* Core Table */}
          <div className="space-y-4 mb-8">
            <h4 className="text-sm font-bold text-gray-900 border-b border-black/10 pb-2 flex items-center justify-between">
              <span>检验项目明细</span>
              <span className="text-xs font-normal text-gray-500">（全部判定项）</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex justify-between items-center border-b border-gray-100 py-1.5 px-1">
                <span className="text-sm text-gray-700">制动性能 (刹车系统)</span>
                <span className="text-emerald-600 font-bold text-sm flex items-center gap-1">
                  <Check className="w-4 h-4" /> {reportData.results.braking}
                </span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-100 py-1.5 px-1">
                <span className="text-sm text-gray-700">灯光系统 (强光与高低)</span>
                <span className="text-emerald-600 font-bold text-sm flex items-center gap-1">
                  <Check className="w-4 h-4" /> {reportData.results.lighting}
                </span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-100 py-1.5 px-1">
                <span className="text-sm text-gray-700">尾气排放 (废气污染)</span>
                <span className="text-emerald-600 font-bold text-sm flex items-center gap-1">
                  <Check className="w-4 h-4" /> {reportData.results.emission}
                </span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-100 py-1.5 px-1">
                <span className="text-sm text-gray-700">底盘结构 (底盘稳固性)</span>
                <span className="text-emerald-600 font-bold text-sm flex items-center gap-1">
                  <Check className="w-4 h-4" /> {reportData.results.chassis}
                </span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-100 py-1.5 px-1">
                <span className="text-sm text-gray-700">轮胎及外观 (花纹及外观)</span>
                <span className="text-emerald-600 font-bold text-sm flex items-center gap-1">
                  <Check className="w-4 h-4" /> {reportData.results.appearance}
                </span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-100 py-1.5 px-1">
                <span className="text-sm text-gray-700">悬架状态 (减震系统)</span>
                <span className="text-emerald-600 font-bold text-sm flex items-center gap-1">
                  <Check className="w-4 h-4" /> {reportData.results.suspension}
                </span>
              </div>
              <div className="col-span-1 sm:col-span-2 flex justify-between items-center border-b border-gray-100 py-1.5 px-1">
                <span className="text-sm text-gray-700">道路试验 (路试动态参数)</span>
                <span className="text-emerald-600 font-bold text-sm flex items-center gap-1">
                  <Check className="w-4 h-4" /> {reportData.results.roadTest}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-4 border border-gray-200/50 mb-6 text-xs text-gray-800 leading-relaxed">
            <p className="font-bold mb-1">综合检验结论：</p>
            <p>{reportData.conclusion}</p>
          </div>

          <div className="flex justify-between items-center text-[10px] text-gray-400">
            <span>数据源：东平金利源检测中心概念数字平台</span>
            <span>签发人：系统评定</span>
          </div>
        </div>

        {/* Footer actions */}
        <div className="mt-6 flex justify-end gap-3">
          <button 
            onClick={onClose} 
            className="w-full sm:w-auto bg-primary-container hover:bg-primary-dark text-white font-bold py-2.5 px-6 transition-all"
          >
            返回主页
          </button>
        </div>
      </div>
    </div>
  );
}
