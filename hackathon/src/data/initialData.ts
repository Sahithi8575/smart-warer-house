import { 
  Product, 
  Order, 
  Employee, 
  WarehouseZone, 
  PackingStation, 
  ExceptionItem, 
  DecisionItem,
  AuditEvent,
  NotificationItem
} from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    sku: 'SKU-1048-PRO',
    name: 'OmniScan Industrial Barcode Terminal X2',
    category: 'Electronics & Scanners',
    zone: 'Zone A',
    bin: 'A-12-04',
    available: 7,
    reserved: 10,
    damaged: 1,
    incoming: 25,
    reorderPoint: 15,
    safetyStock: 8,
    dailyDemand: 6.5,
    unitCost: 320,
    status: 'LOW_STOCK',
    leadTimeDays: 3,
    physicalCount: 7,
    lastCountDate: '2026-08-16'
  },
  {
    sku: 'SKU-2048-RF',
    name: 'High-Gain RFID Mobile Scanner Gun 900MHz',
    category: 'Electronics & Scanners',
    zone: 'Zone A',
    bin: 'A-08-02',
    available: 12,
    reserved: 8,
    damaged: 0,
    incoming: 0,
    reorderPoint: 20,
    safetyStock: 10,
    dailyDemand: 8.0,
    unitCost: 195,
    status: 'LOW_STOCK',
    leadTimeDays: 4,
    physicalCount: 12,
    lastCountDate: '2026-08-17'
  },
  {
    sku: 'SKU-402-MED',
    name: 'Precision Cryo-Vaccine Sensor Pack V4',
    category: 'Medical Supplies',
    zone: 'Zone D',
    bin: 'D-04-11',
    available: 14,
    reserved: 12,
    damaged: 2,
    incoming: 50,
    reorderPoint: 25,
    safetyStock: 12,
    dailyDemand: 9.0,
    unitCost: 450,
    status: 'DAMAGED',
    leadTimeDays: 2,
    physicalCount: 14,
    lastCountDate: '2026-08-17'
  },
  {
    sku: 'SKU-3101-WIR',
    name: 'Ultra-Compact Wireless Mechanical Keyboard',
    category: 'Computer Peripherals',
    zone: 'Zone A',
    bin: 'A-03-09',
    available: 18,
    reserved: 14,
    damaged: 0,
    incoming: 40,
    reorderPoint: 30,
    safetyStock: 15,
    dailyDemand: 12.0,
    unitCost: 75,
    status: 'LOW_STOCK',
    leadTimeDays: 5,
    physicalCount: 18,
    lastCountDate: '2026-08-15'
  },
  {
    sku: 'SKU-5012-BAT',
    name: 'LiFePO4 High-Capacity Forklift Battery 48V',
    category: 'Industrial Hardware',
    zone: 'Zone B',
    bin: 'B-01-01',
    available: 4,
    reserved: 2,
    damaged: 0,
    incoming: 10,
    reorderPoint: 6,
    safetyStock: 3,
    dailyDemand: 1.2,
    unitCost: 1450,
    status: 'LOW_STOCK',
    leadTimeDays: 8,
    physicalCount: 4,
    lastCountDate: '2026-08-14'
  },
  {
    sku: 'SKU-6022-PNE',
    name: 'Pneumatic Heavy Duty Air Riveter Kit',
    category: 'Industrial Hardware',
    zone: 'Zone B',
    bin: 'B-07-03',
    available: 22,
    reserved: 6,
    damaged: 0,
    incoming: 0,
    reorderPoint: 15,
    safetyStock: 8,
    dailyDemand: 3.5,
    unitCost: 280,
    status: 'HEALTHY',
    leadTimeDays: 4,
    physicalCount: 22,
    lastCountDate: '2026-08-16'
  },
  {
    sku: 'SKU-7104-APP',
    name: 'Thermal Reflective Freezer Work Jacket XL',
    category: 'Apparel & Safety',
    zone: 'Zone C',
    bin: 'C-02-14',
    available: 48,
    reserved: 12,
    damaged: 1,
    incoming: 60,
    reorderPoint: 25,
    safetyStock: 12,
    dailyDemand: 8.5,
    unitCost: 110,
    status: 'HEALTHY',
    leadTimeDays: 3,
    physicalCount: 48,
    lastCountDate: '2026-08-17'
  },
  {
    sku: 'SKU-7105-GLV',
    name: 'Cut-Resistant Nitrile Grip Gloves (Pack of 12)',
    category: 'Apparel & Safety',
    zone: 'Zone C',
    bin: 'C-05-02',
    available: 110,
    reserved: 45,
    damaged: 0,
    incoming: 200,
    reorderPoint: 80,
    safetyStock: 40,
    dailyDemand: 28.0,
    unitCost: 35,
    status: 'HEALTHY',
    leadTimeDays: 2,
    physicalCount: 110,
    lastCountDate: '2026-08-16'
  },
  {
    sku: 'SKU-8021-BIO',
    name: 'Sterile Biopharma Pipette Controller Set',
    category: 'Medical Supplies',
    zone: 'Zone D',
    bin: 'D-02-08',
    available: 9,
    reserved: 8,
    damaged: 0,
    incoming: 30,
    reorderPoint: 18,
    safetyStock: 8,
    dailyDemand: 5.5,
    unitCost: 380,
    status: 'LOW_STOCK',
    leadTimeDays: 3,
    physicalCount: 9,
    lastCountDate: '2026-08-18'
  },
  {
    sku: 'SKU-9102-PAL',
    name: 'Reinforced Euro Wooden Pallet 1200x800mm',
    category: 'Bulk & Pallet Storage',
    zone: 'Zone E',
    bin: 'E-01-05',
    available: 340,
    reserved: 120,
    damaged: 5,
    incoming: 500,
    reorderPoint: 200,
    safetyStock: 100,
    dailyDemand: 65.0,
    unitCost: 18,
    status: 'HEALTHY',
    leadTimeDays: 2,
    physicalCount: 340,
    lastCountDate: '2026-08-15'
  },
  {
    sku: 'SKU-9103-STR',
    name: 'Industrial Stretch Film Wrap 500mm x 300m',
    category: 'Bulk & Pallet Storage',
    zone: 'Zone E',
    bin: 'E-03-12',
    available: 85,
    reserved: 30,
    damaged: 0,
    incoming: 150,
    reorderPoint: 60,
    safetyStock: 30,
    dailyDemand: 18.0,
    unitCost: 22,
    status: 'HEALTHY',
    leadTimeDays: 2,
    physicalCount: 85,
    lastCountDate: '2026-08-17'
  },
  {
    sku: 'SKU-1099-LBL',
    name: 'Direct Thermal Barcode Shipping Labels 4x6',
    category: 'Packaging Supplies',
    zone: 'Zone A',
    bin: 'A-01-01',
    available: 47,
    reserved: 35,
    damaged: 0,
    incoming: 100,
    reorderPoint: 50,
    safetyStock: 25,
    dailyDemand: 14.0,
    unitCost: 19,
    status: 'LOW_STOCK',
    leadTimeDays: 2,
    physicalCount: 50, // Discrepancy intentional: physical 50 vs system 47 or vice versa
    lastCountDate: '2026-08-17'
  },
  {
    sku: 'SKU-2055-DIS',
    name: '4K Logistics Monitor 27-inch IPS Ruggedized',
    category: 'Electronics & Scanners',
    zone: 'Zone A',
    bin: 'A-10-06',
    available: 16,
    reserved: 4,
    damaged: 0,
    incoming: 20,
    reorderPoint: 10,
    safetyStock: 5,
    dailyDemand: 2.2,
    unitCost: 380,
    status: 'HEALTHY',
    leadTimeDays: 6,
    physicalCount: 16,
    lastCountDate: '2026-08-16'
  },
  {
    sku: 'SKU-5044-HYD',
    name: 'Hydraulic Hand Pallet Jack 2500kg Capacity',
    category: 'Industrial Hardware',
    zone: 'Zone B',
    bin: 'B-09-01',
    available: 6,
    reserved: 3,
    damaged: 0,
    incoming: 8,
    reorderPoint: 5,
    safetyStock: 2,
    dailyDemand: 0.8,
    unitCost: 520,
    status: 'HEALTHY',
    leadTimeDays: 7,
    physicalCount: 6,
    lastCountDate: '2026-08-15'
  },
  {
    sku: 'SKU-8033-COL',
    name: 'Dry Ice Insulated Shipper Box (Medium 45L)',
    category: 'Medical Supplies',
    zone: 'Zone D',
    bin: 'D-08-04',
    available: 28,
    reserved: 16,
    damaged: 0,
    incoming: 40,
    reorderPoint: 20,
    safetyStock: 10,
    dailyDemand: 6.0,
    unitCost: 65,
    status: 'HEALTHY',
    leadTimeDays: 3,
    physicalCount: 28,
    lastCountDate: '2026-08-17'
  },
  {
    sku: 'SKU-7201-BST',
    name: 'Steel Toe Composite Safety Boot Size 10',
    category: 'Apparel & Safety',
    zone: 'Zone C',
    bin: 'C-09-11',
    available: 32,
    reserved: 8,
    damaged: 0,
    incoming: 50,
    reorderPoint: 20,
    safetyStock: 10,
    dailyDemand: 4.5,
    unitCost: 140,
    status: 'HEALTHY',
    leadTimeDays: 4,
    physicalCount: 32,
    lastCountDate: '2026-08-14'
  },
  {
    sku: 'SKU-3304-ROU',
    name: 'Enterprise Wi-Fi 7 Warehouse Access Point',
    category: 'Electronics & Scanners',
    zone: 'Zone A',
    bin: 'A-05-07',
    available: 11,
    reserved: 9,
    damaged: 0,
    incoming: 15,
    reorderPoint: 12,
    safetyStock: 6,
    dailyDemand: 3.0,
    unitCost: 490,
    status: 'LOW_STOCK',
    leadTimeDays: 5,
    physicalCount: 11,
    lastCountDate: '2026-08-16'
  },
  {
    sku: 'SKU-5088-TRQ',
    name: 'Digital Precision Torque Wrench 1/2-inch Drive',
    category: 'Industrial Hardware',
    zone: 'Zone B',
    bin: 'B-04-06',
    available: 19,
    reserved: 4,
    damaged: 0,
    incoming: 0,
    reorderPoint: 10,
    safetyStock: 5,
    dailyDemand: 2.0,
    unitCost: 210,
    status: 'HEALTHY',
    leadTimeDays: 4,
    physicalCount: 19,
    lastCountDate: '2026-08-15'
  },
  {
    sku: 'SKU-8055-TEMP',
    name: 'NFC Temperature Logger USB Multi-Use Sensor',
    category: 'Medical Supplies',
    zone: 'Zone D',
    bin: 'D-01-03',
    available: 75,
    reserved: 30,
    damaged: 0,
    incoming: 100,
    reorderPoint: 50,
    safetyStock: 25,
    dailyDemand: 16.0,
    unitCost: 45,
    status: 'HEALTHY',
    leadTimeDays: 3,
    physicalCount: 75,
    lastCountDate: '2026-08-17'
  },
  {
    sku: 'SKU-9188-TAPE',
    name: 'Fiberglass Reinforced Heavy Filament Tape 50mm',
    category: 'Packaging Supplies',
    zone: 'Zone E',
    bin: 'E-06-02',
    available: 140,
    reserved: 40,
    damaged: 0,
    incoming: 200,
    reorderPoint: 80,
    safetyStock: 40,
    dailyDemand: 32.0,
    unitCost: 14,
    status: 'HEALTHY',
    leadTimeDays: 2,
    physicalCount: 140,
    lastCountDate: '2026-08-16'
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-1048',
    customer: 'ACME Superstores Retail Corp',
    isVip: true,
    value: 3840,
    priority: 'CRITICAL',
    priorityScore: 96,
    stage: 'ALLOCATED',
    zone: 'Zone A',
    carrier: 'FedEx Priority Overnight',
    slaMinutesRemaining: 72,
    targetSlaMinutes: 120,
    delayRisk: 'CRITICAL',
    createdAt: '2026-08-18 07:15',
    notes: 'Shortage detected: Requested 10 units of SKU-1048-PRO, only 7 available in warehouse.',
    items: [
      {
        sku: 'SKU-1048-PRO',
        productName: 'OmniScan Industrial Barcode Terminal X2',
        quantity: 10,
        allocated: 7,
        picked: 0,
        packed: 0,
        unitPrice: 320,
        location: 'A-12-04'
      },
      {
        sku: 'SKU-1099-LBL',
        productName: 'Direct Thermal Barcode Shipping Labels 4x6',
        quantity: 10,
        allocated: 10,
        picked: 0,
        packed: 0,
        unitPrice: 19,
        location: 'A-01-01'
      }
    ],
    stageTimestamps: {
      created: '07:15',
      allocated: '07:18'
    }
  },
  {
    id: 'ORD-1042',
    customer: 'MedTech Global Hospitals Group',
    isVip: true,
    value: 6200,
    priority: 'CRITICAL',
    priorityScore: 94,
    stage: 'PICKING',
    zone: 'Zone D',
    carrier: 'DHL Medical Express Air',
    slaMinutesRemaining: 48,
    targetSlaMinutes: 90,
    delayRisk: 'HIGH',
    createdAt: '2026-08-18 07:30',
    assignedPickerId: 'EMP-P01',
    items: [
      {
        sku: 'SKU-402-MED',
        productName: 'Precision Cryo-Vaccine Sensor Pack V4',
        quantity: 6,
        allocated: 6,
        picked: 4,
        packed: 0,
        unitPrice: 450,
        location: 'D-04-11'
      },
      {
        sku: 'SKU-8055-TEMP',
        productName: 'NFC Temperature Logger USB Multi-Use Sensor',
        quantity: 12,
        allocated: 12,
        picked: 12,
        packed: 0,
        unitPrice: 45,
        location: 'D-01-03'
      }
    ],
    stageTimestamps: {
      created: '07:30',
      allocated: '07:32',
      pickingStarted: '07:40'
    }
  },
  {
    id: 'ORD-1053',
    customer: 'Apex Logistics & Freight Hub',
    isVip: false,
    value: 2980,
    priority: 'HIGH',
    priorityScore: 84,
    stage: 'PICKING',
    zone: 'Zone B',
    carrier: 'UPS 2nd Day Air',
    slaMinutesRemaining: 95,
    targetSlaMinutes: 180,
    delayRisk: 'HIGH',
    createdAt: '2026-08-18 07:45',
    assignedPickerId: 'EMP-P02',
    items: [
      {
        sku: 'SKU-6022-PNE',
        productName: 'Pneumatic Heavy Duty Air Riveter Kit',
        quantity: 4,
        allocated: 4,
        picked: 2,
        packed: 0,
        unitPrice: 280,
        location: 'B-07-03'
      },
      {
        sku: 'SKU-5088-TRQ',
        productName: 'Digital Precision Torque Wrench 1/2-inch Drive',
        quantity: 3,
        allocated: 3,
        picked: 0,
        packed: 0,
        unitPrice: 210,
        location: 'B-04-06'
      }
    ],
    stageTimestamps: {
      created: '07:45',
      allocated: '07:50',
      pickingStarted: '08:00'
    }
  },
  {
    id: 'ORD-1060',
    customer: 'HyperTrend Direct E-Commerce',
    isVip: false,
    value: 1890,
    priority: 'HIGH',
    priorityScore: 78,
    stage: 'PACKING',
    zone: 'Zone A',
    carrier: 'USPS Priority Commercial',
    slaMinutesRemaining: 65,
    targetSlaMinutes: 150,
    delayRisk: 'MEDIUM',
    createdAt: '2026-08-18 07:10',
    assignedPackingStation: 'P-03',
    items: [
      {
        sku: 'SKU-3101-WIR',
        productName: 'Ultra-Compact Wireless Mechanical Keyboard',
        quantity: 8,
        allocated: 8,
        picked: 8,
        packed: 0,
        unitPrice: 75,
        location: 'A-03-09'
      },
      {
        sku: 'SKU-2055-DIS',
        productName: '4K Logistics Monitor 27-inch IPS Ruggedized',
        quantity: 2,
        allocated: 2,
        picked: 2,
        packed: 0,
        unitPrice: 380,
        location: 'A-10-06'
      }
    ],
    stageTimestamps: {
      created: '07:10',
      allocated: '07:15',
      pickingStarted: '07:22',
      pickingFinished: '07:45',
      packingStarted: '07:55'
    }
  },
  {
    id: 'ORD-1082',
    customer: 'BioHealth Diagnostic Labs',
    isVip: true,
    value: 4950,
    priority: 'HIGH',
    priorityScore: 88,
    stage: 'DISPATCH',
    zone: 'Zone D',
    carrier: 'DHL Express Special Handling',
    slaMinutesRemaining: 34,
    targetSlaMinutes: 120,
    delayRisk: 'HIGH',
    createdAt: '2026-08-18 06:45',
    isPriorityDispatch: false,
    items: [
      {
        sku: 'SKU-8021-BIO',
        productName: 'Sterile Biopharma Pipette Controller Set',
        quantity: 5,
        allocated: 5,
        picked: 5,
        packed: 5,
        unitPrice: 380,
        location: 'D-02-08'
      },
      {
        sku: 'SKU-8033-COL',
        productName: 'Dry Ice Insulated Shipper Box (Medium 45L)',
        quantity: 8,
        allocated: 8,
        picked: 8,
        packed: 8,
        unitPrice: 65,
        location: 'D-08-04'
      }
    ],
    stageTimestamps: {
      created: '06:45',
      allocated: '06:50',
      pickingStarted: '07:00',
      pickingFinished: '07:20',
      packingStarted: '07:25',
      packingFinished: '07:40',
      qualityPassed: '07:48'
    }
  },
  {
    id: 'ORD-1092',
    customer: 'Nordic Pharma Supplies',
    isVip: true,
    value: 2700,
    priority: 'CRITICAL',
    priorityScore: 92,
    stage: 'QUALITY_CHECK',
    zone: 'Zone D',
    carrier: 'FedEx Cold Chain',
    slaMinutesRemaining: 55,
    targetSlaMinutes: 120,
    delayRisk: 'HIGH',
    createdAt: '2026-08-18 07:20',
    notes: 'Quality inspection hold: 2 units of SKU-402-MED reported damaged during transport to QC bench.',
    items: [
      {
        sku: 'SKU-402-MED',
        productName: 'Precision Cryo-Vaccine Sensor Pack V4',
        quantity: 6,
        allocated: 6,
        picked: 6,
        packed: 6,
        unitPrice: 450,
        location: 'D-04-11'
      }
    ],
    stageTimestamps: {
      created: '07:20',
      allocated: '07:25',
      pickingStarted: '07:35',
      pickingFinished: '07:55',
      packingStarted: '08:00',
      packingFinished: '08:12'
    }
  },
  {
    id: 'ORD-1077',
    customer: 'Starlight Retail Outlets',
    isVip: false,
    value: 1420,
    priority: 'MEDIUM',
    priorityScore: 62,
    stage: 'PACKING',
    zone: 'Zone C',
    carrier: 'UPS Ground',
    slaMinutesRemaining: 180,
    targetSlaMinutes: 240,
    delayRisk: 'LOW',
    createdAt: '2026-08-18 07:50',
    assignedPackingStation: 'P-03',
    items: [
      {
        sku: 'SKU-7104-APP',
        productName: 'Thermal Reflective Freezer Work Jacket XL',
        quantity: 6,
        allocated: 6,
        picked: 6,
        packed: 0,
        unitPrice: 110,
        location: 'C-02-14'
      }
    ],
    stageTimestamps: {
      created: '07:50',
      allocated: '07:55',
      pickingStarted: '08:02',
      pickingFinished: '08:16'
    }
  },
  {
    id: 'ORD-1065',
    customer: 'Pacific Industrial Plant',
    isVip: false,
    value: 3450,
    priority: 'MEDIUM',
    priorityScore: 58,
    stage: 'CREATED',
    zone: 'Zone B',
    carrier: 'Freight Direct',
    slaMinutesRemaining: 210,
    targetSlaMinutes: 300,
    delayRisk: 'NONE',
    createdAt: '2026-08-18 08:05',
    items: [
      {
        sku: 'SKU-5012-BAT',
        productName: 'LiFePO4 High-Capacity Forklift Battery 48V',
        quantity: 2,
        allocated: 0,
        picked: 0,
        packed: 0,
        unitPrice: 1450,
        location: 'B-01-01'
      }
    ],
    stageTimestamps: {
      created: '08:05'
    }
  },
  {
    id: 'ORD-1070',
    customer: 'Precision Tooling LLC',
    isVip: false,
    value: 1260,
    priority: 'LOW',
    priorityScore: 42,
    stage: 'INVENTORY_CHECKED',
    zone: 'Zone B',
    carrier: 'USPS Ground Advantage',
    slaMinutesRemaining: 340,
    targetSlaMinutes: 360,
    delayRisk: 'NONE',
    createdAt: '2026-08-18 08:10',
    items: [
      {
        sku: 'SKU-5088-TRQ',
        productName: 'Digital Precision Torque Wrench 1/2-inch Drive',
        quantity: 4,
        allocated: 0,
        picked: 0,
        packed: 0,
        unitPrice: 210,
        location: 'B-04-06'
      }
    ],
    stageTimestamps: {
      created: '08:10',
      allocated: '08:12'
    }
  },
  {
    id: 'ORD-1035',
    customer: 'Global Packaging Solutions',
    isVip: false,
    value: 2890,
    priority: 'HIGH',
    priorityScore: 74,
    stage: 'COMPLETED',
    zone: 'Zone E',
    carrier: 'FedEx Freight',
    slaMinutesRemaining: 0,
    targetSlaMinutes: 180,
    delayRisk: 'NONE',
    createdAt: '2026-08-18 05:30',
    items: [
      {
        sku: 'SKU-9102-PAL',
        productName: 'Reinforced Euro Wooden Pallet 1200x800mm',
        quantity: 40,
        allocated: 40,
        picked: 40,
        packed: 40,
        unitPrice: 18,
        location: 'E-01-05'
      }
    ],
    stageTimestamps: {
      created: '05:30',
      allocated: '05:35',
      pickingStarted: '05:45',
      pickingFinished: '06:10',
      packingStarted: '06:15',
      packingFinished: '06:40',
      qualityPassed: '06:45',
      dispatched: '07:15'
    }
  }
];

