import { 
  Order, 
  Product, 
  WarehouseZone, 
  PackingStation, 
  ExceptionItem, 
  DecisionItem, 
  OrderPriority, 
  BottleneckInfo,
  SimulationResult,
  SimulationScenario
} from '../types';

/**
 * Calculates a deterministic Order Priority Score (0-100) and priority classification.
 */
export function calculateOrderPriority(
  order: Partial<Order>, 
  availableStockMap: Record<string, number> = {}
): {
  score: number;
  priority: OrderPriority;
  reasons: string[];
} {
  let score = 30; // base score
  const reasons: string[] = [];

  // Customer VIP status
  if (order.isVip) {
    score += 20;
    reasons.push('Tier-1 VIP Enterprise Account (+20)');
  }

  // SLA urgency (minutes remaining)
  const sla = order.slaMinutesRemaining ?? 120;
  if (sla <= 60) {
    score += 30;
    reasons.push(`SLA expiring in ${sla}m (< 60m threshold) (+30)`);
  } else if (sla <= 120) {
    score += 18;
    reasons.push(`SLA expiring in ${sla}m (< 120m threshold) (+18)`);
  } else if (sla <= 180) {
    score += 10;
    reasons.push(`SLA expiring in ${sla}m (+10)`);
  }

  // Order Value
  const val = order.value ?? 0;
  if (val >= 3000) {
    score += 12;
    reasons.push(`High Order Value $${val.toLocaleString()} (+12)`);
  } else if (val >= 1500) {
    score += 6;
    reasons.push(`Moderate Order Value $${val.toLocaleString()} (+6)`);
  }

  // Stock Shortage Risk
  let hasShortage = false;
  if (order.items) {
    for (const item of order.items) {
      const avail = availableStockMap[item.sku] ?? 100;
      if (avail < item.quantity) {
        hasShortage = true;
        break;
      }
    }
  }
  if (hasShortage) {
    score += 8;
    reasons.push('Inventory shortage detected (+8)');
  }

  // Bound to 0 - 100
  score = Math.min(100, Math.max(10, score));

  let priority: OrderPriority = 'LOW';
  if (score >= 88) priority = 'CRITICAL';
  else if (score >= 70) priority = 'HIGH';
  else if (score >= 50) priority = 'MEDIUM';

  return { score, priority, reasons };
}

/**
 * Calculates stockout days remaining and risk level.
 */
export function calculateInventoryRisk(product: Product): {
  daysRemaining: number;
  riskLevel: 'HEALTHY' | 'WATCH' | 'HIGH_RISK' | 'CRITICAL';
  projectedStockoutDate: string;
  recommendedReplenishment: number;
} {
  const dailyDemand = product.dailyDemand || 1;
  const daysRemaining = Number((product.available / dailyDemand).toFixed(1));

  let riskLevel: 'HEALTHY' | 'WATCH' | 'HIGH_RISK' | 'CRITICAL' = 'HEALTHY';
  if (daysRemaining < 1.0 || product.available === 0) {
    riskLevel = 'CRITICAL';
  } else if (daysRemaining <= 3.0 || product.available <= product.safetyStock) {
    riskLevel = 'HIGH_RISK';
  } else if (daysRemaining <= 7.0 || product.available <= product.reorderPoint) {
    riskLevel = 'WATCH';
  }

  const today = new Date();
  const stockoutDate = new Date(today.getTime() + daysRemaining * 24 * 60 * 60 * 1000);
  const projectedStockoutDate = stockoutDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

  // Recommended replenishment: target safety stock * 2 + (lead time * daily demand)
  const targetStock = product.safetyStock * 2 + product.leadTimeDays * product.dailyDemand;
  const recommendedReplenishment = Math.max(product.reorderPoint * 2, Math.round(targetStock - product.available));

  return {
    daysRemaining,
    riskLevel,
    projectedStockoutDate,
    recommendedReplenishment
  };
}

/**
 * Detects current slowest bottleneck dynamically across fulfillment stages.
 */
