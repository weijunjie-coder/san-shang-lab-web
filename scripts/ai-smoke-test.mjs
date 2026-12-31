import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const base = process.env.BASE_URL || 'http://127.0.0.1:4173';
const mockPort = process.env.MOCK_PORT || '48999';
const mockBase = `http://127.0.0.1:${mockPort}/v1`;
const training = JSON.parse(fs.readFileSync(path.join(root, 'src/data/training.json'), 'utf8'));

const mock = spawn(process.execPath, [path.join(__dirname, 'mock-openai.mjs')], {
  env: { ...process.env, MOCK_PORT: mockPort },
  stdio: 'ignore',
});
await new Promise((resolve) => setTimeout(resolve, 600));

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
});
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
const page = await context.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
page.on('console', (m) => { if (m.type() === 'error') errors.push(`console: ${m.text()}`); });
page.on('dialog', (d) => d.accept());

const go = async (route) => {
  await page.goto(base + route, { waitUntil: 'networkidle' });
  await page.waitForTimeout(80);
};
const state = async () => page.evaluate(() => JSON.parse(localStorage.getItem('zihua-web-state-v1') || 'null'));
const modelConfig = async () => page.evaluate(() => JSON.parse(localStorage.getItem('zihua-web-model-v1') || 'null'));
const assertNoAxeViolations = async (label) => {
  const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
  if (result.violations.length) {
    const first = result.violations[0];
    console.log('AXE NODE', first.nodes[0]?.html, JSON.stringify(first.nodes[0]?.any || []).slice(0, 900));
    console.log('AXE', label, first.id, first.nodes[0]?.target?.join(' '), first.nodes[0]?.failureSummary?.split('\n')[1]);
  }
  assert.equal(result.violations.length, 0, `${label} 存在无障碍问题`);
};