export const INITIAL_EMPLOYEES: Employee[] = [
  {
    id: 'EMP-P01',
    name: 'Marcus Vance',
    role: 'PICKER',
    assignedZoneOrStation: 'Zone A',
    status: 'ACTIVE',
    picksPerHour: 48,
    accuracyRate: 99.4,
    currentTaskId: 'ORD-1042'
  },
  {
    id: 'EMP-P02',
    name: 'Elena Rostova',
    role: 'PICKER',
    assignedZoneOrStation: 'Zone B',
    status: 'ACTIVE',
    picksPerHour: 34,
    accuracyRate: 98.8,
    currentTaskId: 'ORD-1053'
  },
  {
    id: 'EMP-P03',
    name: 'Devon Miller',
    role: 'PICKER',
    assignedZoneOrStation: 'Zone B',
    status: 'ACTIVE',
    picksPerHour: 36,
    accuracyRate: 98.2
  },
  {
    id: 'EMP-P04',
    name: 'Sarah Chen',
    role: 'PICKER',
    assignedZoneOrStation: 'Zone C',
    status: 'ACTIVE',
    picksPerHour: 52,
    accuracyRate: 99.8
  },
  {
    id: 'EMP-P05',
    name: 'Jamal Washington',
    role: 'PICKER',
    assignedZoneOrStation: 'Zone D',
    status: 'ACTIVE',
    picksPerHour: 42,
    accuracyRate: 99.1
  },
  {
    id: 'EMP-P06',
    name: 'Tanya Morales',
    role: 'PICKER',
    assignedZoneOrStation: 'Zone D',
    status: 'ACTIVE',
    picksPerHour: 44,
    accuracyRate: 99.5
  },
  {
    id: 'EMP-P07',
    name: 'Liam O’Connor',
    role: 'PICKER',
    assignedZoneOrStation: 'Zone D',
    status: 'IDLE',
    picksPerHour: 40,
    accuracyRate: 98.5
  },
  {
    id: 'EMP-P08',
    name: 'Andre Silva',
    role: 'PICKER',
    assignedZoneOrStation: 'Zone E',
    status: 'ACTIVE',
    picksPerHour: 58,
    accuracyRate: 99.0
  },
  {
    id: 'EMP-K01',
    name: 'Hannah Abbott',
    role: 'PACKER',
    assignedZoneOrStation: 'P-01',
    status: 'ACTIVE',
    picksPerHour: 62,
    accuracyRate: 99.6
  },
  {
    id: 'EMP-K02',
    name: 'Raj Patel',
    role: 'PACKER',
    assignedZoneOrStation: 'P-02',
    status: 'ACTIVE',
    picksPerHour: 58,
    accuracyRate: 99.2
  },
  {
    id: 'EMP-K03',
    name: 'Cynthia Brooks',
    role: 'PACKER',
    assignedZoneOrStation: 'P-03',
    status: 'ACTIVE',
    picksPerHour: 45,
    accuracyRate: 97.9
  },
  {
    id: 'EMP-K04',
    name: 'Nathan Drake',
    role: 'PACKER',
    assignedZoneOrStation: 'P-04',
    status: 'ACTIVE',
    picksPerHour: 60,
    accuracyRate: 99.5
  },
  {
    id: 'EMP-Q01',
    name: 'Dr. Evelyn Reed',
    role: 'QUALITY_INSPECTOR',
    assignedZoneOrStation: 'QC-Bench-1',
    status: 'ACTIVE',
    picksPerHour: 75,
    accuracyRate: 100
  },
  {
    id: 'EMP-Q02',
    name: 'Mateo Gomez',
    role: 'QUALITY_INSPECTOR',
    assignedZoneOrStation: 'QC-Bench-2',
    status: 'ACTIVE',
    picksPerHour: 72,
    accuracyRate: 99.9
  }
];

