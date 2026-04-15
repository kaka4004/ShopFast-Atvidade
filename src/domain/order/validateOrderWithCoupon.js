function validateOrderWithCoupon({
  orderAmount,
  couponCode,
  couponDiscountPercentage,
  paymentAuthorized,
  availableBalance
}) {
  const BLACK_FRIDAY_COUPON = 'BLACK50';

  if (!paymentAuthorized) {
    return {
      approved: false,
      reason: 'Pagamento não autorizado.'
    };
  }

  if (availableBalance < orderAmount) {
    return {
      approved: false,
      reason: 'Saldo insuficiente para concluir a compra.'
    };
  }

  if (couponCode !== BLACK_FRIDAY_COUPON) {
    return {
      approved: false,
      reason: 'Cupom inválido.'
    };
  }

  const discountAmount = orderAmount * (couponDiscountPercentage / 100);
  const finalAmount = orderAmount - discountAmount;

  return {
    approved: true,
    reason: 'Pedido aprovado com desconto aplicado.',
    originalAmount: orderAmount,
    discountAmount,
    finalAmount
  };
}

module.exports = {
  validateOrderWithCoupon
};