import { CartItem, OrderSummary } from '../entities/CartItem';

export class CalculateOrderSummaryUseCase {
  private static readonly FIXED_SHIPPING = 35;

  execute(items: CartItem[]): OrderSummary {
    const subtotal = items.reduce(
      (acc, entry) => acc + entry.can.price * entry.quantity,
      0
    );
    const totalCans = items.reduce((acc, entry) => acc + entry.quantity, 0);
    const shippingFee = totalCans > 0 ? CalculateOrderSummaryUseCase.FIXED_SHIPPING : 0;

    return {
      subtotal,
      shippingFee,
      total: subtotal + shippingFee,
      totalCans,
    };
  }
}