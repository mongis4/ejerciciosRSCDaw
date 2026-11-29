export class PaymentService {
  pay(studentId, amount) {
    console.log(`Pago de ${amount} € realizado por ${studentId}`);
    return { success: true, transactionId: `TX-${Date.now()}` };
  }
  refund(transactionId) {
    console.log(`Devolución de ${transactionId}`);
  }
}
