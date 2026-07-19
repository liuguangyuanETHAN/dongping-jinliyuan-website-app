import { CheckCircle2, Phone, X } from 'lucide-react';
import { Appointment } from '../types';

interface SuccessModalProps {
  isOpen: boolean;
  appointmentData: Appointment | null;
  onClose: () => void;
}

export default function SuccessModal({ isOpen, appointmentData, onClose }: SuccessModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
      <div className="bg-[#131317] border border-[#00e0b3]/30 max-w-md w-full p-6 md:p-8 rounded-none relative shadow-2xl text-center">
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-outline hover:text-white transition-colors"
          aria-label="关闭"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 rounded-full bg-[#00e0b3]/10 flex items-center justify-center text-[#00e0b3] animate-pulse">
            <CheckCircle2 className="w-10 h-10" />
          </div>
        </div>

        <h3 className="text-2xl font-bold text-white mb-2">预约信息已提交</h3>
        <p className="text-[#00e0b3] font-semibold text-sm tracking-wide mb-6">
          数字化服务概念演示成功
        </p>

        {appointmentData && (
          <div className="bg-[#1b1b1f] border border-outline-variant/15 text-left p-4 mb-6 text-xs space-y-2">
            <div className="flex justify-between border-b border-outline-variant/10 pb-1.5">
              <span className="text-outline">预约车牌:</span>
              <span className="text-white font-bold">{appointmentData.plateNumber}</span>
            </div>
            <div className="flex justify-between border-b border-outline-variant/10 pb-1.5">
              <span className="text-outline">车辆类型:</span>
              <span className="text-white">{appointmentData.vehicleType}</span>
            </div>
            <div className="flex justify-between border-b border-outline-variant/10 pb-1.5">
              <span className="text-outline">检测业务:</span>
              <span className="text-white">{appointmentData.serviceType}</span>
            </div>
            <div className="flex justify-between border-b border-outline-variant/10 pb-1.5">
              <span className="text-outline">预约日期:</span>
              <span className="text-white">{appointmentData.date}</span>
            </div>
            <div className="flex justify-between border-b border-outline-variant/10 pb-1.5">
              <span className="text-outline">预约时段:</span>
              <span className="text-white">{appointmentData.timeSlot}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-outline">联系电话:</span>
              <span className="text-white">{appointmentData.phone}</span>
            </div>
          </div>
        )}

        <p className="text-outline text-xs leading-relaxed mb-8">
          本网站为东平金利源机动车检测中心数字化服务概念演示，实际预约是否成功，请以工作人员电话确认为准。
        </p>

        <div className="flex flex-col gap-3">
          <a 
            href="tel:0538-2451066" 
            className="w-full bg-primary-container hover:bg-primary-dark text-white font-bold py-3 px-4 flex items-center justify-center gap-2 transition-all"
          >
            <Phone className="w-4 h-4" />
            电话确认 (0538-2451066)
          </a>
          <button 
            onClick={onClose} 
            className="w-full border border-outline-variant hover:bg-white/5 text-white font-bold py-3 px-4 transition-all"
          >
            关闭窗口
          </button>
        </div>
      </div>
    </div>
  );
}
