function generateCoupon(base, randomLength = 6) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let randomPart = '';
    for (let i = 0; i < randomLength; i++) {
      randomPart += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return `${base.toUpperCase()}-${randomPart}`;
  }
  
  export async function POST(req) {
    const { keyword } = await req.json();
    if (!keyword) {
      return new Response(JSON.stringify({ error: 'Please provide a keyword.' }), { status: 400 });
    }
    
    const coupon = generateCoupon(keyword);
    return new Response(JSON.stringify({ coupon }), { status: 200 });
  }
  