import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  User, Product, InventoryItem, SalesOrder, PurchaseOrder,
  Customer, Supplier, Invoice, Shipment, StockTransfer,
  FinanceRecord, Notification, Warehouse, GRN
} from "@/types";
import {
  MOCK_USERS, MOCK_PRODUCTS, MOCK_INVENTORY, MOCK_SALES_ORDERS,
  MOCK_PURCHASE_ORDERS, MOCK_CUSTOMERS, MOCK_SUPPLIERS, MOCK_INVOICES,
  MOCK_SHIPMENTS, MOCK_STOCK_TRANSFERS, MOCK_FINANCE, MOCK_WAREHOUSES, MOCK_GRNS
} from "@/constants/mockData";
import { generateId, generateOrderNumber } from "@/lib/utils";

interface AuthState {
  currentUser: User | null;
  isAuthenticated: boolean;
  otpSent: boolean;
  otpVerified: boolean;
  pendingEmail: string;
}

interface AppStore extends AuthState {
  // Data
  products: Product[];
  inventory: InventoryItem[];
  salesOrders: SalesOrder[];
  purchaseOrders: PurchaseOrder[];
  customers: Customer[];
  suppliers: Supplier[];
  invoices: Invoice[];
  shipments: Shipment[];
  stockTransfers: StockTransfer[];
  financeRecords: FinanceRecord[];
  warehouses: Warehouse[];
  grns: GRN[];
  users: User[];
  notifications: Notification[];

  // Auth Actions
  login: (email: string, password: string) => { success: boolean; user?: User; error?: string };
  loginWithMobile: (mobile: string, otp: string) => { success: boolean; user?: User; error?: string };
  sendOTP: (mobile: string) => boolean;
  signup: (data: { name: string; email: string; mobile: string; role: User["role"]; password: string }) => { success: boolean; error?: string };
  logout: () => void;
  setCurrentUser: (user: User) => void;

  // Product Actions
  addProduct: (product: Omit<Product, "id" | "createdAt" | "updatedAt">) => Product;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;

  // Inventory Actions
  adjustStock: (inventoryId: string, adjustment: number, reason: string) => void;
  createStockTransfer: (transfer: Omit<StockTransfer, "id" | "transferNumber" | "createdAt">) => StockTransfer;
  receiveTransfer: (transferId: string) => void;

  // Sales Actions
  createSalesOrder: (order: Omit<SalesOrder, "id" | "orderNumber" | "createdAt" | "updatedAt">) => SalesOrder;
  updateSalesOrderStatus: (id: string, status: SalesOrder["status"]) => void;
  updatePaymentStatus: (orderId: string, status: SalesOrder["paymentStatus"], amount?: number) => void;

  // Purchase Actions
  createPurchaseOrder: (po: Omit<PurchaseOrder, "id" | "poNumber" | "createdAt" | "updatedAt">) => PurchaseOrder;
  updatePOStatus: (id: string, status: PurchaseOrder["status"]) => void;
  receiveGRN: (grn: Omit<GRN, "id" | "grnNumber">) => GRN;

  // Customer Actions
  addCustomer: (customer: Omit<Customer, "id" | "createdAt">) => Customer;
  updateCustomer: (id: string, updates: Partial<Customer>) => void;

  // Supplier Actions
  addSupplier: (supplier: Omit<Supplier, "id" | "createdAt">) => Supplier;
  updateSupplier: (id: string, updates: Partial<Supplier>) => void;

  // User Management Actions
  addUser: (user: Omit<User, "id" | "createdAt">) => User;
  updateUser: (id: string, updates: Partial<User>) => void;
  toggleUserActive: (id: string) => void;

  // Finance Actions
  addFinanceRecord: (record: Omit<FinanceRecord, "id">) => void;

  // Notification Actions
  addNotification: (notification: Omit<Notification, "id" | "createdAt">) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
}

