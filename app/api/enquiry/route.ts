// Receives call-back requests from the contact form. Wire this to email, a CRM or a sheet before launch:
// right now it only checks the fields and writes the request to the server log.
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Could not read the form.' }, { status: 400 });
  }
  const text = (k: string, max = 200) => (typeof body[k] === 'string' ? (body[k] as string).trim().slice(0, max) : '');
  const name = text('name', 80), phone = text('phone', 20).replace(/[^\d+]/g, '');
  if (name.length < 2) return Response.json({ error: 'Please enter your name.' }, { status: 422 });
  if (phone.replace(/\D/g, '').length < 10) return Response.json({ error: 'Please enter a 10-digit mobile number.' }, { status: 422 });
  const lead = { name, phone, email: text('email', 120), want: text('want', 20), budget: text('budget', 30), note: text('note', 1000), at: new Date().toISOString() };
  console.log('[enquiry]', JSON.stringify(lead));
  return Response.json({ ok: true });
}
