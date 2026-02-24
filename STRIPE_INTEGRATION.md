# Stripe Payment Integration - Setup Guide

## Overview
Complete Stripe payment integration for the OilGasRE pricing page with subscription management.

## Features Implemented

✅ **Stripe Checkout Integration**
- Secure payment processing via Stripe Checkout
- Support for monthly and yearly subscriptions
- Automatic price calculation with yearly discounts
- Loading states and error handling

✅ **API Routes**
- `/api/stripe/checkout` - Creates Stripe checkout sessions
- `/api/stripe/session` - Retrieves session details for verification
- `/api/stripe/webhook` - Handles Stripe webhook events (subscriptions, payments)

✅ **User Flow Pages**
- `/pricing` - Main pricing page with Stripe integration
- `/pricing/success` - Success page after payment
- `/pricing/cancel` - Cancel page if payment is cancelled

✅ **Stripe Utilities**
- Centralized Stripe instance in `lib/stripe.ts`
- Helper functions for customer and subscription management

## Environment Variables

The following environment variables are configured in `.env.local`:

```env
# Stripe Configuration
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_YOUR_PUBLISHABLE_KEY_HERE
STRIPE_SECRET_KEY=sk_test_YOUR_SECRET_KEY_HERE
STRIPE_WEBHOOK_SECRET=whsec_YOUR_WEBHOOK_SECRET_HERE
```

## Dependencies Installed

```bash
npm install stripe @stripe/stripe-js
```

## File Structure

```
app/
├── api/
│   └── stripe/
│       ├── checkout/
│       │   └── route.ts          # Creates checkout sessions
│       ├── session/
│       │   └── route.ts          # Retrieves session info
│       └── webhook/
│           └── route.ts          # Handles webhook events
└── pricing/
    ├── page.tsx                  # Main pricing page (Stripe integrated)
    ├── success/
    │   └── page.tsx              # Payment success page
    └── cancel/
        └── page.tsx              # Payment cancelled page

lib/
└── stripe.ts                     # Stripe utilities and helpers
```

## How It Works

### 1. User Selects a Plan
- User clicks "Get Started" on any paid plan
- Free plan redirects to `/signup`
- Paid plans trigger Stripe checkout

### 2. Checkout Process
```typescript
handleCheckout(planId, planName, planPrice)
  ↓
POST /api/stripe/checkout
  ↓
Create Stripe Session
  ↓
Redirect to Stripe Checkout
  ↓
User Completes Payment
  ↓
Redirect to /pricing/success or /pricing/cancel
```

### 3. Webhook Events (Production)
When deployed, configure webhooks at:
- Dashboard → Developers → Webhooks
- Add endpoint: `https://yourdomain.com/api/stripe/webhook`
- Select events:
  - `checkout.session.completed`
  - `customer.subscription.created`
  - `customer.subscription.updated`
  - `customer.subscription.deleted`
  - `invoice.payment_succeeded`
  - `invoice.payment_failed`

## Testing

### Test Cards (Stripe Test Mode)
- **Success**: `4242 4242 4242 4242`
- **Decline**: `4000 0000 0000 0002`
- **Requires Auth**: `4000 0025 0000 3155`
- Use any future expiry date (e.g., 12/34)
- Use any 3-digit CVC
- Use any valid ZIP code

### Test the Flow
1. Go to `http://localhost:3000/pricing`
2. Click "Get Started" on Energy Pro or Enterprise
3. Fill in test card details
4. Complete payment
5. Verify redirect to success page

## Webhook Testing (Local Development)

Install Stripe CLI:
```bash
# Windows
scoop install stripe

# Mac
brew install stripe/stripe-cli/stripe

# Login to Stripe
stripe login

# Forward webhooks to local endpoint
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

Copy the webhook signing secret and add to `.env.local`:
```env
STRIPE_WEBHOOK_SECRET=whsec_...
```

## Production Checklist

- [ ] Replace test API keys with live keys
- [ ] Set up webhook endpoint in Stripe Dashboard
- [ ] Add webhook secret to environment variables
- [ ] Test all payment flows
- [ ] Implement proper error logging
- [ ] Add email notifications (success/failure)
- [ ] Update database with subscription status
- [ ] Implement subscription management in dashboard
- [ ] Add invoice/receipt generation
- [ ] Set up proper error monitoring

## Security Notes

⚠️ **Important Security Practices:**
- Never expose `STRIPE_SECRET_KEY` in client-side code
- Always validate webhook signatures
- Use HTTPS in production
- Implement rate limiting on API routes
- Validate all user inputs
- Store minimal payment data (let Stripe handle PCI compliance)

## Subscription Management

The webhook handler includes placeholders for:
- Updating user subscription status in database
- Granting/revoking premium access
- Sending confirmation emails
- Handling payment failures
- Managing subscription cancellations

Implement these based on your database schema.

## Troubleshooting

### Common Issues

**"No checkout URL received"**
- Check Stripe API keys are correctly set
- Verify `.env.local` is loaded
- Check API route logs for errors

**Webhook signature verification failed**
- Ensure `STRIPE_WEBHOOK_SECRET` matches your webhook endpoint
- Use `stripe listen` for local testing
- Verify webhook endpoint is publicly accessible in production

**Payment successful but user not updated**
- Check webhook is receiving events
- Review webhook handler logs
- Verify database connection in webhook handler

## Next Steps

1. **Database Integration**: Connect subscription data to your user database
2. **Email Notifications**: Send confirmation emails using a service like SendGrid
3. **Dashboard Features**: Add subscription management to user dashboard
4. **Analytics**: Track conversion rates and failed payments
5. **Customer Portal**: Implement Stripe Customer Portal for self-service

## Support

For Stripe-specific issues:
- [Stripe Documentation](https://stripe.com/docs)
- [Stripe Support](https://support.stripe.com)
- [Stripe Dashboard](https://dashboard.stripe.com)

---

**Status**: ✅ Stripe integration complete and ready for testing
**Last Updated**: February 24, 2026