const INITIAL_NOTIFICATIONS: Notification[] = [
  { id: "notif_001", userId: "usr_001", title: "Low Stock Alert", message: "LG Refrigerator stock below reorder point", type: "warning", isRead: false, createdAt: "2026-05-26T09:00:00" },
  { id: "notif_002", userId: "usr_001", title: "PO Approved", message: "Purchase Order PO2605001 has been approved", type: "success", isRead: false, createdAt: "2026-05-26T08:30:00" },
  { id: "notif_003", userId: "usr_001", title: "Invoice Overdue", message: "Invoice INV-2605-002 is due in 3 days", type: "info", isRead: true, createdAt: "2026-05-25T10:00:00" },
  { id: "notif_004", userId: "usr_001", title: "Shipment Delivered", message: "Order SO2605001 delivered to Global Tech Solutions", type: "success", isRead: true, createdAt: "2026-05-22T15:30:00" },
];

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      // Initial state
      currentUser: null,
      isAuthenticated: false,
      otpSent: false,
      otpVerified: false,
      pendingEmail: "",
      products: MOCK_PRODUCTS,
      inventory: MOCK_INVENTORY,
      salesOrders: MOCK_SALES_ORDERS,
      purchaseOrders: MOCK_PURCHASE_ORDERS,
      customers: MOCK_CUSTOMERS,
      suppliers: MOCK_SUPPLIERS,
      invoices: MOCK_INVOICES,
      shipments: MOCK_SHIPMENTS,
      stockTransfers: MOCK_STOCK_TRANSFERS,
      financeRecords: MOCK_FINANCE,
      warehouses: MOCK_WAREHOUSES,
      grns: MOCK_GRNS,
      users: MOCK_USERS,
      notifications: INITIAL_NOTIFICATIONS,

      // Auth Actions
      login: (email, password) => {
        const { users } = get();
        const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
        if (!user) return { success: false, error: "No account found with this email address." };
        if (!user.isActive) return { success: false, error: "Your account has been deactivated. Please contact admin." };
        // Simulated password check (any password works in demo)
        if (password.length < 6) return { success: false, error: "Invalid credentials. Please try again." };
        const updatedUser = { ...user, lastLogin: new Date().toISOString() };
        set({ currentUser: updatedUser, isAuthenticated: true });
        return { success: true, user: updatedUser };
      },

      loginWithMobile: (mobile, otp) => {
        const { users } = get();
        const user = users.find((u) => u.mobile === mobile);
        if (!user) return { success: false, error: "No account found with this mobile number." };
        if (!user.isActive) return { success: false, error: "Your account has been deactivated." };
        if (otp !== "123456") return { success: false, error: "Invalid OTP. Please try again." };
        const updatedUser = { ...user, lastLogin: new Date().toISOString() };
        set({ currentUser: updatedUser, isAuthenticated: true, otpVerified: true });
        return { success: true, user: updatedUser };
      },

      sendOTP: (mobile) => {
        const { users } = get();
        const user = users.find((u) => u.mobile === mobile);
        if (user) {
          set({ otpSent: true, pendingEmail: mobile });
          return true;
        }
        return false;
      },

      signup: (data) => {
        const { users } = get();
        if (users.find((u) => u.email.toLowerCase() === data.email.toLowerCase())) {
          return { success: false, error: "An account with this email already exists." };
        }
        const newUser: User = {
          id: generateId("usr"),
          name: data.name,
          email: data.email,
          mobile: data.mobile,
          role: data.role,
          companyId: "cmp_001",
          isActive: true,
          createdAt: new Date().toISOString(),
          lastLogin: new Date().toISOString(),
        };
        set((state) => ({
          users: [...state.users, newUser],
          currentUser: newUser,
          isAuthenticated: true,
        }));
        return { success: true };
      },

      logout: () => {
        set({ currentUser: null, isAuthenticated: false, otpSent: false, otpVerified: false });
      },

      setCurrentUser: (user) => set({ currentUser: user, isAuthenticated: true }),

      // Product Actions
      addProduct: (productData) => {
        const newProduct: Product = {
          ...productData,
          id: generateId("prd"),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({ products: [...state.products, newProduct] }));
        return newProduct;
      },

      updateProduct: (id, updates) => {
        set((state) => ({
          products: state.products.map((p) =>
            p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
          ),
        }));
      },

      deleteProduct: (id) => {
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
        }));
      },

      // Inventory Actions
      adjustStock: (inventoryId, adjustment, _reason) => {
        set((state) => ({
          inventory: state.inventory.map((item) => {
            if (item.id === inventoryId) {
              const newQty = Math.max(0, item.quantity + adjustment);
              return {
                ...item,
                quantity: newQty,
                availableQuantity: Math.max(0, newQty - item.reservedQuantity),
                lastUpdated: new Date().toISOString().split("T")[0],
              };
            }
            return item;
          }),
        }));
      },

      createStockTransfer: (transferData) => {
        const newTransfer: StockTransfer = {
          ...transferData,
          id: generateId("st"),
          transferNumber: generateOrderNumber("TRF"),
          createdAt: new Date().toISOString(),
        };
        set((state) => ({ stockTransfers: [...state.stockTransfers, newTransfer] }));
        return newTransfer;
      },

      receiveTransfer: (transferId) => {
        const { stockTransfers, inventory } = get();
        const transfer = stockTransfers.find((t) => t.id === transferId);
        if (!transfer) return;

        const updatedInventory = [...inventory];
        transfer.items.forEach((item) => {
          const toInvIndex = updatedInventory.findIndex(
            (i) => i.productId === item.productId && i.warehouseId === transfer.toWarehouseId
          );
          if (toInvIndex >= 0) {
            updatedInventory[toInvIndex] = {
              ...updatedInventory[toInvIndex],
              quantity: updatedInventory[toInvIndex].quantity + item.shippedQty,
              availableQuantity: updatedInventory[toInvIndex].availableQuantity + item.shippedQty,
            };
          }
          const fromInvIndex = updatedInventory.findIndex(
            (i) => i.productId === item.productId && i.warehouseId === transfer.fromWarehouseId
          );
          if (fromInvIndex >= 0) {
            updatedInventory[fromInvIndex] = {
              ...updatedInventory[fromInvIndex],
              quantity: Math.max(0, updatedInventory[fromInvIndex].quantity - item.shippedQty),
              availableQuantity: Math.max(0, updatedInventory[fromInvIndex].availableQuantity - item.shippedQty),
            };
          }
        });

        set((state) => ({
          stockTransfers: state.stockTransfers.map((t) =>
            t.id === transferId ? { ...t, status: "received", completedAt: new Date().toISOString() } : t
          ),
          inventory: updatedInventory,
        }));
      },

      // Sales Actions
      createSalesOrder: (orderData) => {
        const newOrder: SalesOrder = {
          ...orderData,
          id: generateId("so"),
          orderNumber: generateOrderNumber("SO"),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        // Reduce inventory
        const updatedInventory = [...get().inventory];
        orderData.items.forEach((item) => {
          const invIdx = updatedInventory.findIndex(
            (i) => i.productId === item.productId && i.warehouseId === orderData.warehouseId
          );
          if (invIdx >= 0) {
            updatedInventory[invIdx] = {
              ...updatedInventory[invIdx],
              reservedQuantity: updatedInventory[invIdx].reservedQuantity + item.quantity,
              availableQuantity: Math.max(0, updatedInventory[invIdx].availableQuantity - item.quantity),
            };
          }
        });
        set((state) => ({
          salesOrders: [...state.salesOrders, newOrder],
          inventory: updatedInventory,
        }));
        return newOrder;
      },

      updateSalesOrderStatus: (id, status) => {
        set((state) => ({
          salesOrders: state.salesOrders.map((o) =>
            o.id === id ? { ...o, status, updatedAt: new Date().toISOString() } : o
          ),
        }));
      },

      updatePaymentStatus: (orderId, status, amount) => {
        const order = get().salesOrders.find((o) => o.id === orderId);
        if (!order) return;

        set((state) => ({
          salesOrders: state.salesOrders.map((o) =>
            o.id === orderId ? { ...o, paymentStatus: status, updatedAt: new Date().toISOString() } : o
          ),
          invoices: state.invoices.map((inv) =>
            inv.referenceId === orderId
              ? {
                  ...inv,
                  status: status === "paid" ? "paid" : inv.status,
                  paidAmount: amount || inv.total,
                  paidDate: status === "paid" ? new Date().toISOString() : undefined,
                }
              : inv
          ),
        }));

        if (amount) {
          get().addFinanceRecord({
            type: "income",
            category: "Sales Revenue",
            description: `Payment received for ${order.orderNumber} - ${order.customerName}`,
            amount,
            date: new Date().toISOString().split("T")[0],
            referenceId: orderId,
            paymentMethod: order.paymentMethod || "bank_transfer",
            status: "completed",
          });
        }
      },

      // Purchase Actions
      createPurchaseOrder: (poData) => {
        const newPO: PurchaseOrder = {
          ...poData,
          id: generateId("po"),
          poNumber: generateOrderNumber("PO"),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({ purchaseOrders: [...state.purchaseOrders, newPO] }));
        return newPO;
      },

      updatePOStatus: (id, status) => {
        set((state) => ({
          purchaseOrders: state.purchaseOrders.map((po) =>
            po.id === id ? { ...po, status, updatedAt: new Date().toISOString() } : po
          ),
        }));
      },

      receiveGRN: (grnData) => {
        const newGRN: GRN = {
          ...grnData,
          id: generateId("grn"),
          grnNumber: generateOrderNumber("GRN"),
        };
        // Update inventory
        const updatedInventory = [...get().inventory];
        grnData.items.forEach((item) => {
          const invIdx = updatedInventory.findIndex(
            (i) => i.productId === item.productId && i.warehouseId === grnData.warehouseId
          );
          if (invIdx >= 0) {
            updatedInventory[invIdx] = {
              ...updatedInventory[invIdx],
              quantity: updatedInventory[invIdx].quantity + item.receivedQty,
              availableQuantity: updatedInventory[invIdx].availableQuantity + item.receivedQty,
              lastUpdated: new Date().toISOString().split("T")[0],
            };
          }
        });
        set((state) => ({
          grns: [...state.grns, newGRN],
          inventory: updatedInventory,
        }));
        return newGRN;
      },

      // Customer Actions
      addCustomer: (customerData) => {
        const newCustomer: Customer = {
          ...customerData,
          id: generateId("cust"),
          createdAt: new Date().toISOString(),
        };
        set((state) => ({ customers: [...state.customers, newCustomer] }));
        return newCustomer;
      },

      updateCustomer: (id, updates) => {
        set((state) => ({
          customers: state.customers.map((c) => (c.id === id ? { ...c, ...updates } : c)),
        }));
      },

      // Supplier Actions
      addSupplier: (supplierData) => {
        const newSupplier: Supplier = {
          ...supplierData,
          id: generateId("sup"),
          createdAt: new Date().toISOString(),
        };
        set((state) => ({ suppliers: [...state.suppliers, newSupplier] }));
        return newSupplier;
      },

      updateSupplier: (id, updates) => {
        set((state) => ({
          suppliers: state.suppliers.map((s) => (s.id === id ? { ...s, ...updates } : s)),
        }));
      },

      // User Management
      addUser: (userData) => {
        const newUser: User = {
          ...userData,
          id: generateId("usr"),
          createdAt: new Date().toISOString(),
        };
        set((state) => ({ users: [...state.users, newUser] }));
        return newUser;
      },

      updateUser: (id, updates) => {
        set((state) => ({
          users: state.users.map((u) => (u.id === id ? { ...u, ...updates } : u)),
          currentUser: state.currentUser?.id === id ? { ...state.currentUser, ...updates } : state.currentUser,
        }));
      },

      toggleUserActive: (id) => {
        set((state) => ({
          users: state.users.map((u) =>
            u.id === id ? { ...u, isActive: !u.isActive } : u
          ),
        }));
      },

      // Finance
      addFinanceRecord: (record) => {
        const newRecord: FinanceRecord = { ...record, id: generateId("fin") };
        set((state) => ({ financeRecords: [...state.financeRecords, newRecord] }));
      },

      // Notifications
      addNotification: (notifData) => {
        const newNotif: Notification = {
          ...notifData,
          id: generateId("notif"),
          createdAt: new Date().toISOString(),
        };
        set((state) => ({ notifications: [newNotif, ...state.notifications] }));
      },

      markNotificationRead: (id) => {
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, isRead: true } : n
          ),
        }));
      },

      markAllNotificationsRead: () => {
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, isRead: true })),
        }));
      },
    }),
    {
      name: "storewoods-storage",
      partialize: (state) => ({
        currentUser: state.currentUser,
        isAuthenticated: state.isAuthenticated,
        products: state.products,
        inventory: state.inventory,
        salesOrders: state.salesOrders,
        purchaseOrders: state.purchaseOrders,
        customers: state.customers,
        suppliers: state.suppliers,
        invoices: state.invoices,
        shipments: state.shipments,
        stockTransfers: state.stockTransfers,
        financeRecords: state.financeRecords,
        users: state.users,
        notifications: state.notifications,
        warehouses: state.warehouses,
        grns: state.grns,
      }),
    }
  )
);