export const INITIAL_ZONES: WarehouseZone[] = [
  {
    id: 'Zone A',
    name: 'Fast-Moving Electronics & Scanners',
    category: 'Electronics',
    activePickers: 1,
    pendingPicks: 14,
    totalOrders: 6,
    avgPickMinutes: 7.2,
    congestion: 'MEDIUM',
    capacityPct: 68
  },
  {
    id: 'Zone B',
    name: 'Heavy Hardware & Power Machinery',
    category: 'Heavy Equipment',
    activePickers: 2,
    pendingPicks: 28,
    totalOrders: 9,
    avgPickMinutes: 19.4,
    congestion: 'CRITICAL',
    capacityPct: 94
  },
  {
    id: 'Zone C',
    name: 'Apparel & Protective Gear',
    category: 'Apparel',
    activePickers: 1,
    pendingPicks: 8,
    totalOrders: 4,
    avgPickMinutes: 5.5,
    congestion: 'LOW',
    capacityPct: 42
  },
  {
    id: 'Zone D',
    name: 'Precision Cold-Chain & Medical',
    category: 'Medical',
    activePickers: 3,
    pendingPicks: 11,
    totalOrders: 5,
    avgPickMinutes: 9.8,
    congestion: 'LOW',
    capacityPct: 45
  },
  {
    id: 'Zone E',
    name: 'Bulk Pallets & Packaging Materials',
    category: 'Bulk Storage',
    activePickers: 1,
    pendingPicks: 6,
    totalOrders: 3,
    avgPickMinutes: 6.0,
    congestion: 'LOW',
    capacityPct: 35
  }
];