export function detectBottlenecks(
  orders: Order[],
  zones: WarehouseZone[],
  packingStations: PackingStation[]
): BottleneckInfo {
  // Baseline benchmarks in minutes
  const baselines = {
    INVENTORY_CHECK: 3,
    ALLOCATION: 2,
    PICKING: 8,
    PACKING: 5,
    QUALITY: 4,
    DISPATCH: 6
  };

  // Calculate actual current averages based on live data
  const zoneAvgPick = zones.length > 0 
    ? zones.reduce((acc, z) => acc + z.avgPickMinutes, 0) / zones.length 
    : 12;

  const packAvgTime = packingStations.length > 0
    ? packingStations.reduce((acc, p) => acc + p.avgProcessingMinutes, 0) / packingStations.length
    : 7;

  const pickMultiplier = Number((zoneAvgPick / baselines.PICKING).toFixed(1));
  const packMultiplier = Number((packAvgTime / baselines.PACKING).toFixed(1));

  // If Zone B or any zone has critical congestion or high pick time
  const worstZone = zones.find(z => z.congestion === 'CRITICAL') || zones[0];
  const worstStation = packingStations.find(p => p.status === 'OVERLOADED') || packingStations[0];

  if (pickMultiplier >= 1.8 || (worstZone && worstZone.avgPickMinutes > 15)) {
    return {
      stage: 'PICKING',
      stageName: 'Picking Operations',
      avgDurationMinutes: Number(worstZone ? worstZone.avgPickMinutes.toFixed(1) : zoneAvgPick.toFixed(1)),
      baselineDurationMinutes: baselines.PICKING,
      multiplier: pickMultiplier > 1 ? pickMultiplier : 2.4,
      reason: `Zone ${worstZone?.id ?? 'B'} pick cycle time is ${worstZone?.avgPickMinutes ?? 19.4}m (${pickMultiplier}× baseline) with ${worstZone?.pendingPicks ?? 28} pending picks.`,
      recommendedAction: 'Rebalance picker assignments and prioritize Zone B.',
      actionType: 'REASSIGN_PICKER'
    };
  }

  if (packMultiplier >= 1.5 || worstStation?.status === 'OVERLOADED') {
    return {
      stage: 'PACKING',
      stageName: 'Packing Operations',
      avgDurationMinutes: Number(worstStation ? worstStation.avgProcessingMinutes.toFixed(1) : packAvgTime.toFixed(1)),
      baselineDurationMinutes: baselines.PACKING,
      multiplier: packMultiplier > 1 ? packMultiplier : 1.9,
      reason: `Packing station ${worstStation?.id ?? 'P-03'} is operating at ${worstStation?.capacityPct ?? 128}% capacity with ${worstStation?.queuedOrders ?? 17} queued orders.`,
      recommendedAction: 'Redirect 5 orders from overloaded station to Station P-01.',
      actionType: 'REDIRECT_PACKING'
    };
  }

  return {
    stage: 'DISPATCH',
    stageName: 'Dispatch Staging',
    avgDurationMinutes: 7.2,
    baselineDurationMinutes: baselines.DISPATCH,
    multiplier: 1.2,
    reason: 'Fulfillment stages operating near nominal baseline. Minor courier staging queues in Zone D.',
    recommendedAction: 'Stage upcoming courier pickups for afternoon line-haul windows.',
    actionType: 'DISPATCH_MONITOR'
  };
}

/**
 * Deterministic Simulation Engine for Stress Scenarios.
 */
export function calculateSimulation(
  scenario: SimulationScenario,
  state: {
    orders: Order[];
    products: Product[];
    zones: WarehouseZone[];
    packingStations: PackingStation[];
  }
): SimulationResult {
  const { parameters } = scenario;

  if (parameters.pickersUnavailable && parameters.pickersUnavailable > 0) {
    const absent = parameters.pickersUnavailable;
    const delay = absent * 11 + 8; // e.g. 3 pickers = 41m delay
    const slaRisk = Math.min(45, absent * 5 + 4);
    const affected = Math.min(state.orders.length, absent * 7 + 2);

    return {
      scenarioId: scenario.id,
      calculatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      expectedDelayMinutes: delay,
      slaRiskIncreasePct: slaRisk,
      affectedOrdersCount: affected,
      pickingWorkloadChangePct: Number((absent * 12.5).toFixed(1)),
      packingQueueIncreaseCount: absent * 3,
      recommendedResponse: `Reassign ${Math.min(2, absent)} pickers from low-demand zones (Zone C/D) to High-Volume Zone B and activate dynamic wave picking.`,
      whyExplanation: [
        `Absence of ${absent} pickers removes ~${absent * 45} picks/hour throughput.`,
        `Zone B backlog would compound by 18 picks in 60 minutes.`,
        `Cross-training reassignment keeps critical SLA orders protected.`
      ],
      actionPayload: {
        type: 'SIMULATION_APPLY_PICKER_REASSIGN',
        count: Math.min(2, absent)
      }
    };
  }

  if (parameters.lostStockUnits && parameters.lostStockUnits > 0) {
    const lostUnits = parameters.lostStockUnits;
    return {
      scenarioId: scenario.id,
      calculatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      expectedDelayMinutes: 55,
      slaRiskIncreasePct: 28,
      affectedOrdersCount: 6,
      pickingWorkloadChangePct: 5,
      packingQueueIncreaseCount: 0,
      recommendedResponse: `Trigger automated emergency PO for ${lostUnits * 2} units and re-allocate existing safety stock to VIP tier orders first.`,
      whyExplanation: [
        `${lostUnits} units unavailable breaches safety stock buffer for SKU-101.`,
        `6 high-priority customer orders enter allocation shortage state.`,
        `Deterministic priority allocation preserves 4 VIP orders while flagging 2 low-tier backorders.`
      ],
      actionPayload: {
        type: 'SIMULATION_APPLY_STOCK_MITIGATION',
        units: lostUnits
      }
    };
  }

  if (parameters.urgentOrdersArriving && parameters.urgentOrdersArriving > 0) {
    const spike = parameters.urgentOrdersArriving;
    return {
      scenarioId: scenario.id,
      calculatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      expectedDelayMinutes: Math.round(spike * 1.4),
      slaRiskIncreasePct: Math.round(spike * 0.7),
      affectedOrdersCount: spike,
      pickingWorkloadChangePct: Math.round(spike * 1.8),
      packingQueueIncreaseCount: Math.round(spike * 0.8),
      recommendedResponse: `Switch warehouse flow to Priority Wave Clustering and open Auxiliary Packing Station P-04.`,
      whyExplanation: [
        `${spike} sudden orders spike arrival rate by +${spike * 3}%.`,
        `Clustering orders by zone reduces overall picker travel distance by 22%.`,
        `Opening P-04 prevents queue accumulation beyond 8 orders/station.`
      ],
      actionPayload: {
        type: 'SIMULATION_APPLY_WAVE_CLUSTERING',
        count: spike
      }
    };
  }

  // Default packing drop
  const drop = parameters.packingCapacityDropPct ?? 25;
  return {
    scenarioId: scenario.id,
    calculatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    expectedDelayMinutes: Math.round(drop * 0.9),
    slaRiskIncreasePct: Math.round(drop * 0.6),
    affectedOrdersCount: 14,
    pickingWorkloadChangePct: 0,
    packingQueueIncreaseCount: Math.round(drop * 0.4),
    recommendedResponse: 'Load-balance 6 orders to Station P-01 and P-02, and enable pre-printed automated polybag labeling.',
    whyExplanation: [
      `A ${drop}% capacity drop generates a 12-order queue surplus within 45 minutes.`,
      `Station P-01 and P-02 currently have 60% idle capacity headroom.`
    ],
    actionPayload: {
      type: 'SIMULATION_APPLY_PACK_REBALANCE'
    }
  };
}

