import 'server-only'

import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

export const PLAN_PRICE_ID = {
    'seeker-pro' : 'price_1UtPKQHNxrxpp3VJ0pzW6qJh',
    'seeker_premium' : 'price_1UtQKgHNxrxpp3VJAIgn5UT5',
    'recruiter_growth' : 'price_1UtQLYHNxrxpp3VJaCOpPLIH',
    'recruiter_enterprice' : 'price_1UtQMDHNxrxpp3VJwOIHRHxO',

}