export const INITIAL_PACKING_STATIONS: PackingStation[] = [
  {
    id: 'P-01',
    name: 'Packing Station 01 (Small Parcels)',
    assignedPackerId: 'EMP-K01',
    packerName: 'Hannah Abbott',
    queuedOrders: 3,
    avgProcessingMinutes: 4.2,
    capacityPct: 45,
    status: 'OPTIMAL'
  },
  {
    id: 'P-02',
    name: 'Packing Station 02 (Medium Parcels)',
    assignedPackerId: 'EMP-K02',
    packerName: 'Raj Patel',
    queuedOrders: 5,
    avgProcessingMinutes: 5.1,
    capacityPct: 62,
    status: 'OPTIMAL'
  },
  {
    id: 'P-03',
    name: 'Packing Station 03 (Heavy & Fragile)',
    assignedPackerId: 'EMP-K03',
    packerName: 'Cynthia Brooks',
    queuedOrders: 17,
    avgProcessingMinutes: 9.4,
    capacityPct: 128,
    status: 'OVERLOADED'
  },
  {
    id: 'P-04',
    name: 'Packing Station 04 (Multi-Item Bundles)',
    assignedPackerId: 'EMP-K04',
    packerName: 'Nathan Drake',
    queuedOrders: 4,
    avgProcessingMinutes: 4.8,
    capacityPct: 50,
    status: 'OPTIMAL'
  }
];

