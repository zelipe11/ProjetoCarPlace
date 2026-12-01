import assert from 'node:assert/strict';
const base = process.env.CARPLACE_BASE_URL || 'http://localhost:5052';
const get = path => fetch(new URL(path, base), { signal: AbortSignal.timeout(15000) });
const health = await (await get('/api/health')).json();
assert.equal(health.status, 'ok');
const site = await (await get('/api/site')).json();
const services = await (await get('/api/servicos')).json();
assert.equal(services.length, 6);
assert.deepEqual(services, site.services);
for (const service of services) {
  const detail = await get(`/api/servicos/${service.slug}`);
  assert.equal(detail.status, 200);
  assert.deepEqual(await detail.json(), service);
}
for (const path of ['/api/servicos/inexistente', '/api/inexistente']) {
  const response = await get(path);
  assert.equal(response.status, 404, path);
  await response.text();
}
for (const path of ['/', '/servicos', '/servicos/peliculas', '/sobre', '/galeria', '/contato', '/pagina-inexistente']) {
  const response = await get(path);
  assert.equal(response.status, 200, path);
  assert.match(response.headers.get('content-type'), /text\/html/);
  assert.match(await response.text(), /<app-root>/);
}
const assets = new Set(['images/logo.png', ...services.map(s => s.image), ...site.gallery.map(p => p.src)]);
for (const path of assets) {
  const response = await get('/' + path);
  assert.equal(response.status, 200, path);
  assert.match(response.headers.get('content-type'), /^image\//, path);
  assert.ok((await response.arrayBuffer()).byteLength > 0, path);
}
console.log(`OK: API, 6 serviços, rotas Angular e ${assets.size} imagens em ${base}`);
