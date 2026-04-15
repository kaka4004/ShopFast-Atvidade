const {
  validateOrderWithCoupon
} = require('../src/domain/order/validateOrderWithCoupon');

describe('validateOrderWithCoupon', () => {
  test('deve aprovar pedido quando pagamento estiver autorizado, saldo for suficiente e cupom for válido', () => {
    const result = validateOrderWithCoupon({
      orderAmount: 1000,
      couponCode: 'BLACK50',
      couponDiscountPercentage: 50,
      paymentAuthorized: true,
      availableBalance: 1000
    });

    expect(result.approved).toBe(true);
    expect(result.finalAmount).toBe(500);
  });

  test('deve bloquear pedido quando pagamento não estiver autorizado', () => {
    const result = validateOrderWithCoupon({
      orderAmount: 1000,
      couponCode: 'BLACK50',
      couponDiscountPercentage: 50,
      paymentAuthorized: false,
      availableBalance: 1000
    });

    expect(result.approved).toBe(false);
    expect(result.reason).toBe('Pagamento não autorizado.');
  });

  test('deve bloquear pedido quando saldo for insuficiente', () => {
    const result = validateOrderWithCoupon({
      orderAmount: 1000,
      couponCode: 'BLACK50',
      couponDiscountPercentage: 50,
      paymentAuthorized: true,
      availableBalance: 100
    });

    expect(result.approved).toBe(false);
    expect(result.reason).toBe('Saldo insuficiente para concluir a compra.');
  });

  test('deve bloquear pedido quando cupom for inválido', () => {
    const result = validateOrderWithCoupon({
      orderAmount: 1000,
      couponCode: 'INVALIDO',
      couponDiscountPercentage: 50,
      paymentAuthorized: true,
      availableBalance: 1000
    });

    expect(result.approved).toBe(false);
    expect(result.reason).toBe('Cupom inválido.');
  });
});