import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import Stripe from 'stripe';
import db from '@/lib/db';

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

// Helper: upsert a subscription record
function upsertSubscription(data: {
  stripe_customer_id: string;
  stripe_subscription_id?: string;
  stripe_session_id?: string;
  plan_name: string;
  plan_price: number;
  status: string;
  currency?: string;
  billing_period?: string;
  current_period_start?: string | null;
  current_period_end?: string | null;
}) {
  const existing = db
    .prepare('SELECT id FROM subscriptions WHERE stripe_customer_id = ?')
    .get(data.stripe_customer_id);

  if (existing) {
    db.prepare(`
      UPDATE subscriptions SET
        stripe_subscription_id = COALESCE(?, stripe_subscription_id),
        stripe_session_id = COALESCE(?, stripe_session_id),
        plan_name = ?,
        plan_price = ?,
        status = ?,
        currency = ?,
        billing_period = ?,
        current_period_start = ?,
        current_period_end = ?,
        updated_at = CURRENT_TIMESTAMP
      WHERE stripe_customer_id = ?
    `).run(
      data.stripe_subscription_id ?? null,
      data.stripe_session_id ?? null,
      data.plan_name,
      data.plan_price,
      data.status,
      data.currency ?? 'usd',
      data.billing_period ?? 'monthly',
      data.current_period_start ?? null,
      data.current_period_end ?? null,
      data.stripe_customer_id
    );
  } else {
    db.prepare(`
      INSERT INTO subscriptions
        (stripe_customer_id, stripe_subscription_id, stripe_session_id,
         plan_name, plan_price, status, currency, billing_period,
         current_period_start, current_period_end)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      data.stripe_customer_id,
      data.stripe_subscription_id ?? null,
      data.stripe_session_id ?? null,
      data.plan_name,
      data.plan_price,
      data.status,
      data.currency ?? 'usd',
      data.billing_period ?? 'monthly',
      data.current_period_start ?? null,
      data.current_period_end ?? null
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.text();
    const signature = req.headers.get('stripe-signature');

    if (!signature) {
      return NextResponse.json({ error: 'No signature found' }, { status: 400 });
    }

    let event: Stripe.Event;
    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    } catch (err: any) {
      console.error('Webhook signature verification failed:', err.message);
      return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 });
    }

    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;
        if (session.mode === 'subscription' && session.customer) {
          const customerId = String(session.customer);
          const metadata = session.metadata || {};
          const planName = metadata.plan_name || 'pro';
          const planPrice = parseFloat(metadata.plan_price || '0');

          upsertSubscription({
            stripe_customer_id: customerId,
            stripe_session_id: session.id,
            stripe_subscription_id: session.subscription
              ? String(session.subscription)
              : undefined,
            plan_name: planName,
            plan_price: planPrice,
            status: 'active',
            currency: session.currency ?? 'usd',
            billing_period: metadata.billing_period || 'monthly',
          });

          // Try to link to user account by email
          if (session.customer_details?.email) {
            const user = db
              .prepare('SELECT id FROM users WHERE email = ?')
              .get(session.customer_details.email) as any;
            if (user) {
              db.prepare(
                'UPDATE subscriptions SET user_id = ? WHERE stripe_customer_id = ?'
              ).run(user.id, customerId);
            }
          }
        }
        break;
      }

      case 'customer.subscription.created':
      case 'customer.subscription.updated': {
        const sub = event.data.object as Stripe.Subscription;
        const customerId = String(sub.customer);
        const item = sub.items.data[0];
        const price = item?.price;
        const planPrice = price?.unit_amount ? price.unit_amount / 100 : 0;
        const interval = price?.recurring?.interval === 'year' ? 'yearly' : 'monthly';

        upsertSubscription({
          stripe_customer_id: customerId,
          stripe_subscription_id: sub.id,
          plan_name: sub.metadata?.plan_name || 'pro',
          plan_price: planPrice,
          status: sub.status === 'active' ? 'active' : sub.status,
          currency: price?.currency ?? 'usd',
          billing_period: interval,
          current_period_start: (sub as any).current_period_start
            ? new Date((sub as any).current_period_start * 1000).toISOString()
            : null,
          current_period_end: (sub as any).current_period_end
            ? new Date((sub as any).current_period_end * 1000).toISOString()
            : null,
        });
        break;
      }

      case 'customer.subscription.deleted': {
        const sub = event.data.object as Stripe.Subscription;
        db.prepare(
          "UPDATE subscriptions SET status = 'cancelled', updated_at = CURRENT_TIMESTAMP WHERE stripe_subscription_id = ?"
        ).run(sub.id);
        break;
      }

      case 'invoice.payment_succeeded': {
        const invoice = event.data.object as Stripe.Invoice;
        const subId = (invoice as any).subscription as string | null | undefined;
        if (subId) {
          db.prepare(
            "UPDATE subscriptions SET status = 'active', updated_at = CURRENT_TIMESTAMP WHERE stripe_subscription_id = ?"
          ).run(String(subId));
        }
        break;
      }

      case 'invoice.payment_failed': {
        const invoice = event.data.object as Stripe.Invoice;
        const subId = (invoice as any).subscription as string | null | undefined;
        if (subId) {
          db.prepare(
            "UPDATE subscriptions SET status = 'past_due', updated_at = CURRENT_TIMESTAMP WHERE stripe_subscription_id = ?"
          ).run(String(subId));
        }
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error: any) {
    console.error('Webhook error:', error);
    return NextResponse.json({ error: 'Webhook handler failed' }, { status: 500 });
  }
}
