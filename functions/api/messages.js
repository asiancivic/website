const json = (data, status = 200) =>
  Response.json(data, {
    status,
    headers: {
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });

/**
 * Draft moderated message board for /history/asianamerican/.
 * Requires a Pages D1 binding named DB. Submissions default to pending.
 */
export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);

  if (url.pathname !== '/api/messages') {
    return json({ error: '未找到' }, 404);
  }

  if (!env.DB) {
    return json({ error: '服务暂时不可用，请稍后再试' }, 503);
  }

  try {
    if (request.method === 'GET') {
      const rows = await env.DB.prepare(
        "SELECT id, kind, body, created_at FROM messages WHERE status='approved' ORDER BY id DESC LIMIT 50",
      ).all();
      return json({ messages: rows.results });
    }

    if (request.method !== 'POST') {
      return json({ error: '请求方法不支持' }, 405);
    }

    if (request.headers.get('Origin') !== url.origin) {
      return json({ error: '请求来源不符' }, 403);
    }

    if (!request.headers.get('Content-Type')?.toLowerCase().startsWith('application/json')) {
      return json({ error: '请求格式不正确' }, 415);
    }

    if (Number(request.headers.get('Content-Length') || 0) > 8192) {
      return json({ error: '内容过长' }, 413);
    }

    const raw = await request.text();
    if (raw.length > 8192) {
      return json({ error: '内容过长' }, 413);
    }

    let input;
    try {
      input = JSON.parse(raw);
    } catch {
      return json({ error: '请求格式不正确' }, 400);
    }

    const body = typeof input.body === 'string' ? input.body.trim() : '';
    if (!['need', 'offer', 'story'].includes(input.kind) || body.length < 2 || body.length > 1000) {
      return json({ error: '请选择类型，并输入 2 至 1000 字的留言' }, 400);
    }

    await env.DB.prepare('INSERT INTO messages (kind, body) VALUES (?, ?)').bind(input.kind, body).run();
    return json({ ok: true }, 201);
  } catch (error) {
    console.error('messages error', error);
    return json({ error: '服务暂时不可用，请稍后再试' }, 503);
  }
}
