import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

// Garante que o formulário avise antes do envio a mesma regra da API (issue #4 / incidente #9).
test('campo Descrição exige de 10 a 250 caracteres, como a API', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  const campo = html.match(/<textarea[^>]*name="description"[^>]*>/);
  assert.ok(campo, 'campo Descrição não encontrado no formulário');
  assert.match(campo[0], /\brequired\b/);
  assert.match(campo[0], /\bminlength="10"/);
  assert.match(campo[0], /\bmaxlength="250"/);
});
