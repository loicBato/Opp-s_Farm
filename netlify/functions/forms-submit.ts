import { handleFormSubmission } from '../../src/server/formSubmission';

export const config = {
  path: '/api/forms/submit',
  method: 'POST',
};

export default async function handleFormsSubmit(request: Request): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'Le formulaire est invalide.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const clientIp = request.headers.get('x-nf-client-connection-ip') || 'unknown';
  const result = await handleFormSubmission(body, clientIp);

  return new Response(JSON.stringify(result.body), {
    status: result.status,
    headers: { 'Content-Type': 'application/json' },
  });
}
