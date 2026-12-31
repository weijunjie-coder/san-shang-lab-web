import { useEffect, useState } from 'react';

export interface ModelProvider {
  key: string;
  name: string;
  tagline: string;
  baseUrl: string;
  models: string[];
}

export const MODEL_PROVIDERS: ModelProvider[] = [
  {
    key: 'deepseek',
    name: 'DeepSeek',
    tagline: '深度求索',
    baseUrl: 'https://api.deepseek.com/v1',
    models: ['deepseek-chat', 'deepseek-reasoner'],
  },
  {
    key: 'qwen',
    name: '通义千问',
    tagline: '阿里云百炼',
    baseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
    models: ['qwen-plus', 'qwen-turbo', 'qwen-max', 'qwen-vl-max', 'qwen-vl-plus'],
  },
  {
    key: 'glm',
    name: '智谱 GLM',
    tagline: '智谱开放平台',
    baseUrl: 'https://open.bigmodel.cn/api/paas/v4',
    models: ['glm-4-flash', 'glm-4-plus', 'glm-4v-plus', 'glm-4v-flash'],
  },
  {
    key: 'doubao',
    name: '豆包',
    tagline: '火山方舟',
    baseUrl: 'https://ark.cn-beijing.volces.com/api/v3',
    models: ['doubao-lite-4k'],
  },
  {
    key: 'hunyuan',
    name: '腾讯混元',
    tagline: '腾讯云',
    baseUrl: 'https://api.hunyuan.cloud.tencent.com/v1',
    models: ['hunyuan-lite', 'hunyuan-standard'],
  },
  {
    key: 'minimax',
    name: 'MiniMax',
    tagline: '稀宇科技',
    baseUrl: 'https://api.minimax.chat/v1',
    models: ['abab6.5s-chat'],
  },
  {
    key: 'openai',
    name: 'OpenAI',
    tagline: 'OpenAI 平台',
    baseUrl: 'https://api.openai.com/v1',
    models: ['gpt-4o-mini', 'gpt-4o'],
  },
  {
    key: 'custom',
    name: '自定义接口',
    tagline: 'OpenAI 兼容',
    baseUrl: '',
    models: [],
  },
];

export type ModelConnectionMode = 'auto' | 'proxy' | 'direct';

export interface ModelConfig {
  provider: string;
  baseUrl: string;
  model: string;
  apiKey: string;
  connection: ModelConnectionMode;
}

export const MODEL_CONFIG_KEY = 'zihua-web-model-v1';
export const MODEL_CONFIG_EVENT = 'zihua-model-changed';

export function getModelProvider(key: string): ModelProvider {
  return MODEL_PROVIDERS.find((p) => p.key === key) || MODEL_PROVIDERS[MODEL_PROVIDERS.length - 1];
}

export function defaultModelConfig(): ModelConfig {
  const provider = MODEL_PROVIDERS[0];
  return {
    provider: provider.key,
    baseUrl: provider.baseUrl,
    model: provider.models[0] || '',
    apiKey: '',
    connection: 'auto',
  };
}

function normalizeConnection(value: unknown): ModelConnectionMode {
  return value === 'proxy' || value === 'direct' ? value : 'auto';
}

export function normalizeModelConfig(raw: Partial<ModelConfig> | null | undefined): ModelConfig {
  const base = defaultModelConfig();
  const provider = MODEL_PROVIDERS.some((p) => p.key === raw?.provider) ? String(raw?.provider) : base.provider;
  return {
    provider,
    baseUrl: String(raw?.baseUrl ?? base.baseUrl).trim(),
    model: String(raw?.model ?? base.model).trim(),
    apiKey: String(raw?.apiKey ?? '').trim(),
    connection: normalizeConnection(raw?.connection),
  };
}

export function readModelConfig(): ModelConfig {
  if (typeof window === 'undefined') return defaultModelConfig();
  try {
    const raw = window.localStorage.getItem(MODEL_CONFIG_KEY);
    return raw ? normalizeModelConfig(JSON.parse(raw)) : defaultModelConfig();
  } catch {
    return defaultModelConfig();
  }
}

export function saveModelConfig(config: ModelConfig): ModelConfig {
  const next = normalizeModelConfig(config);
  try {
    window.localStorage.setItem(MODEL_CONFIG_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(MODEL_CONFIG_EVENT));
  } catch {
    // 存储不可用时，页面仍会保留当前表单值。
  }
  return next;
}

export function clearModelConfig(): void {
  try {
    window.localStorage.removeItem(MODEL_CONFIG_KEY);
    window.dispatchEvent(new Event(MODEL_CONFIG_EVENT));
  } catch {
    // ignore
  }
}

export function isModelReady(config: ModelConfig | null | undefined): boolean {
  return !!(
    config &&
    config.baseUrl.trim() &&
    config.model.trim() &&
    config.apiKey.trim() &&
    /^https?:\/\//i.test(config.baseUrl.trim())
  );
}

export function maskApiKey(key: string): string {
  const value = String(key || '');
  if (!value) return '未填写';
  if (value.length <= 4) return `••••${value}`;
  return `${'•'.repeat(Math.min(12, Math.max(6, value.length - 4)))}${value.slice(-4)}`;
}

export function getChatEndpoint(baseUrl: string): string {
  const url = new URL(baseUrl.trim());
  let pathname = url.pathname.replace(/\/+$/, '');
  if (!/\/chat\/completions$/.test(pathname)) pathname = `${pathname}/chat/completions`;
  url.pathname = pathname;
  return url.toString();
}

export function badgeForProvider(providerKey: string): string {
  const provider = getModelProvider(providerKey);
  const badgeMap: Record<string, string> = {
    deepseek: 'DS',
    qwen: 'QW',
    glm: 'GL',
    doubao: 'DB',
    hunyuan: 'HY',
    minimax: 'MM',
    openai: 'OA',
    custom: 'API',
  };
  return badgeMap[provider.key] || provider.name.slice(0, 1);
}

export function useModelConfig(): ModelConfig {
  const [config, setConfig] = useState<ModelConfig>(readModelConfig);
  useEffect(() => {
    const sync = () => setConfig(readModelConfig());
    window.addEventListener(MODEL_CONFIG_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(MODEL_CONFIG_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);
  return config;
}
