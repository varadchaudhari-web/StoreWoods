export type UserRole =
  | "business_owner"
  | "store_manager"
  | "warehouse_manager"
  | "sales_executive"
  | "supplier"
  | "accountant"
  | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  mobile: string;
  role: UserRole;
  avatar?: string;
  companyId: string;
  branchId?: string;
  isActive: boolean;
  createdAt: string;
  lastLogin?: string;
}

export interface Company {
  id: string;
  name: string;
  logo?: string;
  gstin: string;
  pan: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  email: string;
  website?: string;
  industry: string;
  subscription: "starter" | "professional" | "enterprise";
  createdAt: string;
}

export interface Branch {
  id: string;
  companyId: string;
  name: string;
  code: string;
  address: string;
  city: string;
  state: string;
  managerId?: string;
  isActive: boolean;
  createdAt: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  description: string;
  category: string;
  brand: string;
  unit: string;
  costPrice: number;
  sellingPrice: number;
  mrp: number;
  gstRate: number;
  hsnCode: string;
  images: string[];
  variants?: ProductVariant[];
  barcode?: string;
  minStockLevel: number;
  maxStockLevel: number;
  reorderPoint: number;
  isActive: boolean;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ProductVariant {
  id: string;
  productId: string;
  name: string;
  sku: string;
  attributes: Record<string, string>;
  costPrice: number;
  sellingPrice: number;
  stock: number;
}

export interface InventoryItem {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  warehouseId: string;
  warehouseName: string;
  rackId?: string;
  quantity: number;
  reservedQuantity: number;
  availableQuantity: number;
  batchNumber?: string;
  expiryDate?: string;
  serialNumbers?: string[];
  lastUpdated: string;
}

export interface Warehouse {
  id: string;
  companyId: string;
  name: string;
  code: string;
  address: string;
  city: string;
  state: string;
  managerId?: string;
  totalCapacity: number;
  usedCapacity: number;
  racks: Rack[];
  isActive: boolean;
  createdAt: string;
}

export interface Rack {
  id: string;
  warehouseId: string;
  code: string;
  row: string;
  column: number;
  capacity: number;
  used: number;
  zone: string;
}

export interface Supplier {
  id: string;
  companyId: string;
  name: string;
  code: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  gstin: string;
  pan: string;
  paymentTerms: string;
  creditLimit: number;
  outstandingBalance: number;
  rating: number;
  isActive: boolean;
  products: string[];
  createdAt: string;
}

export interface PurchaseOrder {
  id: string;
  poNumber: string;
  companyId: string;
  supplierId: string;
  supplierName: string;
  branchId?: string;
  warehouseId: string;
  warehouseName: string;
  status: "draft" | "pending_approval" | "approved" | "sent" | "partial" | "received" | "cancelled";
  items: POItem[];
  subtotal: number;
  discountAmount?: number;
  taxAmount: number;
  shippingCharges?: number;
  total: number;
  paymentTerms?: string;
  expectedDelivery: string;
  deliveryDate?: string;
  deliveryAddress: string;
  notes?: string;
  approvedBy?: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface POItem {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  orderedQty: number;
  receivedQty: number;
  unitPrice: number;
  discountPercent?: number;
  gstRate: number;
  taxAmount: number;
  total: number;
}

export interface GRN {
  id: string;
  grnNumber: string;
  poId: string;
  poNumber: string;
  supplierId: string;
  supplierName: string;
  warehouseId: string;
  warehouseName: string;
  status: "draft" | "verified" | "completed";
  items: GRNItem[];
  receivedBy: string;
  receivedAt: string;
  notes?: string;
}

export interface GRNItem {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  orderedQty: number;
  receivedQty: number;
  condition: "good" | "damaged" | "expired";
  batchNumber?: string;
  expiryDate?: string;
}

export interface Customer {
  id: string;
  companyId: string;
  name: string;
  code: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  gstin?: string;
  pan?: string;
  customerType: "retail" | "wholesale" | "enterprise";
  creditLimit: number;
  outstandingBalance: number;
  loyaltyPoints: number;
  totalOrders: number;
  totalSpend: number;
  lastOrderDate?: string;
  segment: string;
  isActive: boolean;
  createdAt: string;
}

export interface SalesOrder {
  id: string;
  orderNumber: string;
  companyId: string;
  customerId: string;
  customerName: string;
  branchId: string;
  warehouseId: string;
  status: "quotation" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled" | "returned";
  items: SOItem[];
  subtotal: number;
  discountAmount: number;
  taxAmount: number;
  shippingCharges: number;
  total: number;
  paymentStatus: "pending" | "partial" | "paid" | "refunded";
  paymentMethod?: string;
  deliveryAddress: string;
  notes?: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface SOItem {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  discountPercent: number;
  gstRate: number;
  taxAmount: number;
  total: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  type: "sales" | "purchase" | "credit_note" | "debit_note";
  companyId: string;
  partyId: string;
  partyName: string;
  partyGstin?: string;
  referenceId: string;
  items: InvoiceItem[];
  subtotal: number;
  discountAmount: number;
  taxableAmount: number;
  cgst: number;
  sgst: number;
  igst: number;
  totalTax: number;
  total: number;
  status: "draft" | "sent" | "paid" | "overdue" | "cancelled";
  dueDate: string;
  paidAmount: number;
  paidDate?: string;
  notes?: string;
  createdAt: string;
}

export interface InvoiceItem {
  id: string;
  productName: string;
  hsnCode: string;
  quantity: number;
  unitPrice: number;
  discountPercent: number;
  taxableAmount: number;
  gstRate: number;
  cgst: number;
  sgst: number;
  igst: number;
  total: number;
}

export interface Shipment {
  id: string;
  shipmentNumber: string;
  orderId: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  origin: string;
  destination: string;
  carrier: string;
  trackingNumber: string;
  status: "pending" | "picked_up" | "in_transit" | "out_for_delivery" | "delivered" | "returned";
  estimatedDelivery: string;
  actualDelivery?: string;
  weight: number;
  dimensions?: string;
  createdAt: string;
  events: ShipmentEvent[];
}

export interface ShipmentEvent {
  timestamp: string;
  location: string;
  status: string;
  description: string;
}

export interface StockTransfer {
  id: string;
  transferNumber: string;
  fromWarehouseId: string;
  fromWarehouseName: string;
  toWarehouseId: string;
  toWarehouseName: string;
  status: "draft" | "pending" | "in_transit" | "received" | "cancelled";
  items: TransferItem[];
  requestedBy: string;
  approvedBy?: string;
  createdAt: string;
  completedAt?: string;
}

export interface TransferItem {
  productId: string;
  productName: string;
  sku: string;
  requestedQty: number;
  shippedQty: number;
  receivedQty: number;
}

export interface FinanceRecord {
  id: string;
  type: "income" | "expense";
  category: string;
  description: string;
  amount: number;
  date: string;
  referenceId?: string;
  paymentMethod: string;
  status: "pending" | "completed" | "cancelled";
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  module: string;
  resourceId: string;
  resourceType: string;
  changes?: Record<string, unknown>;
  ipAddress: string;
  timestamp: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: "info" | "warning" | "success" | "error";
  isRead: boolean;
  createdAt: string;
  link?: string;
}
