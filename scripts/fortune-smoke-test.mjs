import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const base = process.env.BASE_URL || 'http://127.0.0.1:4173';
const fortune = JSON.parse(fs.readFileSync(path.join(root, 'src/data/fortune.json'), 'utf8'));
const items = fortune.groups.flatMap((g) => g.items);
const mockPort = process.env.MOCK_PORT || '48998';
const mock = spawn(process.execPath, [path.join(__dirname, 'mock-openai.mjs')], {
  env: { ...process.env, MOCK_PORT: mockPort },
  stdio: 'ignore',
});
process.on('exit', () => mock.kill());
await new Promise((resolve) => setTimeout(resolve, 600));
const sampleImage = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9Wl2n8sAAAAASUVORK5CYII=', 'base64');

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
});
const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
page.on('console', (m) => { if (m.type() === 'error') errors.push(`console: ${m.text()}`); });
await page.addInitScript((mockBase) => {
  localStorage.setItem('zihua-web-model-v1', JSON.stringify({
    provider: 'custom',
    baseUrl: mockBase,
    model: 'mock-model',
    apiKey: 'test-key-1234',
    connection: 'proxy',
  }));
}, `http://127.0.0.1:${mockPort}/v1`);

// 目录页与 32 项目录
await page.goto(base + '/fortune', { waitUntil: 'networkidle' });
assert.equal(await page.locator('h1').first().innerText(), '占卜与术数');
assert.equal(await page.locator('.fortune-group').count(), 8, '应有 8 个类别');
const heads = page.locator('.fortune-group-head');
for (let i = 0; i < await heads.count(); i += 1) {
  if ((await heads.nth(i).getAttribute('aria-expanded')) === 'false') await heads.nth(i).click();
}
assert.equal(await page.locator('.fortune-tool-card').count(), 32, '应展示 32 项占卜与术数');
console.log('✓ 占卜与术数目录：8 类 / 32 项');

// 逐项运行默认表单
for (const item of items) {
  await page.goto(`${base}/fortune/${item.id}`, { waitUntil: 'networkidle' });
  assert.match(await page.locator('h1').first().innerText(), new RegExp(item.name));
  if (item.id === 'dream') await page.locator('textarea').fill('我梦见自己走在水边，水里有一条鱼。');
  if (item.id === 'palm' || item.id === 'home') {
    await page.locator('input[type=file]').setInputFiles({ name: `${item.id}.png`, mimeType: 'image/png', buffer: sampleImage });
    await page.locator('.fortune-photo-preview img').waitFor({ state: 'visible', timeout: 5000 });
  }
  const submit = page.locator('.fortune-form-card button[type=submit]').first();
  assert.equal(await submit.count(), 1, `${item.name} 应有提交按钮`);
  await submit.click();
  await page.locator('.fortune-result-card').first().waitFor({ state: 'visible', timeout: 15000 });
  const text = await page.locator('.fortune-result-card').first().innerText();
  assert.ok(text.length > 20, `${item.name} 应生成解读结果`);
  assert.equal(await page.locator('.fortune-error').count(), 0, `${item.name} 不应出现错误`);
  if (item.id === 'palm') {
    await page.locator('.fortune-result-card .ai-text').waitFor({ state: 'visible', timeout: 15000 });
    assert.match(await page.locator('.fortune-result-card .ai-text').innerText(), /姻缘|性格/);
    assert.equal(await page.locator('.fortune-ai-card').count(), 0, '手相使用自己的识图解读卡片');
  } else if (item.id === 'home') {
    await page.locator('.home-ai-card .ai-text').waitFor({ state: 'visible', timeout: 15000 });
    assert.equal(await page.locator('.home-star-cell').count(), 8, '阳宅应显示八个方位的九星对照');
    assert.match(await page.locator('.home-ai-card .ai-text').innerText(), /采光|动线/);
    assert.equal(await page.locator('.fortune-ai-card').count(), 0, '阳宅使用自己的识图解读卡片');
  } else {
    assert.equal(await page.locator('.fortune-ai-card').count(), 1, `${item.name} 应显示智能解读卡片`);
    await page.getByRole('button', { name: '生成智能解读' }).click();
    await page.locator('.fortune-ai-card .fortune-ai-section').first().waitFor({ state: 'visible', timeout: 15000 });
    assert.ok((await page.locator('.fortune-ai-card').innerText()).length > 100, `${item.name} 应生成智能解读`);
  }
}
console.log('✓ 32 项占卜与术数工具均可提交并生成结果');
console.log('✓ 看手相 / 看阳宅 使用照片与模型完成识图解读');
console.log('✓ 30 项本地术数结果均可生成智能解读');

// 手机宽度
await page.setViewportSize({ width: 390, height: 844 });
for (const route of ['/fortune', '/fortune/bazi', '/fortune/tarot', '/fortune/name', '/fortune/compat', '/fortune/palm', '/fortune/home']) {
  await page.goto(base + route, { waitUntil: 'networkidle' });
  const widths = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
  assert.ok(widths.sw <= widths.cw + 1, `${route} 在 390px 出现横向溢出`);
}
console.log('✓ 占卜页面在 390px 无横向溢出');

assert.deepEqual(errors, [], errors.join('\n'));
console.log('\n占卜与术数冒烟测试全部通过');
await browser.close();
mock.kill();
