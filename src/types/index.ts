export type ProcessModule =
  | 'core-stacking'
  | 'coil-winding'
  | 'body-assembly'
  | 'vacuum-drying'
  | 'final-assembly'
  | 'factory-test'
  | 'packaging-shipping';

export type SubProcess =
  | 'shearing'
  | 'core-assembly'
  | 'low-voltage-winding'
  | 'high-voltage-winding'
  | 'insulation-fitting'
  | 'drying-treatment'
  | 'oil-filling'
  | 'degasification'
  | 'ratio-polarity'
  | 'no-load-test'
  | 'partial-discharge'
  | 'withstand-voltage'
  | 'packaging'
  | 'shipping';

export type OrderStatus = 'pending' | 'in_progress' | 'completed';
export type InspectionResult = 'qualified' | 'unqualified' | 'pending';

export interface ProductionOrder {
  orderId: string;
  transformerModel: string;
  capacity: number;
  voltage: string;
  customer: string;
  currentStage: ProcessModule;
  status: OrderStatus;
  createdAt: string;
  completedStages: ProcessModule[];
}

export interface ProcessRecord {
  recordId: string;
  orderId: string;
  processType: ProcessModule;
  subProcess: SubProcess;
  operator: string;
  inspector: string;
  params: Record<string, string | number | boolean>;
  result: InspectionResult;
  timestamp: string;
}

export interface ModuleInfo {
  key: ProcessModule;
  label: string;
  icon: string;
  subProcesses: { key: SubProcess; label: string; path: string }[];
}

export const PROCESS_MODULES: ModuleInfo[] = [
  {
    key: 'core-stacking',
    label: '铁芯叠片',
    icon: 'Layers',
    subProcesses: [
      { key: 'shearing', label: '硅钢片剪切', path: '/core-stacking/shearing' },
      { key: 'core-assembly', label: '铁芯叠装记录', path: '/core-stacking/assembly' },
    ],
  },
  {
    key: 'coil-winding',
    label: '线圈绕制',
    icon: 'CircleDot',
    subProcesses: [
      { key: 'low-voltage-winding', label: '低压线圈绕制', path: '/coil-winding/low-voltage' },
      { key: 'high-voltage-winding', label: '高压线圈绕制', path: '/coil-winding/high-voltage' },
    ],
  },
  {
    key: 'body-assembly',
    label: '器身装配',
    icon: 'Wrench',
    subProcesses: [
      { key: 'insulation-fitting', label: '绝缘件套装', path: '/body-assembly/insulation' },
    ],
  },
  {
    key: 'vacuum-drying',
    label: '真空干燥',
    icon: 'Thermometer',
    subProcesses: [
      { key: 'drying-treatment', label: '器身干燥处理', path: '/vacuum-drying/treatment' },
    ],
  },
  {
    key: 'final-assembly',
    label: '总装注油',
    icon: 'Droplets',
    subProcesses: [
      { key: 'oil-filling', label: '油箱密封注油', path: '/final-assembly/oil-filling' },
      { key: 'degasification', label: '真空脱气', path: '/final-assembly/degasification' },
    ],
  },
  {
    key: 'factory-test',
    label: '出厂试验',
    icon: 'FlaskConical',
    subProcesses: [
      { key: 'ratio-polarity', label: '变比极性测试', path: '/factory-test/ratio-polarity' },
      { key: 'no-load-test', label: '空载损耗试验', path: '/factory-test/no-load' },
      { key: 'partial-discharge', label: '局部放电检测', path: '/factory-test/partial-discharge' },
      { key: 'withstand-voltage', label: '耐压试验', path: '/factory-test/withstand-voltage' },
    ],
  },
  {
    key: 'packaging-shipping',
    label: '包装发运',
    icon: 'Truck',
    subProcesses: [
      { key: 'packaging', label: '包装记录', path: '/packaging-shipping/packaging' },
      { key: 'shipping', label: '发运管理', path: '/packaging-shipping/shipping' },
    ],
  },
];

export const MODULE_LABELS: Record<ProcessModule, string> = {
  'core-stacking': '铁芯叠片',
  'coil-winding': '线圈绕制',
  'body-assembly': '器身装配',
  'vacuum-drying': '真空干燥',
  'final-assembly': '总装注油',
  'factory-test': '出厂试验',
  'packaging-shipping': '包装发运',
};

export const STAGE_ORDER: ProcessModule[] = [
  'core-stacking',
  'coil-winding',
  'body-assembly',
  'vacuum-drying',
  'final-assembly',
  'factory-test',
  'packaging-shipping',
];
