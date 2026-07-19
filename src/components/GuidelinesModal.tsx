import { X, ShieldCheck, Leaf, Activity, ClipboardList, RefreshCw, Landmark } from 'lucide-react';

interface GuidelinesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function GuidelinesModal({ isOpen, onClose }: GuidelinesModalProps) {
  if (!isOpen) return null;

  const services = [
    {
      title: '机动车安全检测',
      icon: ShieldCheck,
      desc: '对车辆安全技术性能进行上线检验，确保行车安全。',
      items: ['需携带：车辆行驶证、有效期内的机动车交通事故责任强制保险单。', '检查项目：制动性能、前照灯、底盘各部件、转向系统、侧滑量等。']
    },
    {
      title: '机动车尾气排放检测',
      icon: Leaf,
      desc: '测量和评定机动车排气污染物的排放状态，助力环保。',
      items: ['需携带：车辆行驶证原件。', '检查项目：汽油车双怠速法/工况法、柴油车加载减速烟度法等。']
    },
    {
      title: '车辆综合性能检测',
      icon: Activity,
      desc: '针对营运客货车、特种工程车等进行的综合技术检验。',
      items: ['需携带：行驶证、营运证/道路运输证（如适用）。', '检查项目：动力性、燃料经济性、制动安全性以及车辆尾气等综合工况。']
    },
    {
      title: '新车挂牌',
      icon: ClipboardList,
      desc: '车管所授权一站式办理新车注册登记和号牌发放。',
      items: ['需携带：购车发票、合格证、身份证、交强险、购置税凭证。', '流程：资料审核、车辆拍照、安全检测、选号安装。']
    },
    {
      title: '二手车过户',
      icon: RefreshCw,
      desc: '提供车辆所有权转移登记，协助快捷更名交易。',
      items: ['需携带：买卖双方身份证、机动车登记证书、行驶证、二手车交易发票。', '流程：核验车辆、开具交易发票、变牌照更换行驶证。']
    },
    {
      title: '车辆落户',
      icon: Landmark,
      desc: '异地车辆转入东平本地，快捷落户挂牌手续。',
      items: ['需携带：原籍提档档案、机动车登记证书、身份证、居住证（非本地户籍）。', '流程：车辆一致性核验、尾气检测、注册落户、重新选号。']
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-[#131317] border border-primary/20 max-w-4xl w-full max-h-[85vh] overflow-y-auto rounded-none p-6 md:p-8 relative shadow-2xl">
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-outline hover:text-white transition-colors p-2"
          aria-label="关闭"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="mb-6 border-b border-outline-variant/20 pb-4">
          <h3 className="text-2xl font-bold text-[#b3c5ff]">办事指南与业务指引</h3>
          <p className="text-sm text-outline mt-1">
            东平金利源机动车检测中心一站式智慧业务流程指引说明。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((srv, index) => {
            const IconComponent = srv.icon;
            return (
              <div 
                key={index} 
                className="p-5 bg-[#1b1b1f] border border-outline-variant/15 hover:border-primary/40 transition-colors duration-300"
              >
                <div className="flex items-center gap-3 mb-3 text-primary">
                  <IconComponent className="w-6 h-6" />
                  <h4 className="font-bold text-white text-lg">{srv.title}</h4>
                </div>
                <p className="text-sm text-[#c2c6d8] mb-3 leading-relaxed">
                  {srv.desc}
                </p>
                <div className="space-y-1.5 pt-2 border-t border-outline-variant/10">
                  {srv.items.map((item, i) => (
                    <div key={i} className="flex gap-2 text-xs text-outline leading-relaxed">
                      <span className="text-primary">•</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 pt-4 border-t border-outline-variant/20 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-outline">
          <p>
            注：实际业务办理时所需携带证件材料请以业务受理大厅窗口最新要求为准。
          </p>
          <button 
            onClick={onClose} 
            className="w-full sm:w-auto bg-primary-container hover:bg-primary-dark text-white font-bold py-2.5 px-6 transition-all"
          >
            我已了解
          </button>
        </div>
      </div>
    </div>
  );
}
