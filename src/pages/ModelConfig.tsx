import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  Bot,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  LoaderCircle,
  PlugZap,
  Save,
  Trash2,
} from 'lucide-react';
import { PageIntro } from '../components/Layout';
import { AiError, testModelConnection } from '../lib/ai';
import {
  MODEL_PROVIDERS,
  badgeForProvider,
  clearModelConfig,
  getModelProvider,
  isModelReady,
  maskApiKey,
  readModelConfig,
  saveModelConfig,
  useModelConfig,
  type ModelConfig,
  type ModelConnectionMode,
} from '../lib/modelConfig';

type TestResult = { ok: boolean; message: string; detail?: string; via?: 'proxy' | 'direct' };

const CONNECTION_OPTIONS: { value: ModelConnectionMode; name: string; desc: string }[] = [
  { value: 'auto', name: '自动', desc: '优先走本站代理，站点没有代理时再尝试浏览器直连。' },
  { value: 'proxy', name: '本站代理', desc: '通过本站服务器转发请求，浏览器不直接连接模型接口。' },
  { value: 'direct', name: '浏览器直连', desc: '浏览器直接请求模型接口，需要接口允许跨域。' },
];

export default function ModelConfigPage() {
  const liveConfig = useModelConfig();
  const [config, setConfig] = useState<ModelConfig>(() => liveConfig);
  const [savedConfig, setSavedConfig] = useState<ModelConfig>(() => readModelConfig());
  const [showKey, setShowKey] = useState(false);
  const [testing, setTesting] = useState(false);
  const [result, setResult] = useState<TestResult | null>(null);
  const [error, setError] = useState('');

  const provider = getModelProvider(config.provider);
  const dirty = JSON.stringify(config) !== JSON.stringify(savedConfig);
  const ready = isModelReady(config);
  const savedReady = isModelReady(savedConfig);

  const change = (patch: Partial<ModelConfig>) => {
    setConfig((prev) => ({ ...prev, ...patch }));
    setResult(null);
    setError('');
  };

  const pickProvider = (key: string) => {
    const next = getModelProvider(key);
    const nextConnection: ModelConnectionMode =
      key === 'custom' ? 'direct' : config.provider === 'custom' && config.connection === 'direct' ? 'auto' : config.connection;
    setConfig((prev) => ({
      ...prev,
      provider: key,
      baseUrl: next.baseUrl,
      model: next.models[0] || '',
      apiKey: key === prev.provider ? prev.apiKey : '',
      connection: nextConnection,
    }));
    setResult(null);
    setError('');
  };

  const validate = (): string => {
    if (!config.baseUrl.trim()) return '请填写接口地址（Base URL）。';
    if (!/^https?:\/\//i.test(config.baseUrl.trim())) return '接口地址需要以 https:// 或 http:// 开头。';
    if (!config.model.trim()) return '请填写模型名称。';
    if (!config.apiKey.trim()) return '请粘贴模型厂商的 API Key。';
    return '';
  };

  const persist = () => {
    const next = saveModelConfig(config);
    setConfig(next);
    setSavedConfig(next);
    return next;
  };

  const handleSave = () => {
    const message = validate();
    if (message) {
      setError(message);
      return;
    }
    setError('');
    persist();
    setResult(null);
  };

  const handleSaveAndTest = async (event?: FormEvent) => {
    event?.preventDefault();
    if (testing) return;
    const message = validate();
    if (message) {
      setError(message);
      return;
    }
    setError('');
    const saved = persist();
    setTesting(true);
    setResult(null);
    try {
      const response = await testModelConnection(saved);
      setResult({
        ok: true,
        message: '连接成功',
        detail: response.content.slice(0, 120),
        via: response.via,
      });
    } catch (err) {
      setResult({
        ok: false,
        message: err instanceof AiError ? err.message : err instanceof Error ? err.message : '连接失败，请检查配置。',
        via: err instanceof AiError ? err.via : undefined,
      });
    } finally {
      setTesting(false);
    }
  };

  const handleClear = () => {
    if (!window.confirm('清除当前浏览器里的模型配置和 API Key？')) return;
    clearModelConfig();
    const fresh = readModelConfig();
    setConfig(fresh);
    setSavedConfig(fresh);
    setResult(null);
    setError('');
  };

  const statusTitle = testing
    ? '正在连接…'
    : result
      ? result.ok ? '连接成功' : '连接失败'
      : dirty
        ? '有尚未保存的修改'
        : savedReady
          ? '配置已就绪'
          : '还没有配置';
  const statusTone = testing ? 'testing' : result ? (result.ok ? 'ok' : 'error') : dirty ? 'dirty' : savedReady ? 'ok' : 'empty';

  return (
    <div className="model-page page-enter">
      <PageIntro
        title="模型配置"
        action={<Link to="/me" className="btn btn-ghost btn-sm"><ArrowLeft size={16} /> 返回我的</Link>}
      />

      <div className="model-layout">
        <form className="model-main" onSubmit={handleSaveAndTest} noValidate>
          <section className="paper-card model-provider-card">
            <header className="card-head">
              <div><h2>选择你的服务商</h2></div>
            </header>
            <div className="provider-grid" role="group" aria-label="模型服务商">
              {MODEL_PROVIDERS.map((item) => {
                const active = config.provider === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    className={`provider-option ${active ? 'is-active' : ''}`}
                    onClick={() => pickProvider(item.key)}
                    aria-pressed={active}
                  >
                    <span className="provider-badge">{badgeForProvider(item.key)}</span>
                    <span className="provider-copy"><strong>{item.name}</strong><small>{item.tagline}</small></span>
                    {active && <span className="provider-check"><Check size={13} /></span>}
                  </button>
                );
              })}
            </div>
          </section>

          <section className="paper-card model-fields-card">
            <header className="card-head">
              <div><h2>{provider.name} 的连接信息</h2></div>
            </header>

            <label className="model-field" htmlFor="model-base-url">
              <span className="model-field-label">接口地址 <em>Base URL</em></span>
              <input
                id="model-base-url"
                className="model-input"
                type="url"
                inputMode="url"
                spellCheck={false}
                autoComplete="off"
                placeholder="https://…/v1"
                value={config.baseUrl}
                onChange={(e) => change({ baseUrl: e.target.value })}
              />
            </label>

            <label className="model-field" htmlFor="model-name">
              <span className="model-field-label">模型名称 <em>Model</em></span>
              <input
                id="model-name"
                className="model-input"
                type="text"
                spellCheck={false}
                autoComplete="off"
                placeholder="例如 deepseek-chat"
                value={config.model}
                onChange={(e) => change({ model: e.target.value })}
              />
            </label>
            {provider.models.length > 0 && (
              <div className="model-suggestions">
                {provider.models.map((name) => (
                  <button key={name} type="button" className={config.model === name ? 'is-active' : ''} onClick={() => change({ model: name })}>{name}</button>
                ))}
              </div>
            )}

            <label className="model-field" htmlFor="model-api-key">
              <span className="model-field-label">API Key</span>
              <div className="model-key-row">
                <input
                  id="model-api-key"
                  className="model-input"
                  type={showKey ? 'text' : 'password'}
                  autoComplete="off"
                  spellCheck={false}
                  placeholder="粘贴模型厂商的 API Key"
                  value={config.apiKey}
                  onChange={(e) => change({ apiKey: e.target.value })}
                />
                <button type="button" className="icon-button model-eye" onClick={() => setShowKey((v) => !v)} aria-label={showKey ? '隐藏 API Key' : '显示 API Key'} title={showKey ? '隐藏' : '显示'}>
                  {showKey ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </label>
          </section>

          <section className="paper-card model-connection-card">
            <header className="card-head">
              <div><h2>连接方式</h2></div>
            </header>
            <div className="connection-grid" role="group" aria-label="连接方式">
              {CONNECTION_OPTIONS.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  className={`connection-option ${config.connection === item.value ? 'is-active' : ''}`}
                  onClick={() => change({ connection: item.value })}
                  aria-pressed={config.connection === item.value}
                >
                  <strong>{item.name}</strong>
                  <span>{item.desc}</span>
                </button>
              ))}
            </div>
          </section>
        </form>

        <aside className="model-aside">
          <section className={`paper-card model-status-card status-${statusTone}`}>
            <div className="model-status-orb">
              {testing ? <LoaderCircle size={27} className="spin" /> : statusTone === 'ok' ? <CheckCircle2 size={28} /> : statusTone === 'error' ? <AlertCircle size={28} /> : <Bot size={28} />}
            </div>
            <p className="section-kicker">当前状态</p>
            <h2>{statusTitle}</h2>

            {ready && (
              <dl className="model-summary">
                <div><dt>服务商</dt><dd>{provider.name}</dd></div>
                <div><dt>模型</dt><dd>{config.model}</dd></div>
                <div><dt>API Key</dt><dd>{maskApiKey(config.apiKey)}</dd></div>
                <div><dt>连接方式</dt><dd>{CONNECTION_OPTIONS.find((o) => o.value === config.connection)?.name}</dd></div>
              </dl>
            )}

            {error && (
              <div className="model-message is-error" role="alert">
                <AlertCircle size={17} />
                <p>{error}</p>
              </div>
            )}
            {result && (
              <div className={`model-message ${result.ok ? 'is-ok' : 'is-error'}`} role="status">
                {result.ok ? <CheckCircle2 size={17} /> : <AlertCircle size={17} />}
                <div>
                  <strong>{result.message}</strong>
                  {result.detail && <p>{result.detail}</p>}
                  {result.via && <small>{result.via === 'proxy' ? '经本站代理连接' : '浏览器直连'}</small>}
                </div>
              </div>
            )}

            <button className="btn btn-primary btn-wide model-submit" type="button" onClick={() => handleSaveAndTest()} disabled={!ready || testing}>
              {testing ? <LoaderCircle size={17} className="spin" /> : <PlugZap size={17} />}
              {testing ? '正在测试连接…' : '保存并测试连接'}
            </button>
            <button className="btn btn-ghost btn-wide" type="button" onClick={handleSave} disabled={!ready || testing}>
              <Save size={16} /> 仅保存配置
            </button>
            {savedReady && (
              <button className="text-button model-clear" type="button" onClick={handleClear}><Trash2 size={14} /> 清除模型配置</button>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}
