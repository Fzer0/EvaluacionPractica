export interface Order {
  id: number;
  product: string;
  quantity: number;
  status: string;
}

export interface CreateOrderRequest {
  product: string;
  quantity: number;
  status: string;
}
