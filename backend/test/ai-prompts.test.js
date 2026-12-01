import test from 'node:test';
import assert from 'node:assert/strict';
import { generateAccessibleName, generateAltText, chatWithAI } from '../src/services/ai.service.js';

async function withFakeOllama(reply, run) {
  const originalFetch = globalThis.fetch;
  const originalProvider = process.env.AI_PROVIDER;
  const calls = [];
  process.env.AI_PROVIDER = 'ollama';
  globalThis.fetch = async (_url, options) => {
    calls.push(JSON.parse(options.body));
    return { ok: true, status: 200, json: async () => ({ message: { content: reply } }) };
  };
  try { await run(calls); } finally {
    globalThis.fetch = originalFetch;
    if (originalProvider === undefined) delete process.env.AI_PROVIDER;
    else process.env.AI_PROVIDER = originalProvider;
  }
}

for (const reply of ['PRECISA_DE_CONTEXTO', 'PRECISA_DE_CONTEXTO.', '"PRECISA_DE_CONTEXTO."', 'precisa_de_contexto']) {
  test(`pedido de contexto nunca vira sugestão: ${reply}`, async () => {
    await withFakeOllama(reply, async () => {
      for (const generate of [generateAccessibleName, generateAltText]) {
        const result = await generate({ nodeName: 'Frame 23', nodeType: 'FRAME' });
        assert.equal(result.needsClarification, true);
        assert.equal(result.value, '');
      }
    });
  });
}

test('chat envia mensagens separadas e respeita os limites', async () => {
  await withFakeOllama('ok', async calls => {
    await chatWithAI({
      message: 'pergunta atual',
      history: Array(15).fill({ role: 'user', content: 'a'.repeat(9000) }),
      context: { text: 'x'.repeat(100000) }
    });
    const { messages, options } = calls[0];
    assert.equal(messages.length, 13); // sistema + contexto + 10 do histórico + atual
    assert.equal(messages.at(-1).content, 'pergunta atual');
    assert.ok(messages[1].content.length < 3700);
    assert.ok(messages.slice(2).every(m => m.content.length <= 3000));
    assert.equal(options.num_predict, 1500);
  });
});
