import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  Product,
  Order,
  Employee,
  WarehouseZone,
  PackingStation,
  ExceptionItem,
  DecisionItem,
  AuditEvent,
  NotificationItem,
  UserRole,
  OrderStage,
  BottleneckInfo
} from '../types';
import {
  INITIAL_PRODUCTS,
  INITIAL_ORDERS,
  INITIAL_EMPLOYEES,
  INITIAL_ZONES,
  INITIAL_PACKING_STATIONS,
  INITIAL_EXCEPTIONS,
  INITIAL_DECISIONS,
  INITIAL_AUDIT_EVENTS,
  INITIAL_NOTIFICATIONS
} from '../data/initialData';
import { detectBottlenecks, calculateOrderPriority } from '../logic/decisionEngine';

interface Toast {
  id: string;
  type: 'success' | 'warning' | 'error' | 'info';
  title: string;
  message: string;
}

interface WarehouseContextType {
  // State
  products: Product[];
  orders: Order[];
  employees: Employee[];
  zones: WarehouseZone[];
  packingStations: PackingStation[];
  exceptions: ExceptionItem[];
  decisions: DecisionItem[];
  auditEvents: AuditEvent[];
  notifications: NotificationItem[];
  currentRole: UserRole;
  activeTab: string;
  commandPaletteOpen: boolean;
  selectedOrderId: string | null;
  toasts: Toast[];
  isDemoRunning: boolean;
  demoStep: number;
  demoProgressMessage: string;

  // Computed metrics
  metrics: {
    ordersToday: number;
    ordersAtRisk: number;
    slaSuccessPct: number;
    inventoryAccuracyPct: number;
    openExceptionsCount: number;
    status: 'OPERATIONAL' | 'AT_RISK' | 'CRITICAL';
    currentBottleneck: BottleneckInfo;
  };

  // Actions
  setActiveTab: (tab: string) => void;
  setCurrentRole: (role: UserRole) => void;
  setCommandPaletteOpen: (open: boolean) => void;
  setSelectedOrderId: (id: string | null) => void;
  acceptDecision: (decisionId: string) => void;
  overrideDecision: (decisionId: string, customReason: string) => void;
  advanceOrderStage: (orderId: string, nextStage?: OrderStage) => boolean;
  reassignPicker: (fromZone: string, toZone: string, pickerId?: string) => void;
  redirectPackingOrders: (fromStationId: string, toStationId: string, count: number) => void;
  resolveException: (exceptionId: string, resolutionText: string) => void;
  adjustInventory: (sku: string, newPhysicalCount: number, reason: string) => void;
  replenishProduct: (sku: string, quantity: number) => void;
  flagQualityIssue: (orderId: string, issueType: string, notes: string) => void;
  dispatchOrder: (orderId: string, isPriority?: boolean) => void;
  runFullDemoScenario: () => void;
  resetToInitialState: () => void;
  addToast: (toast: Omit<Toast, 'id'>) => void;
  dismissToast: (id: string) => void;
  markNotificationRead: (id: string) => void;
  clearAllNotifications: () => void;
}

const WarehouseContext = createContext<WarehouseContextType | null>(null);

const STORAGE_KEY = 'smartwarehouse_state_v1';