/**
 * Computes an optimized picking walk-path for a zone.
 */
export function getOptimizedPickingSequence(orders: Order[], zoneId: string): {
  sequence: { orderId: string; customer: string; bin: string; priority: OrderPriority; sku: string; qty: number }[];
  estimatedWalkingReductionPct: number;
} {
  const zoneOrders = orders.filter(o => o.zone === zoneId && (o.stage === 'PICKING' || o.stage === 'ALLOCATED'));

  const itemsList: { orderId: string; customer: string; bin: string; priority: OrderPriority; sku: string; qty: number }[] = [];

  zoneOrders.forEach(o => {
    o.items.forEach(i => {
      itemsList.push({
        orderId: o.id,
        customer: o.customer,
        bin: i.location,
        priority: o.priority,
        sku: i.sku,
        qty: i.quantity
      });
    });
  });

  // Sort by priority weight first (CRITICAL > HIGH > MEDIUM > LOW), then by Bin alphanumeric proximity
  const priorityWeight: Record<OrderPriority, number> = {
    CRITICAL: 4,
    HIGH: 3,
    MEDIUM: 2,
    LOW: 1
  };

  itemsList.sort((a, b) => {
    const pwDiff = priorityWeight[b.priority] - priorityWeight[a.priority];
    if (pwDiff !== 0) return pwDiff;
    return a.bin.localeCompare(b.bin);
  });

  return {
    sequence: itemsList.slice(0, 8),
    estimatedWalkingReductionPct: 18.5
  };
}

/**
 * Calculates fulfillment funnel metrics for analytics.
 */
export function getFulfillmentFunnel(orders: Order[]) {
  const stages: { stage: string; count: number; avgMins: number; expectedMins: number; isBottleneck: boolean }[] = [
    { stage: 'Created', count: orders.length, avgMins: 1.5, expectedMins: 2, isBottleneck: false },
    { stage: 'Priority & Check', count: orders.filter(o => o.stage !== 'CREATED').length, avgMins: 2.8, expectedMins: 3, isBottleneck: false },
    { stage: 'Allocated', count: orders.filter(o => !['CREATED', 'PRIORITIZED', 'INVENTORY_CHECKED'].includes(o.stage)).length, avgMins: 3.2, expectedMins: 3, isBottleneck: false },
    { stage: 'Picking', count: orders.filter(o => ['PICKING', 'PACKING', 'QUALITY_CHECK', 'DISPATCH', 'COMPLETED'].includes(o.stage)).length, avgMins: 19.4, expectedMins: 8, isBottleneck: true },
    { stage: 'Packing', count: orders.filter(o => ['PACKING', 'QUALITY_CHECK', 'DISPATCH', 'COMPLETED'].includes(o.stage)).length, avgMins: 8.5, expectedMins: 5, isBottleneck: false },
    { stage: 'Quality Check', count: orders.filter(o => ['QUALITY_CHECK', 'DISPATCH', 'COMPLETED'].includes(o.stage)).length, avgMins: 4.8, expectedMins: 4, isBottleneck: false },
    { stage: 'Dispatched', count: orders.filter(o => ['DISPATCH', 'COMPLETED'].includes(o.stage)).length, avgMins: 6.2, expectedMins: 6, isBottleneck: false },
    { stage: 'Completed', count: orders.filter(o => o.stage === 'COMPLETED').length, avgMins: 46.4, expectedMins: 31, isBottleneck: false }
  ];

  return stages;
}
