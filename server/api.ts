import { owner, projects, type ProjectId } from '../src/content/portfolio.ts';
import { details } from './details.ts';

export function makeVCard() {
  return [
    'BEGIN:VCARD', 'VERSION:3.0', 'N:Picka;Adam;;;', 'FN:' + owner.name,
    'EMAIL;TYPE=INTERNET:' + owner.email, 'TEL;TYPE=CELL:' + owner.tel,
    'URL:' + owner.github, 'X-SOCIALPROFILE;TYPE=linkedin:' + owner.linkedin,
    'END:VCARD', '',
  ].join('\r\n');
}

export function portfolioApi(request: Request): Response {
  const { pathname, searchParams } = new URL(request.url);
  const headers = { 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'public, max-age=0, must-revalidate' };
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response(null, { status: 405, headers: { ...headers, Allow: 'GET, HEAD' } });
  }
  const head = request.method === 'HEAD';
  if (pathname === '/api/contact') {
    return new Response(head ? null : makeVCard(), { headers: {
      ...headers, 'Content-Type': 'text/vcard; charset=utf-8'}});
  }
  const json = (data: unknown, status = 200) => new Response(head ? null : JSON.stringify(data), {
    status, headers: { ...headers, 'Content-Type': 'application/json; charset=utf-8' },
  });
  if (pathname === '/api/projects') {
    const id = searchParams.get('id');
    if (id === null) return json(projects);
    if (Object.hasOwn(details, id)) return json(details[id as ProjectId]);
  }
  return json({ error: 'Nenalezeno' }, 404);
}
