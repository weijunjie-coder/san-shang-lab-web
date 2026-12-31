/**
 * 同源 AI 代理：只转发到已知的模型厂商域名，避免把站点变成任意 HTTP 代理。
 * 访客的 API Key 只随单次请求转发，不写入磁盘、不写日志。
 */
const OFFICIAL_HOSTS = [
  'api.deepseek.com',
  'dashscope.aliyuncs.com',
  'cn-beijing.maas.qianwenaiapi.com',
  'open.bigmodel.cn',
  'ark.cn-beijing.volces.com',
  'api.hunyuan.cloud.tencent.com',
  'api.minimax.chat',
  'api.minimaxi.com',
  'api.openai.com',
];

function extraAllowedHosts() {
  return String(process.env.AI_ALLOWED_HOSTS || '')
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
}

function isLocalHost(hostname) {
  return hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '[::1]';
}

function isAllowedHost(hostname) {
  const host = hostname.toLowerCase();
  const allowed = [...OFFICIAL_HOSTS, ...extraAllowedHosts()];
  if (allowed.some((item) => host === item || host.endsWith(`.${item}`))) return true;
  // 本地调试/自托管 Ollama 可在开发模式或显式开启开关后使用。
  return isLocalHost(host) && (process.env.NODE_ENV !== 'production' || process.env.ALLOW_LOCAL_AI === '1');
}

function sendJson(res, status, body) {
  const text = JSON.stringify(body);
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(text);
}

function readJsonBody(req, limit = 1024 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > limit) {
        reject(Object.assign(new Error('请求内容过大'), { code: 'BODY_TOO_LARGE' }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'));
      } catch {
        reject(Object.assign(new Error('请求内容不是合法 JSON'), { code: 'INVALID_JSON' }));
      }
    });
    req.on('error', reject);
  });
}

function buildChatEndpoint(baseUrl) {
  const url = new URL(String(baseUrl || '').trim());
  let pathname = url.pathname.replace(/\/+$/, '');
  if (!/\/chat\/completions$/.test(pathname)) pathname = `${pathname}/chat/completions`;
  url.pathname = pathname;
  return url;
}

function upstreamMessage(data, text) {
  if (data && data.error) {
    if (typeof data.error === 'string') return data.error;
    if (data.error.message) return String(data.error.message);
  }
  if (data && (data.message || data.msg)) return String(data.message || data.msg);
  return String(text || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 500) || '模型服务返回了空响应';
}

function extractContent(data) {
  const choice = data && data.choices && data.choices[0];
  const message = choice && choice.message;
  let content = message && message.content;
  if (Array.isArray(content)) {
    content = content.map((part) => (typeof part === 'string' ? part : part && part.text ? part.text : '')).join('');
  }
  if (!content && choice && typeof choice.text === 'string') content = choice.text;
  return String(content || '').trim();
}

/**
 * 返回 Connect 风格的中间件。没有匹配到 /api/ai/chat 时调用 next()。
 */
export function createAiProxyMiddleware() {
  return async function aiProxyMiddleware(req, res, next) {
    let pathname = '/';
    try {
      pathname = new URL(req.url || '/', 'http://localhost').pathname;
    } catch {
      pathname = '/';
    }
    if (pathname !== '/api/ai/chat') {
      if (typeof next === 'function') next();
      return;
    }
    if (req.method === 'OPTIONS') {
      res.statusCode = 204;
      res.end();
      return;
    }
    if (req.method !== 'POST') {
      sendJson(res, 405, { code: 'METHOD_NOT_ALLOWED', error: '这个接口只接受 POST 请求' });
      return;
    }

    try {
      // 占卜识图会携带压缩后的图片 data URL，留足图片请求的正文空间。
      const body = await readJsonBody(req, 8 * 1024 * 1024);
      const baseUrl = String(body.baseUrl || '').trim();
      const apiKey = String(body.apiKey || '').trim();
      const model = String(body.model || '').trim();
      const messages = Array.isArray(body.messages) ? body.messages : [];
      if (!baseUrl || !apiKey || !model) {
        sendJson(res, 400, { code: 'CONFIG_INCOMPLETE', error: '缺少接口地址、模型名或 API Key' });
        return;
      }
      if (!messages.length) {
        sendJson(res, 400, { code: 'MESSAGES_EMPTY', error: '没有可发送的内容' });
        return;
      }

      let endpoint;
      try {
        endpoint = buildChatEndpoint(baseUrl);
      } catch {
        sendJson(res, 400, { code: 'INVALID_BASE_URL', error: '接口地址格式不正确，需要以 https:// 开头' });
        return;
      }
      if (!isAllowedHost(endpoint.hostname)) {
        sendJson(res, 421, {
          code: 'HOST_NOT_ALLOWED',
          error: '当前代理不转发到该接口地址。请改选“浏览器直连”，或由部署者在服务端允许这个域名。',
          host: endpoint.hostname,
        });
        return;
      }
      const local = isLocalHost(endpoint.hostname);
      if (endpoint.protocol !== 'https:' && !local) {
        sendJson(res, 400, { code: 'HTTPS_REQUIRED', error: '代理只向 HTTPS 接口转发请求' });
        return;
      }

      const payload = {
        model,
        messages: messages.map((m) => ({
          role: String(m.role || 'user'),
          content: Array.isArray(m.content) ? m.content : String(m.content || ''),
        })),
        temperature: typeof body.temperature === 'number' ? body.temperature : 0.5,
        max_tokens: typeof body.max_tokens === 'number' ? Math.max(1, Math.min(12000, Math.round(body.max_tokens))) : 1200,
        stream: false,
      };

      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 95000);
      let upstream;
      let text;
      try {
        upstream = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify(payload),
          redirect: 'error',
          signal: controller.signal,
        });
        text = await upstream.text();
      } catch (error) {
        const message = error && error.name === 'AbortError'
          ? '等待模型响应超时，请稍后重试，或换一个响应更快的模型。'
          : `无法连接模型接口：${error && error.message ? error.message : '网络错误'}`;
        sendJson(res, 502, { code: 'UPSTREAM_UNREACHABLE', error: message });
        return;
      } finally {
        clearTimeout(timer);
      }

      let data = null;
      try {
        data = JSON.parse(text);
      } catch {
        data = null;
      }
      if (!upstream.ok) {
        sendJson(res, upstream.status, {
          code: 'UPSTREAM_ERROR',
          error: upstreamMessage(data, text) || `模型接口返回 ${upstream.status}`,
        });
        return;
      }
      const content = extractContent(data);
      if (!content) {
        sendJson(res, 502, { code: 'EMPTY_CONTENT', error: '模型返回了空内容，可能是模型名不支持或输出额度用尽。' });
        return;
      }
      sendJson(res, 200, {
        content,
        model: (data && data.model) || model,
        usage: data && data.usage ? data.usage : null,
      });
    } catch (error) {
      if (error && error.code === 'BODY_TOO_LARGE') {
        sendJson(res, 413, { code: 'BODY_TOO_LARGE', error: '请求内容过大' });
      } else if (error && error.code === 'INVALID_JSON') {
        sendJson(res, 400, { code: 'INVALID_JSON', error: '请求内容不是合法 JSON' });
      } else {
        sendJson(res, 500, { code: 'PROXY_ERROR', error: error && error.message ? error.message : '代理处理失败' });
      }
    }
  };
}
