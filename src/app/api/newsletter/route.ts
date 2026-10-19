import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { email, market, interest } = await req.json();

    if (!email || !email.includes('@')) {
      return NextResponse.json({ ok: false, error: 'Invalid email' }, { status: 400 });
    }

    // US ad landing pages send market "us" and the product slug, so the launch
    // list can be segmented by market and product. Only known shapes are kept.
    const signupMarket = market === 'us' || market === 'in' ? market : undefined;
    const signupInterest =
      typeof interest === 'string' && /^[a-z0-9-]{1,60}$/.test(interest) ? interest : undefined;

    const BRAZE_API_KEY = process.env.BRAZE_API_KEY;
    const BRAZE_REST_ENDPOINT = process.env.BRAZE_REST_ENDPOINT || 'https://rest.iad-01.braze.com';

    if (BRAZE_API_KEY) {
      // Connect to Braze
      const res = await fetch(`${BRAZE_REST_ENDPOINT}/users/track`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${BRAZE_API_KEY}`,
        },
        body: JSON.stringify({
          attributes: [
            {
              email: email,
              email_subscribe: 'opted_in',
              ...(signupMarket ? { signup_market: signupMarket } : {}),
              ...(signupInterest ? { signup_interest: signupInterest } : {}),
              ...(signupMarket === 'us' ? { us_launch_waitlist: true } : {}),
            }
          ]
        })
      });

      if (!res.ok) {
        console.error('Braze API error:', await res.text());
        return NextResponse.json({ ok: false, error: 'Failed to subscribe' }, { status: 500 });
      }
    } else {
      console.log('Newsletter signup:', email, signupMarket ?? '', signupInterest ?? '', '(Braze API key missing, just logging)');
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ ok: false, error: 'Server error' }, { status: 500 });
  }
}