export const INITIAL_EXCEPTIONS: ExceptionItem[] = [
  {
    id: 'EXC-101',
    title: 'Severe Inventory Shortage on Priority Order',
    type: 'INVENTORY_SHORTAGE',
    severity: 'CRITICAL',
    status: 'ACTION_REQUIRED',
    orderId: 'ORD-1048',
    sku: 'SKU-1048-PRO',
    zone: 'Zone A',
    createdAt: '2026-08-18 07:18',
    whatHappened: 'ORD-1048 required 10 units of Barcode Terminal X2, but only 7 units are physically in Bin A-12-04.',
    impact: 'Order is completely blocked from entering picking workflow. High SLA penalty risk.',
    recommendation: 'Reserve all 7 available units for ORD-1048, create shortage for remaining 3, and trigger expedited supplier PO #902.',
    whyReason: 'VIP Customer status + SLA expires in 72 minutes + protects order partial fulfillment rather than total cancellation.',
    resolution: undefined
  },
  {
    id: 'EXC-102',
    title: 'Picking Congestion Bottleneck in Zone B',
    type: 'PICKING_BOTTLENECK',
    severity: 'HIGH',
    status: 'ACTION_REQUIRED',
    zone: 'Zone B',
    createdAt: '2026-08-18 07:45',
    whatHappened: 'Zone B has 28 pending picks with only 2 pickers. Average pick cycle time has surged to 19.4 minutes (+34% over baseline).',
    impact: '9 orders in Zone B risk exceeding SLA windows within the next 90 minutes.',
    recommendation: 'Reassign 1 picker (Liam O’Connor) from Zone D (low load, 3 pickers for 11 picks) to Zone B.',
    whyReason: 'Zone D pick queue is well below target throughput; Zone B is at 94% queue congestion.',
    resolution: undefined
  },
  {
    id: 'EXC-103',
    title: 'Packing Station P-03 Overloaded (128% Capacity)',
    type: 'PACKING_CONGESTION',
    severity: 'HIGH',
    status: 'ACTION_REQUIRED',
    stationId: 'P-03',
    createdAt: '2026-08-18 07:55',
    whatHappened: 'Station P-03 has 17 orders queued with average processing duration of 9.4 mins.',
    impact: 'Packing queue delay is inflating fulfillment cycle times by 38 mins.',
    recommendation: 'Redirect 5 orders from Station P-03 to Station P-01 (currently running at 45% load).',
    whyReason: 'Station P-01 has 3 queued orders and fastest pack rate (4.2m). Balances queue to optimal 11 orders each.',
    resolution: undefined
  },
  {
    id: 'EXC-104',
    title: 'Damaged Goods Flagged at Quality Check',
    type: 'DAMAGED_ITEM',
    severity: 'CRITICAL',
    status: 'ACTION_REQUIRED',
    orderId: 'ORD-1092',
    sku: 'SKU-402-MED',
    zone: 'Zone D',
    createdAt: '2026-08-18 08:12',
    whatHappened: 'Inspector flagged 2 units of Cryo-Vaccine Sensor Pack V4 with fractured casing seals during bench test.',
    impact: 'ORD-1092 cannot pass quality gate for cold-chain dispatch.',
    recommendation: 'Allocate 2 replacement units from Reserve Bin D-04-11 and move damaged units to quarantine hold.',
    whyReason: '14 units of healthy stock exist in Bin D-04-11; immediate replacement avoids shipment delay.',
    resolution: undefined
  },
  {
    id: 'EXC-105',
    title: 'Inventory Count Discrepancy (Physical vs System)',
    type: 'COUNT_DISCREPANCY',
    severity: 'MEDIUM',
    status: 'OPEN',
    sku: 'SKU-1099-LBL',
    zone: 'Zone A',
    createdAt: '2026-08-18 07:30',
    whatHappened: 'Cycle count logged 50 physical packs of Shipping Labels, while system record reflects 47 (+3 discrepancy).',
    impact: 'System inventory reporting inaccuracy may lead to false stockout alarms or misallocation.',
    recommendation: 'Confirm recount with supervisor and execute inventory adjustment (+3 units to Bin A-01-01).',
    whyReason: 'High turnover SKU; discrepancy confirmed during morning shift reconciliation.',
    resolution: undefined
  },
  {
    id: 'EXC-106',
    title: 'Dispatch Carrier Window Approaching for Cold Chain',
    type: 'DISPATCH_DELAY',
    severity: 'HIGH',
    status: 'ACTION_REQUIRED',
    orderId: 'ORD-1082',
    carrier: 'DHL Express Special Handling',
    createdAt: '2026-08-18 07:50',
    whatHappened: 'ORD-1082 has been resting on dispatch staging area for 34 minutes with dry ice packaging active.',
    impact: 'Cold chain integrity timer threshold reached; SLA cutoff in 34 minutes.',
    recommendation: 'Move ORD-1082 to the Priority Express Dispatch Bay for immediate courier handoff.',
    whyReason: 'Prevents dry-ice sublimation threshold breach and guarantees on-time courier scan.',
    resolution: undefined
  }
];

