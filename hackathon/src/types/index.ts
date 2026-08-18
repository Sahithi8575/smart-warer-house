export type OrderPriority = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';

export type OrderStage = 
  | 'CREATED'
  | 'PRIORITIZED'
  | 'INVENTORY_CHECKED'
  | 'ALLOCATED'
  | 'PICKING'
  | 'PACKING'
  | 'QUALITY_CHECK'
  | 'DISPATCH'
  | 'COMPLETED';

export type StockStatus = 
  | 'HEALTHY'
  | 'LOW_STOCK'
  | 'OUT_OF_STOCK'
  | 'OVERSTOCKED'
  | 'DAMAGED'
  | 'REPLENISHING';

export type UserRole = 
  | 'Warehouse Manager'
  | 'Picker'
  | 'Packer'
  | 'Operations Analyst';

export interface OrderItem {
  sku: string;
  productName: string;
  quantity: number;
  allocated: number;
  picked: number;
  packed: number;
  unitPrice: number;
  location: string;
}

export interface Order {
  id: string;
  customer: string;
  isVip: boolean;
  value: number;
  priority: OrderPriority;
  priorityScore: number;
  stage: OrderStage;
  items: OrderItem[];
  slaMinutesRemaining: number;
  targetSlaMinutes: number;
  createdAt: string;
  zone: string;
  carrier: string;
  delayRisk: 'NONE' | 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  notes?: string;
  assignedPickerId?: string;
  assignedPackingStation?: string;
  isPriorityDispatch?: boolean;
  stageTimestamps: {
    created: string;
    allocated?: string;
    pickingStarted?: string;
    pickingFinished?: string;
    packingStarted?: string;
    packingFinished?: string;
    qualityPassed?: string;
    dispatched?: string;
  };
}

export interface Product {
  sku: string;
  name: string;
  category: string;
  zone: string;
  bin: string;
  available: number;
  reserved: number;
  damaged: number;
  incoming: number;
  reorderPoint: number;
  safetyStock: number;
  dailyDemand: number;
  unitCost: number;
  status: StockStatus;
  leadTimeDays: number;
  physicalCount?: number;
  lastCountDate: string;
}

export interface Employee {
  id: string;
  name: string;
  role: 'PICKER' | 'PACKER' | 'QUALITY_INSPECTOR';
  assignedZoneOrStation: string;
  status: 'ACTIVE' | 'BREAK' | 'IDLE' | 'UNAVAILABLE';
  picksPerHour: number;
  currentTaskId?: string;
  accuracyRate: number;
}

export interface WarehouseZone {
  id: string;
  name: string;
  category: string;
  activePickers: number;
  pendingPicks: number;
  totalOrders: number;
  avgPickMinutes: number;
  congestion: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  capacityPct: number;
}

export interface PackingStation {
  id: string;
  name: string;
  assignedPackerId?: string;
  packerName: string;
  queuedOrders: number;
  avgProcessingMinutes: number;
  capacityPct: number;
  status: 'OPTIMAL' | 'CONGESTED' | 'OVERLOADED' | 'OFFLINE';
}

export type ExceptionSeverity = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
export type ExceptionStatus = 'OPEN' | 'ANALYZING' | 'ACTION_REQUIRED' | 'RESOLVED' | 'ESCALATED';
export type ExceptionType = 
  | 'INVENTORY_SHORTAGE'
  | 'PICKING_BOTTLENECK'
  | 'PACKING_CONGESTION'
  | 'DAMAGED_ITEM'
  | 'MISSING_ITEM'
  | 'QUANTITY_MISMATCH'
  | 'DISPATCH_DELAY'
  | 'SLA_BREACH_RISK'
  | 'COUNT_DISCREPANCY';

export interface ExceptionItem {
  id: string;
  title: string;
  type: ExceptionType;
  severity: ExceptionSeverity;
  status: ExceptionStatus;
  orderId?: string;
  sku?: string;
  zone?: string;
  stationId?: string;
  createdAt: string;
  whatHappened: string;
  impact: string;
  recommendation: string;
  whyReason: string;
  resolution?: string;
  resolvedAt?: string;
  resolvedBy?: string;
}

export interface ActionFactor {
  label: string;
  score: number;
  maxScore: number;
  description: string;
}

export interface DecisionItem {
  id: string;
  exceptionId?: string;
  title: string;
  category: 'INVENTORY' | 'PICKING' | 'PACKING' | 'DISPATCH' | 'QUALITY';
  priorityScore: number; // 0 - 100
  severity: ExceptionSeverity;
  status: 'PENDING' | 'ACCEPTED' | 'OVERRIDDEN' | 'DISMISSED';
  problem: string;
  impact: string;
  recommendedAction: string;
  ruleFactors: string[];
  scoreBreakdown: ActionFactor[];
  expectedImpact: {
    slaRiskChange: string;
    metricLabel: string;
    metricChange: string;
    affectedCount: number;
  };
  payload: {
    type: string;
    orderId?: string;
    sku?: string;
    quantity?: number;
    fromZone?: string;
    toZone?: string;
    fromStation?: string;
    toStation?: string;
    count?: number;
    pickerId?: string;
    replenishAmount?: number;
    dispatchPriority?: boolean;
    replacementSku?: string;
  };
}

export interface AuditEvent {
  id: string;
  timestamp: string;
  actor: string;
  actorRole: string;
  action: string;
  decisionTitle: string;
  reason: string;
  impactResult: string;
  type: 'DECISION_APPROVED' | 'DECISION_OVERRIDDEN' | 'STAGE_ADVANCED' | 'INVENTORY_ADJUSTED' | 'MANUAL_OVERRIDE';
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  severity: ExceptionSeverity;
  timestamp: string;
  read: boolean;
  actionPath?: string;
  decisionId?: string;
}

export interface SimulationScenario {
  id: string;
  name: string;
  description: string;
  parameters: {
    lostSku?: string;
    lostStockUnits?: number;
    pickersUnavailable?: number;
    urgentOrdersArriving?: number;
    packingCapacityDropPct?: number;
  };
}

export interface SimulationResult {
  scenarioId: string;
  calculatedAt: string;
  expectedDelayMinutes: number;
  slaRiskIncreasePct: number;
  affectedOrdersCount: number;
  pickingWorkloadChangePct: number;
  packingQueueIncreaseCount: number;
  recommendedResponse: string;
  whyExplanation: string[];
  actionPayload: any;
}

export interface BottleneckInfo {
  stage: OrderStage | 'PICKING' | 'PACKING' | 'INVENTORY_CHECK' | 'QUALITY' | 'DISPATCH';
  stageName: string;
  avgDurationMinutes: number;
  baselineDurationMinutes: number;
  multiplier: number;
  reason: string;
  recommendedAction: string;
  actionType: string;
}
