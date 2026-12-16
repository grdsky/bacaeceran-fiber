// BacaEceran Fiber adapter.
// DEMO MODE (default): simulates a Fiber payment channel locally so the full
// pay-to-unlock flow is testable with zero setup. No real CKB moves.
// REAL MODE: wire @nervosnetwork/fiber-js (browser WASM node) per official docs
// https://www.fiber.world/docs/quick-start/run-a-node/fiberjs
//   npm install @nervosnetwork/fiber-js@0.10.1
//   const fiber = new Fiber(); await fiber.start({...testnet config...});
//   creator: const inv = await fiber.newInvoice({amount, currency, payment_preimage});
//   reader:  await fiber.sendPayment({invoice: inv.invoice_address});
// The unlock below must then wait for payment status Success before revealing.
window.FiberAdapter = (() => {
  let balance = 50, earnings = 0, sales = 0;
  const receipts = [];
  async function pay({ articleId, priceCKB, creator }) {
    if (priceCKB > balance) throw new Error('insufficient channel balance');
    balance = +(balance - priceCKB).toFixed(8);
    earnings = +(earnings + priceCKB).toFixed(8); sales++;
    const preimage = [...crypto.getRandomValues(new Uint8Array(16))]
      .map(b => b.toString(16).padStart(2, '0')).join('');
    const receipt = { articleId, priceCKB, creator, preimage,
      settledAt: new Date().toISOString(), mode: 'demo-simulated-channel' };
    receipts.push(receipt); return receipt;
  }
  return { pay, state: () => ({ balance, earnings, sales, receipts }) };
})();
