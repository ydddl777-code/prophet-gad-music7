import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { secrets } from 'base44:runtime';

const SQUARE_API_BASE = 'https://connect.squareup.com/v2';

// Server-side check with Square: is this order actually paid?
async function squareOrderPayment(orderId) {
  const token = secrets.get('SQUARE_ACCESS_TOKEN');
  if (!token || !orderId) return null;
  try {
    const res = await fetch(`${SQUARE_API_BASE}/orders/${encodeURIComponent(orderId)}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Square-Version': '2024-01-18',
      },
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) {
      console.warn(`Square order lookup failed for ${orderId}: ${res.status}`);
      return null;
    }
    const data = await res.json();
    const order = data?.order;
    if (!order) return null;
    const tenders = Array.isArray(order.tenders) ? order.tenders : [];
    const paid = order.state === 'COMPLETED' && tenders.length > 0;
    const amount = tenders.reduce((sum, t) => sum + (t?.amount_money?.amount || 0), 0);
    return { paid, amount };
  } catch (err) {
    console.error('Square order lookup error:', err.message);
    return null;
  }
}

export default async function (req) {
  try {
    const body = await req.json().catch(() => ({}));
    const claim = typeof body.claim === 'string' ? body.claim.trim() : '';
    if (!claim || claim.length < 20) {
      return Response.json({ error: 'A valid order link is required' }, { status: 400 });
    }

    const base44 = createClientFromRequest(req);

    // The claim token is a long random value minted at checkout. It is the only
    // thing the browser can send, so the track always comes from the stored order.
    const rows = await base44.asServiceRole.entities.Purchase.filter({ claim_token: claim });
    const purchase = rows?.[0];
    if (!purchase) {
      return Response.json({ error: 'We could not find an order for this link' }, { status: 404 });
    }
    if (purchase.status === 'refunded' || purchase.status === 'disputed') {
      return Response.json({ error: 'This order is no longer valid' }, { status: 403 });
    }

    // Payment must be confirmed by the Square webhook, or verified here directly.
    if (purchase.status !== 'completed') {
      const verified = await squareOrderPayment(purchase.order_id);
      if (!verified?.paid) {
        return Response.json({ error: 'Payment has not been completed for this order' }, { status: 402 });
      }
      await base44.asServiceRole.entities.Purchase.update(purchase.id, {
        status: 'completed',
        amount_paid: verified.amount || purchase.amount_paid || 0,
      });
      console.log(`Order ${purchase.order_id} confirmed paid via Square order lookup`);
    }

    const track = await base44.asServiceRole.entities.MusicTrack
      .get(purchase.track_id)
      .catch((e) => (e.status === 404 ? null : Promise.reject(e)));

    if (!track?.file_url) {
      return Response.json({ error: 'The audio file for this order is unavailable' }, { status: 404 });
    }

    const expiresIn = 900;
    let downloadUrl = track.file_url;
    try {
      const signed = await base44.asServiceRole.integrations.Core.CreateFileSignedUrl({
        file_uri: track.file_url,
        expires_in: expiresIn,
      });
      if (signed?.signed_url) downloadUrl = signed.signed_url;
    } catch (signErr) {
      console.warn('Signed URL unavailable, using the paid file link:', signErr.message);
    }

    console.log(`Download released for track ${track.id} on verified order ${purchase.order_id}`);

    return Response.json({
      download_url: downloadUrl,
      track_title: track.title,
      track_artist: track.artist || 'Prophet Gad',
      cover_art_url: track.cover_art_url || null,
      expires_in: expiresIn,
    });
  } catch (error) {
    console.error('generateDownloadLink error:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
}