// Vercel serverless function. Keep STRIPE_SECRET_KEY server-side only.
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  if (!process.env.STRIPE_SECRET_KEY) return res.status(503).json({ error: 'Stripe is not configured. Add STRIPE_SECRET_KEY in Vercel.' });
  try {
    const { items = [] } = req.body || {};
    if (!items.length) return res.status(400).json({ error: 'Cart is empty.' });
    const body = new URLSearchParams();
    body.set('mode', 'payment');
    body.set('success_url', `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/success.html?session_id={CHECKOUT_SESSION_ID}`);
    body.set('cancel_url', `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/`);
    body.set('shipping_address_collection[allowed_countries][0]', 'AU');
    body.set('metadata[store]', 'aus-notebooks');
    items.forEach((item, index) => {
      body.set(`line_items[${index}][price_data][currency]`, 'aud');
      body.set(`line_items[${index}][price_data][product_data][name]`, item.name);
      body.set(`line_items[${index}][price_data][unit_amount]`, String(Math.round(Number(item.price) * 100)));
      body.set(`line_items[${index}][quantity]`, String(Math.max(1, Number(item.quantity) || 1)));
    });
    const stripeResponse = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`, 'Content-Type': 'application/x-www-form-urlencoded' },
      body
    });
    const session = await stripeResponse.json();
    if (!stripeResponse.ok) return res.status(400).json({ error: session.error?.message || 'Stripe could not create the checkout session.' });
    return res.status(200).json({ url: session.url, sessionId: session.id });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Checkout failed.' });
  }
}