export const INITIAL_DECISIONS: DecisionItem[] = [
  {
    id: 'DEC-01',
    exceptionId: 'EXC-101',
    title: 'ORD-1048 Inventory Shortage Resolution',
    category: 'INVENTORY',
    priorityScore: 96,
    severity: 'CRITICAL',
    status: 'PENDING',
    problem: 'ORD-1048 requires 10 units of Barcode Terminal X2. Only 7 units are physically available in Bin A-12-04 (Shortage: 3 units).',
    impact: 'Order blocked at allocation stage. Potential $3,840 SLA contract violation penalty with VIP customer.',
    recommendedAction: 'Reserve all 7 available units for ORD-1048, flag 3-unit backorder, and dispatch partial shipment.',
    ruleFactors: [
      'SLA deadline expires in 72 minutes',
      'VIP tier-1 enterprise account',
      'Protects 70% fulfillment over 0% cancellation',
      'Supplier PO #902 arrival scheduled in 48h',
      'Lower-priority orders safely queued behind'
    ],
    scoreBreakdown: [
      { label: 'SLA Urgency', score: 40, maxScore: 40, description: '< 90m remaining' },
      { label: 'Customer Tier (VIP)', score: 25, maxScore: 25, description: 'Tier 1 Enterprise' },
      { label: 'Stock Availability Impact', score: 20, maxScore: 20, description: 'Partial fulfillment feasible' },
      { label: 'Delay Risk Probability', score: 11, maxScore: 15, description: 'High operational impact' }
    ],
    expectedImpact: {
      slaRiskChange: '-38%',
      metricLabel: 'Protected Units',
      metricChange: '+7 units',
      affectedCount: 1
    },
    payload: {
      type: 'ALLOCATE_PARTIAL_SHORTAGE',
      orderId: 'ORD-1048',
      sku: 'SKU-1048-PRO',
      quantity: 7
    }
  },
  {
    id: 'DEC-02',
    exceptionId: 'EXC-102',
    title: 'Zone B Picking Congestion Rebalance',
    category: 'PICKING',
    priorityScore: 89,
    severity: 'HIGH',
    status: 'PENDING',
    problem: 'Zone B bottleneck: 28 pending picks with 2 pickers (19.4 min avg cycle time, 94% queue congestion).',
    impact: '9 downstream orders delayed by an estimated 28 minutes, risking 3 afternoon SLA windows.',
    recommendedAction: 'Reassign picker Liam O’Connor from Zone D (low queue) to Zone B.',
    ruleFactors: [
      'Zone B congestion is at 94% capacity',
      'Zone D has 3 pickers for only 11 pending picks',
      'Reduces Zone B queue wait time by ~35%',
      'Keeps Zone D comfortably above throughput baseline'
    ],
    scoreBreakdown: [
      { label: 'Queue Imbalance Ratio', score: 35, maxScore: 40, description: '28 picks vs 11 picks' },
      { label: 'Downstream Order Risk', score: 24, maxScore: 25, description: '9 orders affected' },
      { label: 'Operator Availability', score: 18, maxScore: 20, description: '1 idle picker in Zone D' },
      { label: 'Routing Efficiency', score: 12, maxScore: 15, description: 'Minimal walking overhead' }
    ],
    expectedImpact: {
      slaRiskChange: '-26%',
      metricLabel: 'Zone B Cycle Time',
      metricChange: '-6.2 min',
      affectedCount: 9
    },
    payload: {
      type: 'REASSIGN_PICKER',
      pickerId: 'EMP-P07',
      fromZone: 'Zone D',
      toZone: 'Zone B'
    }
  },
  {
    id: 'DEC-03',
    exceptionId: 'EXC-103',
    title: 'Station P-03 Packing Queue Load Balancing',
    category: 'PACKING',
    priorityScore: 82,
    severity: 'HIGH',
    status: 'PENDING',
    problem: 'Station P-03 is overloaded at 128% capacity (17 orders queued, 9.4m average pack time).',
    impact: 'Creates a 38-minute processing queue backup right before quality check.',
    recommendedAction: 'Redirect 5 queued orders from Station P-03 to Station P-01 (currently running at 45% load).',
    ruleFactors: [
      'Station P-01 queue load is only 3 orders (fastest throughput)',
      'Equalizes packing utilization across stations to ~70%',
      'Immediately unblocks orders nearing 60m SLA thresholds'
    ],
    scoreBreakdown: [
      { label: 'Capacity Utilization Delta', score: 32, maxScore: 40, description: '128% vs 45%' },
      { label: 'Order Queue Count', score: 22, maxScore: 25, description: '17 orders queued' },
      { label: 'SLA Window Protection', score: 18, maxScore: 20, description: '5 orders at threshold' },
      { label: 'Throughput Smoothing', score: 10, maxScore: 15, description: 'Balanced load' }
    ],
    expectedImpact: {
      slaRiskChange: '-22%',
      metricLabel: 'P-03 Queue Length',
      metricChange: '-5 orders',
      affectedCount: 5
    },
    payload: {
      type: 'REDIRECT_PACKING',
      fromStation: 'P-03',
      toStation: 'P-01',
      count: 5
    }
  },
  {
    id: 'DEC-04',
    exceptionId: 'EXC-104',
    title: 'Replace Damaged Sensor Pack on ORD-1092',
    category: 'QUALITY',
    priorityScore: 91,
    severity: 'CRITICAL',
    status: 'PENDING',
    problem: '2 units of Cryo-Vaccine Sensor Pack V4 failed QC bench seal inspection for ORD-1092.',
    impact: 'ORD-1092 blocked from final cold-chain dispatch (55 minutes left on SLA).',
    recommendedAction: 'Instantly pull 2 replacement units from Reserve Bin D-04-11 and quarantine damaged stock.',
    ruleFactors: [
      'Reserve stock of 14 units available in Bin D-04-11',
      'VIP Healthcare client with tight delivery tolerances',
      'Re-inspection takes < 4 minutes once replacement arrives'
    ],
    scoreBreakdown: [
      { label: 'Quality Non-Conformance', score: 38, maxScore: 40, description: 'Fractured casing seal' },
      { label: 'Client Sensitivity', score: 25, maxScore: 25, description: 'Medical Cold-Chain' },
      { label: 'Stock Replacement Viability', score: 18, maxScore: 20, description: 'Available in reserve' },
      { label: 'Resolution Speed', score: 10, maxScore: 15, description: '< 5 min turnaround' }
    ],
    expectedImpact: {
      slaRiskChange: '-42%',
      metricLabel: 'QC Pass Status',
      metricChange: 'Cleared for Pack',
      affectedCount: 1
    },
    payload: {
      type: 'REPLACE_DAMAGED_QC',
      orderId: 'ORD-1092',
      sku: 'SKU-402-MED',
      quantity: 2
    }
  },
  {
    id: 'DEC-05',
    exceptionId: 'EXC-106',
    title: 'Expedite ORD-1082 to Priority Dispatch Bay',
    category: 'DISPATCH',
    priorityScore: 86,
    severity: 'HIGH',
    status: 'PENDING',
    problem: 'ORD-1082 dry-ice package staged in standard dispatch bay for 34 minutes; SLA deadline in 34 mins.',
    impact: 'Risk of courier window miss and dry-ice sublimation threshold expiration.',
    recommendedAction: 'Flag order for Priority Dispatch and transfer directly to Bay D-01 for immediate DHL pickup.',
    ruleFactors: [
      'Dry-ice safety window requires pickup within 45 minutes of QC',
      'DHL scheduled courier departure in 20 minutes',
      'Protects $4,950 biopharma shipment'
    ],
    scoreBreakdown: [
      { label: 'SLA Cutoff Proximity', score: 36, maxScore: 40, description: '34m remaining' },
      { label: 'Cold-Chain Vulnerability', score: 25, maxScore: 25, description: 'Dry-ice sublimation timer' },
      { label: 'Carrier Route Window', score: 15, maxScore: 20, description: 'Courier at gate' },
      { label: 'Order Value', score: 10, maxScore: 15, description: '$4,950 total' }
    ],
    expectedImpact: {
      slaRiskChange: '-35%',
      metricLabel: 'Dispatch Time',
      metricChange: '< 10 mins',
      affectedCount: 1
    },
    payload: {
      type: 'PRIORITY_DISPATCH',
      orderId: 'ORD-1082'
    }
  }
];

