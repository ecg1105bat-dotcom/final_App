import { MonsterCan } from './MonsterCan';

export interface CartItem {
  can: MonsterCan;
  quantity: number;
}

export interface OrderSummary {
  subtotal: number;
  shippingFee: number;
  total: number;
  totalCans: number;
}