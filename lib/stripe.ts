import Stripe from 'stripe';

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2026-01-28.clover',
  typescript: true,
});

export const getStripeCustomerByEmail = async (email: string) => {
  const customers = await stripe.customers.list({
    email,
    limit: 1,
  });

  return customers.data[0];
};

export const createStripeCustomer = async (email: string, name?: string) => {
  return await stripe.customers.create({
    email,
    name,
  });
};

export const getOrCreateStripeCustomer = async (email: string, name?: string) => {
  const existingCustomer = await getStripeCustomerByEmail(email);
  
  if (existingCustomer) {
    return existingCustomer;
  }

  return await createStripeCustomer(email, name);
};

export const createCheckoutSession = async ({
  customerId,
  priceId,
  successUrl,
  cancelUrl,
  metadata,
}: {
  customerId?: string;
  priceId?: string;
  successUrl: string;
  cancelUrl: string;
  metadata?: Stripe.MetadataParam;
}) => {
  const sessionParams: Stripe.Checkout.SessionCreateParams = {
    payment_method_types: ['card'],
    mode: 'subscription',
    success_url: successUrl,
    cancel_url: cancelUrl,
    billing_address_collection: 'required',
    allow_promotion_codes: true,
    metadata,
  };

  if (customerId) {
    sessionParams.customer = customerId;
  }

  if (priceId) {
    sessionParams.line_items = [
      {
        price: priceId,
        quantity: 1,
      },
    ];
  }

  return await stripe.checkout.sessions.create(sessionParams);
};

export const getSubscription = async (subscriptionId: string) => {
  return await stripe.subscriptions.retrieve(subscriptionId);
};

export const cancelSubscription = async (subscriptionId: string) => {
  return await stripe.subscriptions.cancel(subscriptionId);
};
