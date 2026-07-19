import React, { useState, useEffect } from 'react';
import { CalendarCheck, Search, ShieldAlert, CheckCircle2, AlertCircle, Trash2, Clock } from 'lucide-react';
import { Appointment, ProgressStep } from '../types';
import { DEFAULT_BOOKING_RECORDS, DEMO_PLATE, SAMPLE_PROGRESS_DATA } from '../data';

interface AppointmentSectionProps {
  onSubmitSuccess: (appointment: Appointment) => void;
}

export default function AppointmentSection({ onSubmitSuccess }: AppointmentSectionProps) {
  // Booking Form State
  const [plateNumber, setPlateNumber] = useState('');
  const [vehicleType, setVehicleType] = useState('小型客车 (蓝牌/绿牌)');
  const [serviceType, setServiceType] = useState('年检 (安全+尾气)');
  const [bookingDate, setBookingDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('上午 09:00 - 10:00');
  const [phone, setPhone] = useState('');

  // Form Field Validation Error Message States
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // Query State
  const [queryPlate, setQueryPlate] = useState('');
  const [searchTriggered, setSearchTriggered] = useState(false);
  const [searchResult, setSearchResult] = useState<{
    found: boolean;
    plate: string;
    steps?: ProgressStep[];
    isCustomBooking?: boolean;
    bookingDetails?: Appointment;
  } | null>(null);

  // Local storage cache of appointments
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  // Load appointments from localStorage or use fallback demo list
  useEffect(() => {
    const stored = localStorage.getItem('jly_appointments');
    if (stored) {
      try {
        setAppointments(JSON.parse(stored));
      } catch (e) {
        setAppointments(DEFAULT_BOOKING_RECORDS);
      }
    } else {
      setAppointments(DEFAULT_BOOKING_RECORDS);
      localStorage.setItem('jly_appointments', JSON.stringify(DEFAULT_BOOKING_RECORDS));
    }
  }, []);

  // Form Submission Handler
  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { [key: string]: string } = {};

    // 1. Validation for plate number
    const trimmedPlate = plateNumber.trim().toUpperCase();
    if (!trimmedPlate) {
      newErrors.plateNumber = '车牌号码不能为空';
    } else {
      // Basic Chinese plate pattern validation (e.g. 鲁J12345, 鲁J·12345, 京A88888, etc)
      const plateRegex = /^[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼使领]{1}[A-Z]{1}[·]?[A-Z0-9]{5,6}$/;
      const cleanPlate = trimmedPlate.replace(/\s+/g, '');
      if (!plateRegex.test(cleanPlate)) {
        newErrors.plateNumber = '请输入正确的车牌号格式，例如: 鲁J·12345 或 京A88888';
      }
    }

    // 2. Validation for date
    if (!bookingDate) {
      newErrors.bookingDate = '请选择预约日期';
    } else {
      const selected = new Date(bookingDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selected < today) {
        newErrors.bookingDate = '预约日期不能早于今天';
      }
    }

    // 3. Validation for phone number
    const cleanPhone = phone.replace(/\s+/g, '');
    if (!cleanPhone) {
      newErrors.phone = '联系电话不能为空';
    } else {
      const phoneRegex = /^1[3-9]\d{9}$/;
      if (!phoneRegex.test(cleanPhone)) {
        newErrors.phone = '请输入正确的11位手机号码，例如: 13812345678';
      }
    }

    // Check if there are errors
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      // scroll briefly to the first error
      return;
    }

    // Clear errors if all pass
    setErrors({});

    // Save Booking Record
    const newBooking: Appointment = {
      id: 'jly_' + Date.now(),
      plateNumber: trimmedPlate,
      vehicleType,
      serviceType,
      date: bookingDate,
      timeSlot,
      phone: cleanPhone,
      createdAt: new Date().toISOString()
    };

    const updated = [newBooking, ...appointments];
    setAppointments(updated);
    localStorage.setItem('jly_appointments', JSON.stringify(updated));

    // Clear inputs
    setPlateNumber('');
    setPhone('');
    
    // Callback to open success modal
    onSubmitSuccess(newBooking);
  };

  // Live Query Handler
  const handleQuerySearch = () => {
    const searchPlate = queryPlate.trim().toUpperCase().replace(/\s+/g, '');
    if (!searchPlate) return;

    setSearchTriggered(true);

    // 1. If it's the requested default mock plate
    if (searchPlate === DEMO_PLATE.replace(/[·]/g, '') || searchPlate === DEMO_PLATE) {
      setSearchResult({
        found: true,
        plate: DEMO_PLATE,
        steps: SAMPLE_PROGRESS_DATA,
        isCustomBooking: false
      });
      return;
    }

    // 2. Check if it matches any of our localStorage bookings
    const matched = appointments.find(app => 
      app.plateNumber.replace(/[·]/g, '') === searchPlate || 
      app.plateNumber === searchPlate
    );

    if (matched) {
      // Generate a dynamic progression for their custom reservation
      const customSteps: ProgressStep[] = [
        { name: '预约登记', status: 'completed', time: matched.date + ' ' + matched.timeSlot.split(' ')[1]?.split('-')[0] || '10:00', note: '预约登记已成功接收，已预留检测通道。' },
        { name: '车辆到站', status: 'ongoing', note: '等待您的车辆开至检测站，请出示行驶证与交强险单办理入站手续。' },
        { name: '外观检查', status: 'waiting', note: '待入站完成后由检测员对车身外观及灯光指标进行初验。' },
        { name: '安全检测', status: 'not-started', note: '待排队进入制动与底盘安全技术检验线。' },
        { name: '尾气检测', status: 'not-started', note: '待排放技术检测。' },
        { name: '数据审核', status: 'not-started', note: '待检测总评人工及车管系统远程审核。' },
        { name: '业务办结', status: 'not-started', note: '待审核通过打印合格证标。' }
      ];

      setSearchResult({
        found: true,
        plate: matched.plateNumber,
        steps: customSteps,
        isCustomBooking: true,
        bookingDetails: matched
      });
    } else {
      // No records found
      setSearchResult({
        found: false,
        plate: queryPlate
      });
    }
  };

  // Helper to remove an appointment for test flexibility
  const handleDeleteAppointment = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = appointments.filter(app => app.id !== id);
    setAppointments(updated);
    localStorage.setItem('jly_appointments', JSON.stringify(updated));
    // Reset search result if deleted
    setSearchResult(null);
    setSearchTriggered(false);
  };

  return (
    <section id="appointment" className="py-16 md:py-28 px-4 md:px-10 bg-background-dark max-w-[1440px] mx-auto grid grid-cols-12 gap-8">
      
      {/* Left side: Booking Form (8 cols on desktop, 12 on mobile) */}
      <div className="col-span-12 lg:col-span-8 bg-[#131317] border border-primary/20 p-6 md:p-10 relative">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 border-b border-outline-variant/15 pb-6 gap-3">
          <div className="flex items-center gap-3">
            <CalendarCheck className="w-8 h-8 text-primary shrink-0" />
            <div>
              <h2 className="text-2xl font-bold text-white">智慧预约中心</h2>
              <p className="text-xs text-outline mt-1">智慧排班算法，一键预留绿色检测车道</p>
            </div>
          </div>
          <span className="text-[10px] text-outline italic bg-primary/5 px-2 py-1 border border-primary/10">
            页面数据仅用于界面展示
          </span>
        </div>

        {/* Real Booking Form */}
        <form onSubmit={handleBookingSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Plate Number */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#c2c6d8] flex justify-between">
                <span>车牌号码 <span className="text-rose-500">*</span></span>
                <span className="text-[10px] font-normal text-outline">省份+字母+数字</span>
              </label>
              <input 
                type="text" 
                value={plateNumber}
                onChange={(e) => setPlateNumber(e.target.value)}
                placeholder="例如: 鲁J·12345"
                className={`w-full bg-background-dark border ${errors.plateNumber ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/10' : 'border-outline-variant/20 focus:border-primary'} p-3.5 text-white text-sm outline-none transition-all`}
              />
              {errors.plateNumber && (
                <p className="text-rose-500 text-xs flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.plateNumber}
                </p>
              )}
            </div>

            {/* Vehicle Type */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#c2c6d8]">
                车辆类型 <span className="text-rose-500">*</span>
              </label>
              <select 
                value={vehicleType}
                onChange={(e) => setVehicleType(e.target.value)}
                className="w-full bg-background-dark border border-outline-variant/20 focus:border-primary p-3.5 text-white text-sm outline-none"
              >
                <option>小型客车 (蓝牌/绿牌)</option>
                <option>中型/大型客车</option>
                <option>轻型/微型货车</option>
                <option>中型/重型货车 (黄牌)</option>
                <option>新能源纯电动车</option>
                <option>其他特定类型客货车</option>
              </select>
            </div>

            {/* Inspection Service Type */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#c2c6d8]">
                检测业务 <span className="text-rose-500">*</span>
              </label>
              <select 
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
                className="w-full bg-background-dark border border-outline-variant/20 focus:border-primary p-3.5 text-white text-sm outline-none"
              >
                <option>年检 (安全+尾气)</option>
                <option>机动车安全检测</option>
                <option>机动车尾气排放检测</option>
                <option>营运车辆综合性能检测</option>
                <option>新车上牌/落户前置检验</option>
              </select>
            </div>

            {/* Date Picker */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#c2c6d8]">
                预约日期 <span className="text-rose-500">*</span>
              </label>
              <input 
                type="date" 
                value={bookingDate}
                onChange={(e) => setBookingDate(e.target.value)}
                className={`w-full bg-background-dark border ${errors.bookingDate ? 'border-rose-500 focus:border-rose-500' : 'border-outline-variant/20 focus:border-primary'} p-3.5 text-white text-sm outline-none`}
              />
              {errors.bookingDate && (
                <p className="text-rose-500 text-xs flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.bookingDate}
                </p>
              )}
            </div>

            {/* Appointment Time Slot */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#c2c6d8]">
                预约时间段 <span className="text-rose-500">*</span>
              </label>
              <select 
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="w-full bg-background-dark border border-outline-variant/20 focus:border-primary p-3.5 text-white text-sm outline-none"
              >
                <option>上午 08:00 - 09:00</option>
                <option>上午 09:00 - 10:00</option>
                <option>上午 10:00 - 11:00</option>
                <option>上午 11:00 - 12:00</option>
                <option>下午 13:00 - 14:00</option>
                <option>下午 14:00 - 15:00</option>
                <option>下午 15:00 - 16:00</option>
                <option>下午 16:00 - 17:00</option>
              </select>
            </div>

            {/* Phone Number */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#c2c6d8]">
                联系电话 <span className="text-rose-500">*</span>
              </label>
              <input 
                type="tel" 
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="11位手机号码"
                maxLength={11}
                className={`w-full bg-background-dark border ${errors.phone ? 'border-rose-500 focus:border-rose-500' : 'border-outline-variant/20 focus:border-primary'} p-3.5 text-white text-sm outline-none transition-all`}
              />
              {errors.phone && (
                <p className="text-rose-500 text-xs flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.phone}
                </p>
              )}
            </div>

          </div>

          <div className="pt-4">
            <button 
              type="submit"
              className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 text-base transition-all active:scale-98"
            >
              确认提交预约
            </button>
          </div>
        </form>

        {/* Saved demonstration list for user convenience */}
        {appointments.length > 0 && (
          <div className="mt-10 pt-6 border-t border-outline-variant/15">
            <h3 className="text-xs font-bold text-primary uppercase tracking-wider mb-3">
              当前浏览器已存预约记录 (共 {appointments.length} 条)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[180px] overflow-y-auto pr-1">
              {appointments.map((app) => (
                <div 
                  key={app.id}
                  onClick={() => {
                    setQueryPlate(app.plateNumber);
                    // trigger search automatically
                    setQueryPlate(app.plateNumber);
                  }}
                  className="p-3 bg-background-dark border border-outline-variant/10 hover:border-primary/30 flex justify-between items-center cursor-pointer transition-colors"
                  title="点击自动填充车牌号到查询框"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-white bg-primary/10 px-1.5 py-0.5 border border-primary/20">
                        {app.plateNumber}
                      </span>
                      <span className="text-[10px] text-outline">{app.date}</span>
                    </div>
                    <p className="text-[11px] text-outline truncate max-w-[200px]">
                      {app.serviceType}
                    </p>
                  </div>
                  <button 
                    onClick={(e) => handleDeleteAppointment(app.id, e)}
                    className="text-outline hover:text-rose-500 p-1.5 transition-colors"
                    title="删除记录"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right side: Progress Query & Notes (4 cols on desktop, 12 on mobile) */}
      <div className="col-span-12 lg:col-span-4 space-y-6">
        
        {/* Progress Query Block */}
        <div id="query" className="bg-[#131317] border border-primary/20 p-6 md:p-8 border-l-4 border-l-primary relative">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="text-lg font-bold text-white">检测进度查询</h3>
              <p className="text-[10px] text-outline mt-0.5">支持输入自定义预约车牌实时跟踪</p>
            </div>
            <span className="text-[9px] bg-primary/10 text-primary px-1.5 py-0.5 border border-primary/20">
              演示版
            </span>
          </div>

          {/* Plate Search input */}
          <div className="relative mb-6">
            <input 
              type="text" 
              value={queryPlate}
              onChange={(e) => setQueryPlate(e.target.value)}
              placeholder="输入车牌号查询... (例: 鲁J·12345)"
              className="w-full bg-background-dark border border-outline-variant/20 focus:border-primary p-3 text-sm text-white pr-10 outline-none"
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleQuerySearch();
              }}
            />
            <button 
              onClick={handleQuerySearch}
              className="absolute right-2 top-2 bg-primary/20 text-primary p-1.5 hover:bg-primary hover:text-white transition-all"
              title="立即查询"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>

          {/* Live Progress Results display */}
          {searchTriggered && searchResult ? (
            searchResult.found ? (
              <div className="space-y-4 pt-2">
                <div className="flex items-center gap-2 border-b border-outline-variant/10 pb-3 mb-2">
                  <CheckCircle2 className="w-5 h-5 text-[#00e0b3]" />
                  <div>
                    <p className="text-xs font-bold text-white">查询到演示记录</p>
                    <p className="text-[10px] font-mono text-primary font-semibold">车牌: {searchResult.plate}</p>
                  </div>
                </div>

                <div className="space-y-4 pl-3 border-l border-outline-variant/20 max-h-[260px] overflow-y-auto pr-1">
                  {searchResult.steps?.map((step, idx) => {
                    const isComp = step.status === 'completed';
                    const isOng = step.status === 'ongoing';
                    const isWait = step.status === 'waiting';

                    return (
                      <div key={idx} className="relative">
                        {/* Dot indicator */}
                        <span className={`absolute -left-[17px] top-1 w-2.5 h-2.5 rounded-full ${
                          isComp ? 'bg-[#00e0b3]' : isOng ? 'bg-primary animate-ping' : 'bg-outline-variant/60'
                        }`} />
                        
                        <div className={`${isComp ? 'opacity-80' : isOng ? 'opacity-100' : 'opacity-40'}`}>
                          <div className="flex justify-between items-center">
                            <h4 className={`text-xs font-bold ${isOng ? 'text-primary' : 'text-white'}`}>
                              {step.name} {isComp ? ' (已完成)' : isOng ? ' (进行中)' : isWait ? ' (等待中)' : ' (未开始)'}
                            </h4>
                            {step.time && (
                              <span className="text-[9px] text-outline font-mono">{step.time}</span>
                            )}
                          </div>
                          <p className="text-[10px] text-outline mt-0.5 leading-relaxed">
                            {step.note}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="p-4 bg-rose-500/5 border border-rose-500/20 text-center space-y-2">
                <ShieldAlert className="w-8 h-8 text-rose-500 mx-auto" />
                <p className="text-xs text-white font-bold">无演示记录</p>
                <p className="text-[11px] text-outline leading-relaxed">
                  未查询到相关演示记录，请核对车牌号码（如输入鲁J·12345），或电话联系检测中心。
                </p>
              </div>
            )
          ) : (
            /* Default static dashboard preview */
            <div className="space-y-4 pt-2">
              <div className="p-3 bg-primary/5 border border-primary/10 rounded-none flex gap-3">
                <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <p className="text-[11px] text-outline leading-relaxed">
                  输入演示车牌 <span className="text-white font-bold">{DEMO_PLATE}</span> 或在左侧提交新预约的车牌，可立即模拟实时车检进度数据面板。
                </p>
              </div>

              <div className="space-y-4 pl-3 border-l border-outline-variant/15 opacity-50">
                <div className="relative">
                  <span className="absolute -left-[17px] top-1 w-2.5 h-2.5 rounded-full bg-[#00e0b3]" />
                  <p className="text-xs font-bold text-white">外观检查已完成</p>
                  <p className="text-[10px] text-outline">09:35</p>
                </div>
                <div className="relative">
                  <span className="absolute -left-[17px] top-1 w-2.5 h-2.5 rounded-full bg-primary" />
                  <p className="text-xs font-bold text-primary">安全检测进行中</p>
                  <p className="text-[10px] text-outline">预计耗时 12 分钟</p>
                </div>
                <div className="relative">
                  <span className="absolute -left-[17px] top-1 w-2.5 h-2.5 rounded-full bg-outline-variant/50" />
                  <p className="text-xs font-bold text-outline">尾气检测 (等待中)</p>
                </div>
              </div>
            </div>
          )}

          <p className="text-[10px] text-outline/50 mt-6 italic text-center border-t border-outline-variant/10 pt-4">
            页面数据仅用于界面展示。
          </p>
        </div>

        {/* Booking Rules Card */}
        <div className="bg-[#131317] border border-primary/20 p-6 md:p-8">
          <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-primary" />
            预约须知
          </h3>
          <ul className="space-y-3.5 text-xs text-outline leading-relaxed">
            <li className="flex gap-2">
              <span className="text-primary font-bold shrink-0">•</span>
              <span>请携带行驶证原件及有效期内强险单</span>
            </li>
            <li className="flex gap-2">
              <span className="text-primary font-bold shrink-0">•</span>
              <span>请确保车辆无未处理交通违章</span>
            </li>
            <li className="flex gap-2">
              <span className="text-primary font-bold shrink-0">•</span>
              <span>建议提前 2-3 个工作日预约</span>
            </li>
            <li className="flex gap-2">
              <span className="text-primary font-bold shrink-0">•</span>
              <span>如遇雨雪天气，路试环节可能顺延</span>
            </li>
          </ul>
        </div>

      </div>

    </section>
  );
}