export const WarehouseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Initialize state with localStorage support
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY + '_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY + '_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [employees, setEmployees] = useState<Employee[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY + '_employees');
    return saved ? JSON.parse(saved) : INITIAL_EMPLOYEES;
  });

  const [zones, setZones] = useState<WarehouseZone[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY + '_zones');
    return saved ? JSON.parse(saved) : INITIAL_ZONES;
  });

  const [packingStations, setPackingStations] = useState<PackingStation[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY + '_packingStations');
    return saved ? JSON.parse(saved) : INITIAL_PACKING_STATIONS;
  });

  const [exceptions, setExceptions] = useState<ExceptionItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY + '_exceptions');
    return saved ? JSON.parse(saved) : INITIAL_EXCEPTIONS;
  });

  const [decisions, setDecisions] = useState<DecisionItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY + '_decisions');
    return saved ? JSON.parse(saved) : INITIAL_DECISIONS;
  });

  const [auditEvents, setAuditEvents] = useState<AuditEvent[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY + '_auditEvents');
    return saved ? JSON.parse(saved) : INITIAL_AUDIT_EVENTS;
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY + '_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [currentRole, setCurrentRole] = useState<UserRole>('Warehouse Manager');
  const [activeTab, setActiveTab] = useState<string>('command-center');
  const [commandPaletteOpen, setCommandPaletteOpen] = useState<boolean>(false);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [isDemoRunning, setIsDemoRunning] = useState<boolean>(false);
  const [demoStep, setDemoStep] = useState<number>(0);
  const [demoProgressMessage, setDemoProgressMessage] = useState<string>('');

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY + '_products', JSON.stringify(products));
    localStorage.setItem(STORAGE_KEY + '_orders', JSON.stringify(orders));
    localStorage.setItem(STORAGE_KEY + '_employees', JSON.stringify(employees));
    localStorage.setItem(STORAGE_KEY + '_zones', JSON.stringify(zones));
    localStorage.setItem(STORAGE_KEY + '_packingStations', JSON.stringify(packingStations));
    localStorage.setItem(STORAGE_KEY + '_exceptions', JSON.stringify(exceptions));
    localStorage.setItem(STORAGE_KEY + '_decisions', JSON.stringify(decisions));
    localStorage.setItem(STORAGE_KEY + '_auditEvents', JSON.stringify(auditEvents));
    localStorage.setItem(STORAGE_KEY + '_notifications', JSON.stringify(notifications));
  }, [products, orders, employees, zones, packingStations, exceptions, decisions, auditEvents, notifications]);

  // Keyboard shortcut for Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Toast Helpers
  const addToast = useCallback((toast: Omit<Toast, 'id'>) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { ...toast, id }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4500);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const clearAllNotifications = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  // Helper to log audit event
  const logAudit = useCallback((
    action: string,
    decisionTitle: string,
    reason: string,
    impactResult: string,
    type: AuditEvent['type'] = 'DECISION_APPROVED'
  ) => {
    const newEvent: AuditEvent = {
      id: 'AUD-' + Math.floor(1000 + Math.random() * 9000),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      actor: currentRole === 'Warehouse Manager' ? 'Sarah Jenkins' : currentRole,
      actorRole: currentRole,
      action,
      decisionTitle,
      reason,
      impactResult,
      type
    };
    setAuditEvents(prev => [newEvent, ...prev]);
  }, [currentRole]);

  // Execute Accept Decision
  const acceptDecision = useCallback((decisionId: string) => {
    const decision = decisions.find(d => d.id === decisionId);
    if (!decision) return;

    // Mutate state depending on decision payload
    if (decision.id === 'DEC-01' || decision.payload?.type === 'ALLOCATE_PARTIAL_SHORTAGE') {
      // 1. Allocate available stock for ORD-1048
      const orderId = decision.payload.orderId || 'ORD-1048';
      setOrders(prev => prev.map(o => {
        if (o.id === orderId) {
          return {
            ...o,
            stage: 'PICKING',
            delayRisk: 'LOW',
            priorityScore: 78,
            notes: 'Partial allocation of 7 units executed. Backorder PO #902 logged for 3 units.',
            stageTimestamps: {
              ...o.stageTimestamps,
              pickingStarted: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }
          };
        }
        return o;
      }));

      // Update product reserved & available
      setProducts(prev => prev.map(p => {
        if (p.sku === 'SKU-1048-PRO') {
          return {
            ...p,
            available: Math.max(0, p.available - 7),
            reserved: p.reserved + 7
          };
        }
        return p;
      }));

      // Resolve matching exception
      setExceptions(prev => prev.map(e => {
        if (e.id === 'EXC-101' || e.orderId === orderId) {
          return {
            ...e,
            status: 'RESOLVED',
            resolution: 'Allocated 7 available units to protect VIP order; created backorder for 3 units.',
            resolvedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            resolvedBy: currentRole
          };
        }
        return e;
      }));

      logAudit(
        'Approved Partial Allocation',
        'ORD-1048 Shortage Mitigation',
        'Protected VIP order fulfillment by reserving 7 units and creating backorder for 3 units.',
        'SLA breach risk decreased by 38%. Order unblocked into Picking.',
        'DECISION_APPROVED'
      );

      addToast({
        type: 'success',
        title: 'Decision Executed: ORD-1048 Allocated',
        message: '7 units reserved. Order progressed to Picking. SLA risk mitigated.'
      });
    } else if (decision.id === 'DEC-02' || decision.payload?.type === 'REASSIGN_PICKER') {
      // 2. Rebalance Zone B Pickers
      setZones(prev => prev.map(z => {
        if (z.id === 'Zone B') {
          return {
            ...z,
            activePickers: z.activePickers + 1,
            avgPickMinutes: 12.4,
            congestion: 'MEDIUM',
            capacityPct: 62
          };
        }
        if (z.id === 'Zone D') {
          return {
            ...z,
            activePickers: Math.max(1, z.activePickers - 1),
            capacityPct: 50
          };
        }
        return z;
      }));

      // Update employee
      setEmployees(prev => prev.map(emp => {
        if (emp.id === 'EMP-P07') {
          return {
            ...emp,
            assignedZoneOrStation: 'Zone B',
            status: 'ACTIVE'
          };
        }
        return emp;
      }));

      // Resolve exception
      setExceptions(prev => prev.map(e => {
        if (e.id === 'EXC-102' || e.zone === 'Zone B') {
          return {
            ...e,
            status: 'RESOLVED',
            resolution: 'Reassigned Liam O’Connor from Zone D to Zone B. Average pick cycle dropped from 19.4m to 12.4m.',
            resolvedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            resolvedBy: currentRole
          };
        }
        return e;
      }));

      logAudit(
        'Reassigned Picker to Zone B',
        'Zone B Bottleneck Resolution',
        'Shifted Liam O’Connor from Zone D to alleviate 94% queue congestion.',
        'Zone B average pick duration reduced by 7.0 minutes. Downstream orders unblocked.',
        'DECISION_APPROVED'
      );

      addToast({
        type: 'success',
        title: 'Picker Reassigned to Zone B',
        message: 'Zone B capacity rebalanced. Cycle time reduced to 12.4m.'
      });
    } else if (decision.id === 'DEC-03' || decision.payload?.type === 'REDIRECT_PACKING') {
      // 3. Balance Station P-03 to P-01
      setPackingStations(prev => prev.map(st => {
        if (st.id === 'P-03') {
          return {
            ...st,
            queuedOrders: 12,
            capacityPct: 85,
            status: 'OPTIMAL'
          };
        }
        if (st.id === 'P-01') {
          return {
            ...st,
            queuedOrders: 8,
            capacityPct: 70,
            status: 'OPTIMAL'
          };
        }
        return st;
      }));

      setExceptions(prev => prev.map(e => {
        if (e.id === 'EXC-103' || e.stationId === 'P-03') {
          return {
            ...e,
            status: 'RESOLVED',
            resolution: 'Redirected 5 orders from P-03 to P-01. Station P-03 returned to optimal 85% capacity.',
            resolvedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            resolvedBy: currentRole
          };
        }
        return e;
      }));

      logAudit(
        'Redirected Packing Orders',
        'Station P-03 Load Balancing',
        'Transferred 5 orders from Station P-03 to Station P-01.',
        'Packing queue bottleneck cleared. Prevented 38m downstream fulfillment delay.',
        'DECISION_APPROVED'
      );

      addToast({
        type: 'success',
        title: 'Packing Load Balanced',
        message: '5 orders redirected to Station P-01. Station P-03 normalized.'
      });
    } else if (decision.id === 'DEC-04' || decision.payload?.type === 'REPLACE_DAMAGED_QC') {
      // 4. QC Replacement
      const orderId = decision.payload.orderId || 'ORD-1092';
      setOrders(prev => prev.map(o => {
        if (o.id === orderId) {
          return {
            ...o,
            stage: 'DISPATCH',
            delayRisk: 'LOW',
            notes: 'Replacement units pulled from Bin D-04-11. Quality Inspection Passed.',
            stageTimestamps: {
              ...o.stageTimestamps,
              qualityPassed: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }
          };
        }
        return o;
      }));

      // Update damaged inventory count
      setProducts(prev => prev.map(p => {
        if (p.sku === 'SKU-402-MED') {
          return {
            ...p,
            available: Math.max(0, p.available - 2),
            damaged: p.damaged + 2
          };
        }
        return p;
      }));

      setExceptions(prev => prev.map(e => {
        if (e.id === 'EXC-104' || e.orderId === orderId) {
          return {
            ...e,
            status: 'RESOLVED',
            resolution: 'Allocated 2 replacement units from Bin D-04-11. Damaged stock quarantined.',
            resolvedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            resolvedBy: currentRole
          };
        }
        return e;
      }));

      logAudit(
        'Replaced Damaged QC Inventory',
        'ORD-1092 QC Replacement',
        'Allocated 2 replacement units from Reserve Bin D-04-11.',
        'Order cleared QC gate immediately for Cold Chain dispatch.',
        'DECISION_APPROVED'
      );

      addToast({
        type: 'success',
        title: 'QC Replacement Allocated',
        message: 'ORD-1092 passed quality gate and moved to Dispatch.'
      });
    } else if (decision.id === 'DEC-05' || decision.payload?.type === 'PRIORITY_DISPATCH') {
      // 5. Priority Dispatch
      const orderId = decision.payload.orderId || 'ORD-1082';
      setOrders(prev => prev.map(o => {
        if (o.id === orderId) {
          return {
            ...o,
            isPriorityDispatch: true,
            stage: 'COMPLETED',
            delayRisk: 'NONE',
            stageTimestamps: {
              ...o.stageTimestamps,
              dispatched: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }
          };
        }
        return o;
      }));

      setExceptions(prev => prev.map(e => {
        if (e.id === 'EXC-106' || e.orderId === orderId) {
          return {
            ...e,
            status: 'RESOLVED',
            resolution: 'Moved order to Priority Bay D-01 for immediate courier handoff.',
            resolvedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            resolvedBy: currentRole
          };
        }
        return e;
      }));

      logAudit(
        'Priority Dispatch Executed',
        'ORD-1082 Cold Chain Handover',
        'Transferred order to Priority Express Bay for courier departure.',
        'SLA guaranteed with 34 minutes remaining before dry-ice limit.',
        'DECISION_APPROVED'
      );

      addToast({
        type: 'success',
        title: 'Priority Dispatch Complete',
        message: 'ORD-1082 scanned and handed to DHL Express Courier.'
      });
    }

    // Mark decision accepted
    setDecisions(prev => prev.map(d => d.id === decisionId ? { ...d, status: 'ACCEPTED' } : d));
  }, [decisions, currentRole, logAudit, addToast]);

  // Override decision
  const overrideDecision = useCallback((decisionId: string, customReason: string) => {
    const decision = decisions.find(d => d.id === decisionId);
    if (!decision) return;

    setDecisions(prev => prev.map(d => d.id === decisionId ? { ...d, status: 'OVERRIDDEN' } : d));

    logAudit(
      'Manual Decision Override',
      decision.title,
      customReason || 'Operator chose alternative custom operational procedure.',
      'Manual override recorded. System rules updated with human feedback.',
      'DECISION_OVERRIDDEN'
    );

    addToast({
      type: 'warning',
      title: 'Recommendation Overridden',
      message: `Decision ${decision.id} overridden with custom operator instructions.`
    });
  }, [decisions, logAudit, addToast]);

  // Advance order stages
  const advanceOrderStage = useCallback((orderId: string, nextStage?: OrderStage): boolean => {
    const order = orders.find(o => o.id === orderId);
    if (!order) return false;

    const stagesOrder: OrderStage[] = [
      'CREATED',
      'PRIORITIZED',
      'INVENTORY_CHECKED',
      'ALLOCATED',
      'PICKING',
      'PACKING',
      'QUALITY_CHECK',
      'DISPATCH',
      'COMPLETED'
    ];

    const currentIndex = stagesOrder.indexOf(order.stage);
    let targetStage = nextStage;
    if (!targetStage) {
      if (currentIndex < stagesOrder.length - 1) {
        targetStage = stagesOrder[currentIndex + 1];
      } else {
        return false;
      }
    }

    // Validation Guard: cannot jump into Dispatch if QC has not passed
    if (targetStage === 'DISPATCH' && order.stage === 'PACKING') {
      addToast({
        type: 'error',
        title: 'Invalid Stage Transition',
        message: 'Order cannot enter Dispatch before Quality Check is complete.'
      });
      return false;
    }

    // Update order
    const timestampKey = targetStage === 'PICKING' ? 'pickingStarted'
      : targetStage === 'PACKING' ? 'packingStarted'
      : targetStage === 'QUALITY_CHECK' ? 'packingFinished'
      : targetStage === 'DISPATCH' ? 'qualityPassed'
      : targetStage === 'COMPLETED' ? 'dispatched' : undefined;

    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        return {
          ...o,
          stage: targetStage!,
          stageTimestamps: {
            ...o.stageTimestamps,
            ...(timestampKey ? { [timestampKey]: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) } : {})
          }
        };
      }
      return o;
    }));

    logAudit(
      `Advanced Order to ${targetStage}`,
      `Order ${orderId}`,
      `Operational workflow transitioned from ${order.stage} to ${targetStage}.`,
      `Order progress logged. Fulfillment queue updated.`,
      'STAGE_ADVANCED'
    );

    addToast({
      type: 'info',
      title: `Order ${orderId} Updated`,
      message: `Stage advanced to ${targetStage}.`
    });

    return true;
  }, [orders, logAudit, addToast]);

  // Reassign picker
  const reassignPicker = useCallback((fromZone: string, toZone: string, pickerId?: string) => {
    setZones(prev => prev.map(z => {
      if (z.id === toZone) {
        return { ...z, activePickers: z.activePickers + 1, congestion: 'MEDIUM', avgPickMinutes: Math.max(8, z.avgPickMinutes - 4) };
      }
      if (z.id === fromZone) {
        return { ...z, activePickers: Math.max(1, z.activePickers - 1) };
      }
      return z;
    }));

    if (pickerId) {
      setEmployees(prev => prev.map(e => e.id === pickerId ? { ...e, assignedZoneOrStation: toZone } : e));
    }

    logAudit(
      `Reassigned Picker from ${fromZone} to ${toZone}`,
      'Zone Picker Rebalance',
      'Operator adjusted picker capacity distribution.',
      `${toZone} pick capacity increased.`,
      'DECISION_APPROVED'
    );

    addToast({
      type: 'success',
      title: 'Picker Reassigned',
      message: `Transferred picker to ${toZone}.`
    });
  }, [logAudit, addToast]);

  // Redirect packing orders
  const redirectPackingOrders = useCallback((fromStationId: string, toStationId: string, count: number) => {
    setPackingStations(prev => prev.map(st => {
      if (st.id === fromStationId) {
        const newQueue = Math.max(0, st.queuedOrders - count);
        return {
          ...st,
          queuedOrders: newQueue,
          capacityPct: Math.round((newQueue / 14) * 100),
          status: newQueue > 14 ? 'OVERLOADED' : 'OPTIMAL'
        };
      }
      if (st.id === toStationId) {
        const newQueue = st.queuedOrders + count;
        return {
          ...st,
          queuedOrders: newQueue,
          capacityPct: Math.round((newQueue / 14) * 100)
        };
      }
      return st;
    }));

    logAudit(
      `Redirected ${count} orders from ${fromStationId} to ${toStationId}`,
      'Packing Station Balancing',
      'Load distribution adjusted to prevent station bottleneck.',
      `${fromStationId} load reduced by ${count} orders.`,
      'DECISION_APPROVED'
    );

    addToast({
      type: 'success',
      title: 'Orders Redirected',
      message: `${count} orders moved to ${toStationId}.`
    });
  }, [logAudit, addToast]);

  // Resolve exception
  const resolveException = useCallback((exceptionId: string, resolutionText: string) => {
    setExceptions(prev => prev.map(e => {
      if (e.id === exceptionId) {
        return {
          ...e,
          status: 'RESOLVED',
          resolution: resolutionText,
          resolvedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          resolvedBy: currentRole
        };
      }
      return e;
    }));

    addToast({
      type: 'success',
      title: 'Exception Resolved',
      message: `Exception ${exceptionId} marked as resolved.`
    });
  }, [currentRole, addToast]);

  // Adjust inventory
  const adjustInventory = useCallback((sku: string, newPhysicalCount: number, reason: string) => {
    setProducts(prev => prev.map(p => {
      if (p.sku === sku) {
        return {
          ...p,
          available: newPhysicalCount,
          physicalCount: newPhysicalCount,
          lastCountDate: new Date().toISOString().split('T')[0]
        };
      }
      return p;
    }));

    // Resolve matching exception
    setExceptions(prev => prev.map(e => {
      if (e.sku === sku && e.type === 'COUNT_DISCREPANCY') {
        return {
          ...e,
          status: 'RESOLVED',
          resolution: `Adjusted inventory to ${newPhysicalCount} units. Reason: ${reason}`,
          resolvedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          resolvedBy: currentRole
        };
      }
      return e;
    }));

    logAudit(
      `Adjusted Inventory for ${sku}`,
      'Physical Inventory Reconciliation',
      reason,
      `Inventory count calibrated to ${newPhysicalCount} units.`,
      'INVENTORY_ADJUSTED'
    );

    addToast({
      type: 'success',
      title: 'Inventory Count Reconciled',
      message: `${sku} stock adjusted to ${newPhysicalCount} units.`
    });
  }, [currentRole, logAudit, addToast]);

  // Replenish product
  const replenishProduct = useCallback((sku: string, quantity: number) => {
    setProducts(prev => prev.map(p => {
      if (p.sku === sku) {
        return {
          ...p,
          incoming: p.incoming + quantity,
          status: 'REPLENISHING'
        };
      }
      return p;
    }));

    logAudit(
      `Created Replenishment PO for ${sku}`,
      'Automated Inventory Replenishment',
      `Stockout risk mitigation: ordered ${quantity} units.`,
      `Incoming inventory updated (+${quantity} units).`,
      'DECISION_APPROVED'
    );

    addToast({
      type: 'success',
      title: 'Replenishment PO Generated',
      message: `Purchase Order for ${quantity} units of ${sku} placed with supplier.`
    });
  }, [logAudit, addToast]);

  // Flag Quality Issue
  const flagQualityIssue = useCallback((orderId: string, issueType: string, notes: string) => {
    const newExc: ExceptionItem = {
      id: 'EXC-' + Math.floor(200 + Math.random() * 800),
      title: `Quality Issue: ${issueType} on ${orderId}`,
      type: issueType === 'Damaged Item' ? 'DAMAGED_ITEM' : 'QUANTITY_MISMATCH',
      severity: 'CRITICAL',
      status: 'ACTION_REQUIRED',
      orderId,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      whatHappened: `Quality inspector flagged issue (${issueType}): ${notes}`,
      impact: `Order ${orderId} halted at Quality Gate until replacement or verification is completed.`,
      recommendation: 'Pull replacement stock from reserve location or trigger supervisor inspection.',
      whyReason: 'Prevents non-compliant goods from leaving the warehouse.'
    };

    setExceptions(prev => [newExc, ...prev]);

    logAudit(
      `Quality Non-Conformance Flagged on ${orderId}`,
      'QC Gate Failure',
      notes,
      `Exception ${newExc.id} created and dispatched to supervisor queue.`,
      'STAGE_ADVANCED'
    );

    addToast({
      type: 'warning',
      title: 'Quality Issue Flagged',
      message: `Order ${orderId} held at QC. Exception ${newExc.id} created.`
    });
  }, [logAudit, addToast]);

  // Dispatch order
  const dispatchOrder = useCallback((orderId: string, isPriority = false) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        return {
          ...o,
          stage: 'COMPLETED',
          isPriorityDispatch: isPriority,
          delayRisk: 'NONE',
          stageTimestamps: {
            ...o.stageTimestamps,
            dispatched: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        };
      }
      return o;
    }));

    addToast({
      type: 'success',
      title: `Order ${orderId} Dispatched`,
      message: `Shipped with carrier manifest. Status updated to COMPLETED.`
    });
  }, [addToast]);

  // Run Full Demo Scenario: multi-step dynamic execution
  const runFullDemoScenario = useCallback(() => {
    if (isDemoRunning) return;
    setIsDemoRunning(true);
    setDemoStep(1);
    setDemoProgressMessage('Step 1/6: Detecting urgent operational risks...');

    setTimeout(() => {
      setDemoStep(2);
      setDemoProgressMessage('Step 2/6: Resolving ORD-1048 Critical Shortage...');
      acceptDecision('DEC-01');
    }, 1800);

    setTimeout(() => {
      setDemoStep(3);
      setDemoProgressMessage('Step 3/6: Rebalancing Zone B Picking Bottleneck...');
      acceptDecision('DEC-02');
    }, 3600);

    setTimeout(() => {
      setDemoStep(4);
      setDemoProgressMessage('Step 4/6: Balancing Overloaded Packing Station P-03...');
      acceptDecision('DEC-03');
    }, 5400);

    setTimeout(() => {
      setDemoStep(5);
      setDemoProgressMessage('Step 5/6: Resolving Cold-Chain QC Damaged Sensor...');
      acceptDecision('DEC-04');
    }, 7200);

    setTimeout(() => {
      setDemoStep(6);
      setDemoProgressMessage('Step 6/6: Expediting Priority Cold Chain Dispatch...');
      acceptDecision('DEC-05');
    }, 9000);

    setTimeout(() => {
      setIsDemoRunning(false);
      setDemoStep(0);
      setDemoProgressMessage('');
      addToast({
        type: 'success',
        title: 'Full Warehouse Scenario Complete!',
        message: 'All 5 major operational bottlenecks successfully resolved. Warehouse health restored to OPERATIONAL.'
      });
    }, 10800);
  }, [isDemoRunning, acceptDecision, addToast]);

  // Reset to initial clean state
  const resetToInitialState = useCallback(() => {
    setProducts(INITIAL_PRODUCTS);
    setOrders(INITIAL_ORDERS);
    setEmployees(INITIAL_EMPLOYEES);
    setZones(INITIAL_ZONES);
    setPackingStations(INITIAL_PACKING_STATIONS);
    setExceptions(INITIAL_EXCEPTIONS);
    setDecisions(INITIAL_DECISIONS);
    setAuditEvents(INITIAL_AUDIT_EVENTS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setIsDemoRunning(false);
    setDemoStep(0);
    setDemoProgressMessage('');

    localStorage.removeItem(STORAGE_KEY + '_products');
    localStorage.removeItem(STORAGE_KEY + '_orders');
    localStorage.removeItem(STORAGE_KEY + '_employees');
    localStorage.removeItem(STORAGE_KEY + '_zones');
    localStorage.removeItem(STORAGE_KEY + '_packingStations');
    localStorage.removeItem(STORAGE_KEY + '_exceptions');
    localStorage.removeItem(STORAGE_KEY + '_decisions');
    localStorage.removeItem(STORAGE_KEY + '_auditEvents');
    localStorage.removeItem(STORAGE_KEY + '_notifications');

    addToast({
      type: 'info',
      title: 'Demo State Reset',
      message: 'Warehouse state restored to initial operational baseline.'
    });
  }, [addToast]);

  // Compute live metrics dynamically
  const openExceptionsCount = exceptions.filter(e => e.status !== 'RESOLVED').length;
  const criticalExceptionsCount = exceptions.filter(e => e.status !== 'RESOLVED' && e.severity === 'CRITICAL').length;
  const ordersAtRisk = orders.filter(o => o.delayRisk === 'HIGH' || o.delayRisk === 'CRITICAL').length;

  let warehouseStatus: 'OPERATIONAL' | 'AT_RISK' | 'CRITICAL' = 'OPERATIONAL';
  if (criticalExceptionsCount > 0 || ordersAtRisk >= 4) {
    warehouseStatus = 'CRITICAL';
  } else if (openExceptionsCount > 1 || ordersAtRisk > 0) {
    warehouseStatus = 'AT_RISK';
  }

  const currentBottleneck = detectBottlenecks(orders, zones, packingStations);

  const metrics = {
    ordersToday: orders.length + 18,
    ordersAtRisk,
    slaSuccessPct: Number((98.5 - ordersAtRisk * 1.8).toFixed(1)),
    inventoryAccuracyPct: exceptions.some(e => e.type === 'COUNT_DISCREPANCY' && e.status !== 'RESOLVED') ? 97.4 : 99.8,
    openExceptionsCount,
    status: warehouseStatus,
    currentBottleneck
  };

  return (
    <WarehouseContext.Provider
      value={{
        products,
        orders,
        employees,
        zones,
        packingStations,
        exceptions,
        decisions,
        auditEvents,
        notifications,
        currentRole,
        activeTab,
        commandPaletteOpen,
        selectedOrderId,
        toasts,
        isDemoRunning,
        demoStep,
        demoProgressMessage,
        metrics,
        setActiveTab,
        setCurrentRole,
        setCommandPaletteOpen,
        setSelectedOrderId,
        acceptDecision,
        overrideDecision,
        advanceOrderStage,
        reassignPicker,
        redirectPackingOrders,
        resolveException,
        adjustInventory,
        replenishProduct,
        flagQualityIssue,
        dispatchOrder,
        runFullDemoScenario,
        resetToInitialState,
        addToast,
        dismissToast,
        markNotificationRead,
        clearAllNotifications
      }}
    >
      {children}
    </WarehouseContext.Provider>
  );
};

export const useWarehouse = () => {
  const context = useContext(WarehouseContext);
  if (!context) {
    throw new Error('useWarehouse must be used within a WarehouseProvider');
  }
  return context;
};
