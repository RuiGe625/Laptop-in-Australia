// Stripe webhook starting point. Add signature verification and database writes before production launch.
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  // For production: verify Stripe-Signature with STRIPE_WEBHOOK_SECRET, then persist the paid order in your DB.
  console.log('Stripe webhook received', req.body?.type || 'unknown event');
  return res.status(200).json({ received: true });
}
