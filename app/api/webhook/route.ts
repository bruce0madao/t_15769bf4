import type { NextRequest } from 'next/server';

export const POST = async (req: NextRequest) => {
  // Mock webhook: always return 200 OK for free/open-source starter.
  // In a real project, verify the Stripe signature here.
  const body = await req.text();
  // Log body for debugging (optional)
  // console.log('Webhook received:', body);
  return new Response('OK', { status: 200 });
};