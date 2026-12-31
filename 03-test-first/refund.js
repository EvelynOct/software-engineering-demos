// Somebody added the voucher rule without a test. The gate notices.
export function refund(price, paidWithVoucher) {
  if (paidWithVoucher) {
    return { voucher: price, money: 0 };
  }
  return { voucher: 0, money: price };
}
