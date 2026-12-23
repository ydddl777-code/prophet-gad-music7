import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { secrets } from 'base44:runtime';

const SQUARE_API_BASE = 'https://connect.squareup.com/v2';

export default async function (req) {
  try {
    const { track_id, customer_email } = await req.json().catch(() => ({}));
    if (!track_id) {
      return Response.json({ error: 'track_id is required' }, { status: 400 });
    }

    const base44 = createClientFromRequest(req);

    // The track and its price come from the catalog record, never from the caller.
    const track = await base44.asServiceRole.entities.MusicTrack
      .get(track_id)
      .catch((e) => (e.status === 404 ? null : Promise.reject(e)));
    if (!track?.title) {
      return Response.json({ error: 'Track not found' }, { status: 404 });
    }

    const priceCents = Math.round(Number(track.price || 1.99) * 100);
    if (!Number.isFinite(priceCents) || priceCents < 50) {
      return Response.json({ error: 'This track is not available for purchase' }, { status: 400 });
    }

    const claimToken = crypto.randomUUID();
    const origin = req.headers.get('origin') || 'https://prophetgad.com';
    const successUrl = `${origin}/PurchaseSuccess?claim=${claimToken}`;

    const body = {
      idempotency_key: crypto.randomUUID(),
      order: {
        location_id: secrets.get('SQUARE_LOCATION_ID'),
        line_items: [
          {
            name: track.title,
            quantity: '1',
            base_price_money: {
              amount: priceCents,
              currency: 'USD',
            },
            note: `Artist: ${track.artist || 'Prophet Gad'}`,
          },
        ],
        metadata: {
          track_id: track.id,
          claim_token: claimToken,
        },
      },
      checkout_options: {
        redirect_url: successUrl,
        ask_for_shipping_address: false,
      },
    };

    const response = await fetch(`${SQUARE_API_BASE}/online-checkout/payment-links`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${secrets.get('SQUARE_ACCESS_TOKEN')}`,
        'Content-Type': 'application/json',
        'Square-Version': '2024-01-18',
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(15000),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Square error:', JSON.stringify(data));
      return Response.json({ error: data.errors?.[0]?.detail || 'Square checkout failed' }, { status: 500 });
    }

    // Record the order as pending. Only the webhook (or a Square order lookup)
    // can move it to completed, which is what unlocks the download.
    const orderId = data.payment_link?.order_id || null;
    if (orderId) {
      await base44.asServiceRole.entities.Purchase.create({
        order_id: orderId,
        claim_token: claimToken,
        track_id: track.id,
        customer_email: customer_email || '',
        amount_paid: 0,
        status: 'pending',
      });
    }

    return Response.json({ url: data.payment_link?.url });
  } catch (error) {
    console.error('createSquareCheckout error:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
}