try {
  // 1. 模型配置页面
  await go('/model');
  assert.equal(await page.locator('h1').first().innerText(), '模型配置');
  assert.equal(await page.locator('.provider-option').count(), 8);
  await page.locator('.provider-option', { hasText: '自定义接口' }).click();
  await page.locator('#model-base-url').fill(mockBase);
  await page.locator('#model-name').fill('mock-model');
  await page.locator('#model-api-key').fill('test-key-1234');
  await page.getByRole('button', { name: /^本站代理/ }).click();
  await page.getByRole('button', { name: /保存并测试连接/ }).click();
  await page.locator('.model-message.is-ok').waitFor({ state: 'visible', timeout: 15000 });
  assert.match(await page.locator('.model-message.is-ok').innerText(), /连接成功/);
  const cfg = await modelConfig();
  assert.equal(cfg.apiKey, 'test-key-1234');
  assert.equal(cfg.connection, 'proxy');
  assert.equal(cfg.model, 'mock-model');
  assert.ok((await page.locator('.model-summary').innerText()).includes('1234'));
  assert.ok(!(await page.locator('.model-summary').innerText()).includes('test-key-1234'));
  await assertNoAxeViolations('已配置模型页');
  console.log('✓ 模型配置、密钥掩码与真实连接测试（经同源代理）');

  // 2. 完成智商测评（本地 32 题四选一），生成 AI 解读
  await go('/assess/quotient/iq');
  await page.getByRole('button', { name: /本地题库/ }).click();
  await page.waitForURL('**/quiz/quotient/iq');
  await page.locator('.binary-option').first().waitFor({ state: 'visible' });
  assert.equal(await page.locator('.binary-option').count(), 4, '韦氏成人版应为四选一客观题');
  for (let i = 0; i < 32; i += 1) {
    await page.locator('.binary-option').first().click();
    if (i < 31) await page.waitForFunction((n) => document.querySelector('.quiz-count strong')?.textContent?.trim() === n, String(i + 2).padStart(2, '0'));
    else await page.getByRole('button', { name: /提交并查看结果/ }).click();
  }
  await page.waitForURL('**/result/**');
  await page.locator('.ai-insight-card').waitFor({ state: 'visible' });
  await page.getByRole('button', { name: /生成智能解读/ }).click();
  await page.locator('.ai-insight-card .ai-text').waitFor({ state: 'visible', timeout: 15000 });
  assert.match(await page.locator('.ai-insight-card .ai-text').innerText(), /这次自评/);
  assert.ok((await state()).records[0].aiInsight?.length > 20);
  await page.reload({ waitUntil: 'networkidle' });
  assert.ok(await page.locator('.ai-insight-card .ai-text').isVisible(), 'AI 解读应在刷新后保留');
  await assertNoAxeViolations('AI 解读结果页');
  console.log('✓ 测评结果 AI 解读生成、保存与重进回显');

  // 3. AI 按韦氏成人版方法现场出 32 道四选一题，并按 WAIS 版本规则评分解读
  await go('/assess/quotient/iq');
  assert.equal(await page.locator('.variant-card-desc').count(), 0, '版本卡片不应再展示长篇讲解');
  assert.match(await page.locator('.variant-picker').innerText(), /韦氏智力测评成人版/);
  assert.equal(await page.getByRole('button', { name: /智能新题/ }).isEnabled(), true, '智能新题按钮应可用');
  await page.getByRole('button', { name: /智能新题/ }).click();
  await page.waitForURL('**/quiz/quotient/iq', { timeout: 30000 });
  await page.locator('.binary-option').first().waitFor({ state: 'visible' });
  assert.equal(await page.locator('.binary-option').count(), 4, 'AI 生成的韦氏题应为四选一');
  const aiDraft = await page.evaluate(() => {
    const all = JSON.parse(localStorage.getItem('zihua-web-drafts-v1') || '{}');
    return all['quotient:iq:v2'];
  });
  assert.equal(aiDraft.questions.length, 32, 'AI 应生成 32 道题');
  assert.equal(aiDraft.variantKey, 'wais', 'AI 草稿应保留 WAIS 版本');
  assert.ok(aiDraft.questions.every((q) => q.id.startsWith('ai_')));
  assert.ok(aiDraft.questions.every((q) => q.options?.length === 4 && q.correct >= 1 && q.correct <= 4));
  for (let i = 0; i < 32; i += 1) {
    await page.locator('.binary-option').first().click();
    if (i < 31) await page.waitForFunction((n) => document.querySelector('.quiz-count strong')?.textContent?.trim() === n, String(i + 2).padStart(2, '0'));
    else await page.getByRole('button', { name: /提交并查看结果/ }).click();
  }
  await page.waitForURL('**/result/**');
  await page.locator('.result-score-line').waitFor({ state: 'visible' });
  assert.match(await page.locator('h1').first().innerText(), /智商/);
  assert.match(await page.locator('.result-hero .section-kicker').innerText(), /韦氏智力测评成人版/);
  assert.match(await page.locator('.result-score-line').innerText(), /参考指数/);
  assert.match(await page.locator('.result-score-note').innerText(), /答对 \d+ \/ 32 题/);
  const aiIq = (await state()).records[0].result;
  assert.equal(aiIq.variantKey, 'wais');
  assert.ok(aiIq.overall >= 40 && aiIq.overall <= 160);
  console.log('✓ AI 按韦氏方法生成 32 题并按对应版本评分解读');

  // 4. AI 点评情境训练
  await go('/train/eq');
  await page.locator('a.train-card[href="/train/eq"]').count();
  await page.locator('.scene-card').first().click();
  await page.waitForURL('**/train/eq/**');
  const answer = training.items.find((it) => it.key === 'eq').scenes[0].question.model.say;
  await page.locator('#practice-answer').fill(answer);
  await page.getByRole('button', { name: /看看我的回答/ }).click();
  await page.waitForURL('**/practice-result/**');
  await page.getByRole('button', { name: /生成智能点评/ }).click();
  await page.locator('.ai-review-card .ai-text').waitFor({ state: 'visible', timeout: 15000 });
  assert.match(await page.locator('.ai-review-card .ai-text').innerText(), /还可以补上/);
  assert.ok((await state()).practice[0].aiReview?.length > 20);
  await assertNoAxeViolations('AI 点评结果页');
  console.log('✓ 情境训练 AI 点评生成并保存');

  // 5. MBTI AI 新题：二选一结构
  await go('/assess/assess/mbti');
  await page.getByRole('button', { name: /智能新题/ }).click();
  await page.waitForURL('**/quiz/assess/mbti', { timeout: 20000 });
  await page.locator('.binary-options').waitFor({ state: 'visible' });
  assert.equal(await page.locator('.binary-option').count(), 2);
  assert.match(await page.locator('.quiz-question').innerText(), /智能测试情境/);
  console.log('✓ MBTI 的 AI 新题保持二选一题型');

  // 6. 设置页同步显示已配置状态
  await go('/me');
  assert.match(await page.locator('.model-link-inline').innerText(), /mock-model/);
  console.log('✓ 我的页显示模型已配置状态');

  // 7. 移动端 AI 内容不横向溢出
  const finalState = await state();
  const iqId = finalState.records.find((r) => r.name === '智商').id;
  const practiceId = finalState.practice[0].id;
  await page.setViewportSize({ width: 390, height: 844 });
  for (const route of [`/result/${iqId}`, `/practice-result/${practiceId}`, '/model', '/assess/quotient/iq']) {
    await go(route);
    const widths = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
    assert.ok(widths.sw <= widths.cw + 1, `${route} 在 390px 出现横向溢出：${JSON.stringify(widths)}`);
  }
  assert.equal(await page.locator('.bottom-nav-item').count(), 6);
  console.log('✓ 390px 下模型页与 AI 内容无横向溢出');

  assert.deepEqual(errors, [], errors.join('\n'));
  if (process.env.AI_SMOKE_STATE_OUT) await context.storageState({ path: process.env.AI_SMOKE_STATE_OUT });
  console.log('\nAI 冒烟测试全部通过');
} finally {
  await browser.close();
  mock.kill();
}
