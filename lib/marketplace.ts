export type Role = "Customer" | "Store owner" | "Admin";
export type Fulfillment = "Pickup" | "Reservation" | "Delivery";
export type OrderStatus = "New" | "Preparing" | "Ready for pickup" | "Completed" | "Cancelled";

export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  storeId: string;
  emoji: string;
  imageUrl?: string;
  description: string;
  stock: number;
};

export type Store = {
  id: string;
  name: string;
  category: string;
  neighborhood: string;
  emoji: string;
  accent: string;
  rating: number;
  approved: boolean;
  ownerName?: string;
  idType?: "Valid ID" | "Barangay ID" | "PhilSys ID" | "Driver's License";
  idNumber?: string;
  permitUrl?: string;
  registeredByAdmin?: boolean;
};

export type OrderItem = { productId: string; name: string; quantity: number; price: number };
export type Order = {
  id: string;
  storeId: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  fulfillment: Fulfillment;
  paymentMethod?: "COD";
  inventoryDeducted?: boolean;
  customer: string;
  createdAt: string;
};

export type CheckoutInput = {
  customerId: string;
  customerName: string;
  items: { productId: string; quantity: number }[];
  fulfillment: Fulfillment;
  checkoutGroupId: string;
};

export type StoreApplicationInput = Pick<Store, "name" | "category" | "neighborhood">;

export interface MarketplaceRepository {
  listStores(): Promise<Store[]>;
  listProducts(storeId?: string): Promise<Product[]>;
  listCustomerOrders(customerId: string): Promise<Order[]>;
  listStoreOrders(storeId: string): Promise<Order[]>;
  createStoreOrders(input: CheckoutInput): Promise<Order[]>;
  updateOrderStatus(orderId: string, status: OrderStatus): Promise<void>;
  saveProduct(storeId: string, product: Omit<Product, "id" | "storeId"> & { id?: string }): Promise<Product>;
  setStoreFulfillment(storeId: string, options: Fulfillment[]): Promise<void>;
  setStoreApproval(storeId: string, approved: boolean): Promise<void>;
}

export type DemoData = {
  products: Product[];
  orders: Order[];
  stores: Store[];
  cart: Record<string, number>;
  fulfillment: Fulfillment;
  fulfillmentOptions: Fulfillment[];
};
