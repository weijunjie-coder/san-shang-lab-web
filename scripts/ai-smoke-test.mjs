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

  // 4.5 自定义情境：按自己写的场景名现场出题
  await go('/train/eq');
  await page.getByRole('button', { name: /添加情境/ }).click();
  await page.locator('#custom-scene-name').fill('和领导争取资源');
  await page.getByRole('button', { name: '添加', exact: true }).click();
  await page.locator('.scene-card.is-custom').waitFor({ state: 'visible' });
  const customSceneKey = await page.locator('.scene-card.is-custom').getAttribute('href').then((href) => href.split('/').pop());
  await page.locator('.scene-card.is-custom').click();
  await page.waitForURL('**/train/eq/c**');
  await page.locator('#practice-answer').waitFor({ state: 'visible', timeout: 15000 });
  assert.match(await page.locator('.practice-scene-card h1').innerText(), /和领导争取资源/, '自定义情境应按场景名生成题目');
  assert.equal(await page.locator('.practice-source-note').count(), 0, '配置模型后应使用生成题，而不是备用题');
  assert.match(await page.locator('.practice-count').innerText(), /01\s*\/\s*09/, '自定义情境应排在最前并计入该训练项的情境总数');
  await page.locator('#practice-answer').fill('我想先和你确认一下现在的情况。我对这件事有一点顾虑，能不能今天下班前一起对一下？如果时间不方便，你告诉我什么时候合适。');
  await page.getByRole('button', { name: /看看我的回答/ }).click();
  await page.waitForURL('**/practice-result/**');
  const customPractice = (await state()).practice[0];
  assert.equal(customPractice.sceneKey, customSceneKey, '自定义情境作答应记录场景 key');
  assert.match(customPractice.questionTitle, /和领导争取资源/);
  assert.match(customPractice.questionSnapshot?.scene || '', /和领导争取资源/, '应保存自定义情境的题目快照供结果页与点评使用');
  console.log('✓ 自定义情境按场景名智能出题、作答并保存');

  // 5. MBTI AI 新题：二选一结构
  await go('/assess/assess/mbti');
  await page.getByRole('button', { name: /智能新题/ }).click();
  await page.waitForURL('**/quiz/assess/mbti', { timeout: 20000 });
  await page.locator('.binary-options').waitFor({ state: 'visible' });
  assert.equal(await page.locator('.binary-option').count(), 2);
  assert.match(await page.locator('.quiz-question').innerText(), /智能测试情境/);
  console.log('✓ MBTI 的 AI 新题保持二选一题型');

  // 5.5 描述出题：输入一句需求，智能生成 30 道四选一题并按百分制判分
  await go('/builder');
  assert.equal(await page.locator('.builder-ai-step').count(), 1, '应出现 03 描述出题');
  // 未输入描述时智能组卷按钮应禁用
  assert.equal(await page.getByRole('button', { name: /智能组卷/ }).isDisabled(), true);
  await page.locator('#builder-ai-description').fill('帮我出一套测员工姓名的 30 道题');
  // 描述里写 30 道题时，02 的题量同步为 30
  assert.equal(await page.locator('.count-stepper input').inputValue(), '30', '描述里的题量应同步到 02');
  await page.getByRole('button', { name: /智能组卷/ }).click();
  await page.waitForURL('**/paper-run', { timeout: 30000 });
  await page.locator('.binary-option').first().waitFor({ state: 'visible' });
  assert.equal(await page.locator('.binary-option').count(), 4, '描述出题应为四选一');
  const customDraft = await page.evaluate(() => JSON.parse(localStorage.getItem('zihua-web-paper-draft-v1') || 'null'));
  assert.equal(customDraft.mode, 'custom');
  assert.equal(customDraft.questions.length, 30, '应按描述生成 30 道题');
  assert.ok(customDraft.questions.every((q) => q.source === 'custom' && q.options?.length === 4 && q.correct >= 1 && q.correct <= 4), '自定义题结构应完整');

  // 5.5.1 描述出题答题页立即可导出 CSV / PDF
  const readDownload = async (action) => {
    const [download] = await Promise.all([page.waitForEvent('download'), action()]);
    const filePath = await download.path();
    return { name: download.suggestedFilename(), buffer: fs.readFileSync(filePath) };
  };
  const quizCsv = await readDownload(() => page.getByRole('button', { name: '导出 CSV' }).click());
  assert.equal(quizCsv.name, '模拟描述出题卷-试卷.csv', 'CSV 文件名应带试卷标题');
  const quizCsvText = quizCsv.buffer.toString('utf8');
  assert.ok(quizCsvText.startsWith('\uFEFF'), 'CSV 应带 UTF-8 BOM，避免表格软件中文乱码');
  const quizCsvRows = quizCsvText.replace(/^\uFEFF/, '').trim().split(/\r?\n/);
  assert.equal(quizCsvRows.length, 31, 'CSV 应包含表头和 30 道题');
  assert.match(quizCsvRows[0], /题号.*题干.*选项A.*选项B.*选项C.*选项D.*正确答案.*你的答案.*是否正确/);
  assert.ok(quizCsvRows[1].endsWith(',"A","",""'), '首题正确答案应为 A，未作答时你的答案为空');
  const quizPdf = await readDownload(() => page.getByRole('button', { name: '导出 PDF' }).click());
  assert.equal(quizPdf.name, '模拟描述出题卷-试卷.pdf', 'PDF 文件名应带试卷标题');
  assert.equal(quizPdf.buffer.subarray(0, 8).toString('latin1'), '%PDF-1.4', '导出文件应为有效 PDF');
  console.log('✓ 描述出题答题页可导出 CSV 与 PDF');

  // 全部选第一个选项，便于按正确答案序号算出预期得分
  const expectedCorrect = customDraft.questions.filter((q) => q.correct === 1).length;
  const expectedScore = Math.round((expectedCorrect / 30) * 100);
  for (let i = 0; i < 30; i += 1) {
    await page.locator('.binary-option').first().click();
    if (i < 29) await page.waitForFunction((n) => document.querySelector('.quiz-count strong')?.textContent?.trim() === n, String(i + 2).padStart(2, '0'));
    else await page.getByRole('button', { name: /查看得分/ }).click();
  }
  await page.waitForURL('**/paper-result/**');
  await page.locator('.paper-result-hero').waitFor({ state: 'visible' });
  assert.match(await page.locator('.paper-result-hero .section-kicker').innerText(), /答题结果/);
  assert.equal((await page.locator('.paper-result-number strong').innerText()).trim(), String(expectedScore), '结果页应显示百分制得分');
  assert.match(await page.locator('.paper-result-number').innerText(), /分/);
  assert.equal(await page.locator('.paper-highlight-card').count(), 3, '自定义卷应给出得分、错题回顾与下一步三张卡');
  assert.match(await page.locator('.paper-highlights-grid').innerText(), /错题回顾/);
  const customPaper = (await state()).papers[0];
  assert.equal(customPaper.mode, 'custom');
  assert.equal(customPaper.count, 30);
  assert.equal(customPaper.correctCount, expectedCorrect, '应按正确答案序号判分');
  assert.equal(customPaper.score, expectedScore);
  assert.equal(customPaper.description, '帮我出一套测员工姓名的 30 道题');
  assert.equal(customPaper.questions?.length, 30, '自定义卷记录应保存完整题目');
  assert.equal(Object.keys(customPaper.answers || {}).length, 30, '自定义卷记录应保存全部作答');
  console.log('✓ 描述出题生成 30 题、同步题量并按官方答案判分与解读');

  // 5.5.2 结果页导出带作答对错的 CSV 和多页试卷 PDF
  assert.equal(await page.getByRole('button', { name: '导出 CSV' }).count(), 1, '结果页应有导出 CSV');
  assert.equal(await page.getByRole('button', { name: '导出试卷 PDF' }).count(), 1, '结果页应有导出试卷 PDF');
  const resultCsv = await readDownload(() => page.getByRole('button', { name: '导出 CSV' }).click());
  const resultCsvText = resultCsv.buffer.toString('utf8');
  assert.match(resultCsvText, /"正确"/, '结果 CSV 应标记答对的题');
  assert.match(resultCsvText, /"错误"/, '结果 CSV 应标记答错的题');
  const resultPdf = await readDownload(() => page.getByRole('button', { name: '导出试卷 PDF' }).click());
  assert.equal(resultPdf.buffer.subarray(0, 8).toString('latin1'), '%PDF-1.4');
  const resultPdfPages = (resultPdf.buffer.toString('latin1').match(/\/Type \/Page\b/g) || []).length;
  assert.ok(resultPdfPages >= 2, `30 道题的试卷 PDF 应自动分页，实际 ${resultPdfPages} 页`);
  await go('/builder');
  assert.equal(await page.locator('.builder-ai-foot .paper-export-actions').count(), 1, '回到描述出题页后仍保留导出入口');
  assert.equal(await page.getByRole('button', { name: '导出 CSV' }).count(), 1);
  assert.equal(await page.getByRole('button', { name: '导出 PDF' }).count(), 1);
  console.log('✓ 结果页与描述出题页均可导出带作答信息的 CSV 和分页 PDF');

  // 6. 设置页同步显示已配置状态
  await go('/me');
  assert.match(await page.locator('.model-link-inline').innerText(), /mock-model/);
  console.log('✓ 我的页显示模型已配置状态');

  // 7. 移动端 AI 内容不横向溢出
  const finalState = await state();
  const iqId = finalState.records.find((r) => r.name === '智商').id;
  const practiceId = finalState.practice[0].id;
  const customPaperId = finalState.papers.find((p) => p.mode === 'custom').id;
  await page.setViewportSize({ width: 390, height: 844 });
  for (const route of [`/result/${iqId}`, `/practice-result/${practiceId}`, '/model', '/assess/quotient/iq', '/builder', `/paper-result/${customPaperId}`]) {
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
