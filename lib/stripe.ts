import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
  typescript: true,
})

export const getStripeSession = async ({
  priceId,
  domainUrl,
  customerId,
}: {
  priceId: string
  domainUrl: string
  customerId?: string
}) => {
  const session = await stripe.checkout.sessions.create({
    customer: customerId,
    mode: 'subscription',
    billing_address_collection: 'auto',
    line_items: [
      {
        price: priceId,
        quantity: 1,
      },
    ],
    success_url: `${domainUrl}/dashboard?success=true`,
    cancel_url: `${domainUrl}/pricing?canceled=true`,
    metadata: {
      userId: customerId || '',
    },
  })

  return session
}

export const getStripePrices = async () => {
  const prices = await stripe.prices.list({
    product: process.env.STRIPE_PRODUCT_ID,
    active: true,
  })

  return prices
}

export const createStripeCustomer = async ({
  email,
  userId,
}: {
  email: string
  userId: string
}) => {
  const customer = await stripe.customers.create({
    email,
    metadata: {
      userId,
    },
  })

  return customer
}