export const INITIAL_AUDIT_EVENTS: AuditEvent[] = [
  {
    id: 'AUD-901',
    timestamp: '08:00 AM',
    actor: 'SmartWarehouse Decision Engine',
    actorRole: 'System',
    action: 'Generated Action Priority Score for ORD-1048',
    decisionTitle: 'Inventory Shortage Detection',
    reason: 'Stock level 7 vs required 10 detected on high-priority VIP order.',
    impactResult: 'Recommendation queued with priority score 96/100.',
    type: 'DECISION_APPROVED'
  },
  {
    id: 'AUD-902',
    timestamp: '07:45 AM',
    actor: 'SmartWarehouse Bottleneck Engine',
    actorRole: 'System',
    action: 'Identified Picking Bottleneck in Zone B',
    decisionTitle: 'Zone Congestion Alert',
    reason: 'Zone B cycle time rose to 19.4m (2.4x baseline).',
    impactResult: 'Picker Liam O’Connor proposed for transfer.',
    type: 'DECISION_APPROVED'
  },
  {
    id: 'AUD-903',
    timestamp: '07:15 AM',
    actor: 'Dr. Evelyn Reed',
    actorRole: 'Quality Inspector',
    action: 'Flagged QC Issue on ORD-1092',
    decisionTitle: 'Damaged Seal Exception Created',
    reason: 'Fractured casing seal during bench inspection.',
    impactResult: 'Exception EXC-104 created with Critical severity.',
    type: 'STAGE_ADVANCED'
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'NOTIF-01',
    title: 'Critical Inventory Shortage on ORD-1048',
    message: 'Only 7 of 10 required units available for VIP customer. Recommendation ready.',
    severity: 'CRITICAL',
    timestamp: '10 mins ago',
    read: false,
    decisionId: 'DEC-01',
    actionPath: '/decisions'
  },
  {
    id: 'NOTIF-02',
    title: 'Picking Bottleneck in Zone B',
    message: '28 pending picks with 2 pickers. Reassigning 1 picker from Zone D recommended.',
    severity: 'HIGH',
    timestamp: '18 mins ago',
    read: false,
    decisionId: 'DEC-02',
    actionPath: '/picking'
  },
  {
    id: 'NOTIF-03',
    title: 'Packing Station P-03 Congestion (128%)',
    message: '17 orders queued. Redirecting 5 orders to P-01 will reduce delay by 38 mins.',
    severity: 'HIGH',
    timestamp: '25 mins ago',
    read: false,
    decisionId: 'DEC-03',
    actionPath: '/packing'
  },
  {
    id: 'NOTIF-04',
    title: 'Cold Chain Dispatch Timer on ORD-1082',
    message: 'SLA cutoff in 34 minutes. Priority dispatch bay transfer recommended.',
    severity: 'HIGH',
    timestamp: '30 mins ago',
    read: true,
    decisionId: 'DEC-05',
    actionPath: '/dispatch'
  }
];
