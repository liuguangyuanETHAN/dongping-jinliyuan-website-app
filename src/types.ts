export interface Appointment {
  id: string;
  plateNumber: string;
  vehicleType: string;
  serviceType: string;
  date: string;
  timeSlot: string;
  phone: string;
  createdAt: string;
}

export interface ProgressStep {
  name: string;
  status: 'completed' | 'ongoing' | 'waiting' | 'not-started';
  time?: string;
  note?: string;
}

export interface InspectionReport {
  plateNumber: string;
  vehicleModel: string;
  registrationDate: string;
  reportNumber: string;
  inspectionDate: string;
  results: {
    braking: string;      // 制动性能
    lighting: string;     // 灯光系统
    emission: string;     // 尾气排放
    chassis: string;      // 底盘结构
    appearance: string;   // 轮胎及外观
    suspension: string;   // 悬架状态
    roadTest: string;     // 道路试验
  };
  conclusion: string;
}
