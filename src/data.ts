import { ProgressStep, InspectionReport } from './types';

export const CORE_SERVICES = [
  {
    id: 'safety',
    title: '机动车安全检测',
    description: '依据国家标准，对车辆安全技术性能进行全面检测，确保车辆符合道路运行安全要求。',
    items: ['制动性能检测', '灯光系统调校', '底盘结构检查', '轮胎及外观检验'],
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDtQofMbsJBDTmvKLYsfLgWakSLZNyHMBpngjB1fGfKn96TPggGl0PRxu23P1sDq5sSXkiWiUSgMH3l-wy2WwSnQmJhZrtLM-wQ-xzo6EVhoqK4qHloELjVJ4WM09uWqo4bKxSaaM2bVGuJg179jJfWL5vIgRj3aYNR7Q5E_M1Ov3U_ahJ41c6n0nK_4otxEsG7xiyBE78U06sMaxXF3ZZymPza4CnIbURifEoxOW0ZiCfERJCY63CW5Kieyb8KxKqFdFT452qiuEcf'
  },
  {
    id: 'emission',
    title: '机动车尾气检测',
    description: '专业环保检测设备，精准分析车辆废气排放，助力绿色出行。',
    items: ['汽油车排放分析', '柴油车加载减速', '混合动力检测', '双怠速检测流程'],
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4T4XaaEkClpMiuRyyckkzrigyAD0w_r0PFmxy-uFJnEfV-1SMxEKgc-p-eoTb891GbS56zOYC2jw9440E_qBZZWBiL24WCN_hZyi-7hlr95O6j1CuXs3_AyXzA78qoZEnvCgeg5H4KdyMf2lqdvlON4T-bw2JdJ8RzdggKgFPJyEHq8vEvbKv4h2CyPn2cB02shNsVpVzHGVkl2YZM2Brk7bbg8l4JeHbdd1rI0x8duvavwoTB344yH0F6W0YOlj8-ad0gYCU1CLS'
  },
  {
    id: 'registration',
    title: '车辆登记相关服务',
    description: '车管所授权业务点，提供新车、二手车的一站式办证服务。',
    items: ['新车挂牌', '二手车过户', '车辆落户', '业务咨询'],
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDb9nNJxR-yhXVmK3wZG1ViowM0YVuGEIQoE14qffYCL1nwM9p-PASg2GXsf8EIY_FeJgnRUk5r9rswEWKydR0i704MkFfJe3q0oPmlNLyX3EHYUM3qrLUNsTZ-0uyj0vuPisVFktYYWkRVR63xBCM8YM0W22CTOjCwwbqiQ_pMHpxdGN-HWFjivMIvkU-gwH4NtyuBWjuE01MK3oO1k6ZvMnwMW1nTIPVNNDGrdqLByiFGhSYT7pe4EwymekVWpIIN6oH4NH9V64m7'
  }
];

export const PROCESS_FLOW_STEPS = [
  { step: 1, name: '预约登记', status: 'completed' },
  { step: 2, name: '车辆到站', status: 'completed' },
  { step: 3, name: '外观检查', status: 'completed' },
  { step: 4, name: '安全检测', status: 'ongoing', badge: '进行中' },
  { step: 5, name: '尾气检测', status: 'waiting' },
  { step: 6, name: '业务办结', status: 'not-started' }
];

export const DEMO_PLATE = '鲁J·12345';

export const SAMPLE_PROGRESS_DATA: ProgressStep[] = [
  { name: '车辆到站', status: 'completed', time: '08:30', note: '车辆入站核验已完成' },
  { name: '信息核验', status: 'completed', time: '08:45', note: '证件与车架号核对一致' },
  { name: '外观检查', status: 'completed', time: '09:05', note: '车身外观及灯光初检合格' },
  { name: '安全检测', status: 'ongoing', note: '正在进行上线制动与底盘安全技术检验' },
  { name: '尾气检测', status: 'waiting', note: '等待安全检测合格后进行尾气排放检测' },
  { name: '数据审核', status: 'not-started', note: '检测数据生成中，等待人工及系统审核' },
  { name: '业务办结', status: 'not-started', note: '审核通过后打印检测合格标识' }
];

export const SAMPLE_REPORT: InspectionReport = {
  plateNumber: '鲁J·12345',
  vehicleModel: '大众 途观L | 注册日期: 2021-05',
  registrationDate: '2021-05',
  reportNumber: '鲁金检测字第 JLY-20231027-0042 号',
  inspectionDate: '2023-10-27',
  results: {
    braking: '合格',      // 制动性能
    lighting: '合格',     // 灯光系统
    emission: '合格',     // 尾气排放
    chassis: '合格',      // 底盘结构
    appearance: '合格',   // 轮胎及外观
    suspension: '合格',   // 悬架状态
    roadTest: '优秀'      // 道路试验
  },
  conclusion: '经系统综合评定，该车辆符合国家机动车安全运行标准。'
};

export const DEFAULT_BOOKING_RECORDS = [
  {
    id: 'demo-1',
    plateNumber: '鲁J·12345',
    vehicleType: '小型客车 (蓝牌/绿牌)',
    serviceType: '年检 (安全+尾气)',
    date: '2026-07-20',
    timeSlot: '上午 09:00 - 10:00',
    phone: '13888888888',
    createdAt: '2026-07-19T08:00:00'
  }
];
