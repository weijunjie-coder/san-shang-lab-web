import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const base = process.env.BASE_URL || 'http://127.0.0.1:4173';
const training = JSON.parse(fs.readFileSync(path.join(root, 'src/data/training.json'), 'utf8'));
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
const clickButton = async (name) => page.getByRole('button', { name }).click();
const link = async (name) => page.getByRole('link', { name }).first().click();

await go('/');
console.log('✓ 看板加载');
assert.equal(await page.locator('.orbit-wrap').count(), 0, '看板应已去掉十商星图板块');
assert.equal(await page.locator('.scrap-card').count(), 0, '未测评时手账板不应钉出任何卡片');
assert.equal(await page.locator('.scrap-empty').isVisible(), true, '未测评时应显示手账空状态');
assert.equal(await page.locator('.daily-fortune-card').count(), 1, '首页应有每日运势卡片');
assert.equal(await page.locator('.assess-card').count(), 0);
assert.equal(await page.locator('.bottom-nav').isVisible(), false);
assert.equal(await page.locator('h1').first().isVisible(), true);
assert.equal(await page.locator('.quick-grid').count(), 0, '看板快捷入口应已全部去掉');
const trio = page.locator('.dash-lower-grid > .paper-card');
assert.equal(await trio.count(), 3, '推荐训练、练习日历、最近记录三个板块应同处一排');
const trioBoxes = await trio.evaluateAll((els) => els.map((el) => { const r = el.getBoundingClientRect(); return { y: r.y, w: r.width }; }));
assert.ok(Math.max(...trioBoxes.map((b) => b.y)) - Math.min(...trioBoxes.map((b) => b.y)) < 2, '三个板块应处于同一横行');
assert.equal(await page.locator('.dash-lower-grid .training-recommend-card').count(), 1, '同排第一个板块应为推荐训练与训练分数');
assert.equal(await page.locator('.dash-lower-grid .activity-card').count(), 1, '同排第二个板块应为练习日历');
assert.equal(await page.locator('.dash-lower-grid .recent-card').count(), 1, '同排第三个板块应为最近记录');

// 每日运势：出生信息统一在「我的 → 编辑资料」里保存，看板与每日运势页自动生成
await go('/me?edit=1');
await page.locator('.profile-birth-block input[type="date"]').fill('2002-08-15');
await page.getByRole('button', { name: /^保存/ }).click();
await go('/');
await page.locator('.daily-fortune-card .fortune-quote').waitFor({ state: 'visible' });
assert.equal((await state()).profile.birthDate, '2002-08-15', '出生信息应保存到本机资料');
assert.equal(await page.locator('.daily-fortune-card .lucky-tag').count(), 5, '今日运势应有幸运色、数字、方位、字母、饰品五项');
assert.match(await page.locator('.daily-fortune-card .fortune-warning').innerText(), /避雷提醒/);
assert.match(await page.locator('.daily-fortune-card .fortune-quote').innerText(), /今日寄语/);
assert.equal(await page.locator('.daily-fortune-card input').count(), 0, '每日运势卡片内不应再出现出生信息表单');
console.log('✓ 每日运势按资料自动生成并展示今日寄语与五样幸运小物');

// 推荐训练做题 + 十商下拉 + 分数组合图（按日期 / 按次数）
assert.equal(await page.locator('.training-recommend-card').count(), 1, '首页应显示推荐训练做题卡片');
assert.equal(await page.locator('.training-recommend-card select option').count(), 10, '下拉应覆盖十商');
assert.equal(await page.locator('.quotient-select span').count(), 0, '下拉旁不应显示多余小字');
assert.equal(await page.locator('.training-recommend-card .combo-chart').count(), 1, '应有折线 + 直方组合图');
assert.equal(await page.locator('.chart-mode-toggle button').count(), 2, '应可切换按日期/按次数');
await page.locator('.training-recommend-card select').selectOption('eq');
assert.match(await page.locator('.training-recommend-card .recommend-code').innerText(), /EQ/);
assert.ok((await page.locator('.training-recommend-card .recommend-body h3').innerText()).length > 0, '应显示推荐题目');
await page.locator('.chart-mode-toggle button', { hasText: '次数' }).click();
assert.match(await page.locator('.training-chart-block .section-kicker').innerText(), /按次数/);
assert.match(await page.locator('.training-chart-foot').innerText(), /单次得分/);
await page.locator('.chart-mode-toggle button', { hasText: '日期' }).click();
assert.match(await page.locator('.training-chart-block .section-kicker').innerText(), /按日期/);
assert.match(await page.locator('.training-chart-foot').innerText(), /当日均分/);
await page.locator('.training-recommend-card select').selectOption('iq');
console.log('✓ 推荐训练做题卡片、十商下拉与双视图组合图');

// 每日运势独立页
await go('/daily');
await page.locator('.fortune-daily-page .fortune-quote').waitFor({ state: 'visible' });
assert.match(await page.locator('.fortune-daily-page .fortune-quote').innerText(), /今日寄语/);
console.log('✓ 每日运势独立页展示今日手账');

// 记录页：自测画像与训练走势板块均已去掉，只保留统计、筛选与记录列表
await go('/records');
assert.equal(await page.locator('.record-portrait-card').count(), 0, '记录页应已去掉自测画像板块');
assert.equal(await page.locator('.record-square').count(), 0, '记录页不应再出现测评正方形格子');
assert.equal(await page.locator('.record-trend-card').count(), 0, '记录页应已去掉训练走势卡片');
assert.equal(await page.locator('.empty-state').isVisible(), true, '没有记录时仍应显示空状态');
console.log('✓ 记录页已去掉自测画像与训练走势板块');

// 测评列表
await go('/assess');
assert.equal(await page.locator('.assess-card:not(.fortune-note-card)').count(), 22, '应有 22 项测评');
assert.equal(await page.locator('.fortune-note-card').count(), 8, '占卜与术数应使用与测评一致的便签卡片展示 8 个分组');
assert.equal(await page.locator('.assess-section').count(), 5, '应有 4 个测评板块和 1 个占卜与术数板块');
assert.equal(await page.locator('.assess-card:not(.fortune-note-card) .assess-emoji svg').count(), 22, '测评图标应使用清晰的矢量图');
assert.equal(await page.locator('.fortune-note-card .assess-emoji svg').count(), 8, '占卜分组图标应使用清晰的矢量图');
assert.equal(await page.locator('.assess-emoji img').count(), 0, '不应再出现低分辨率位图图标');
assert.equal(await page.locator('.fortune-section').count(), 1);
await page.getByRole('tab', { name: /占卜与术数/ }).click();
assert.equal(await page.locator('.fortune-group').count(), 8, '占卜与术数应有 8 个类别');
await page.getByRole('tab', { name: /^全部/ }).click();
console.log('✓ 22 项测评、占卜与术数板块与矢量图标');

// 十商测评介绍：只保留工具卡片、分数区间与必要的核心信息
for (const key of ['iq', 'eq', 'fq', 'aq', 'hq', 'de', 'da', 'mq', 'sq', 'wq']) {
  await go(`/assess/quotient/${key}`);
  assert.equal(await page.locator('.pro-method').count(), 1, `${key} 应有专业测评方法面板`);
  assert.ok((await page.locator('.pro-tool-card').count()) >= 1, `${key} 应列出常用专业测评工具`);
  assert.equal(await page.locator('.pro-note-row').count(), 0, `${key} 不再重复展示分数说明与测评方法小字`);
  assert.equal(await page.locator('.disclaimer-line').count(), 0, `${key} 不再展示底部免责声明`);
}
await go('/assess/quotient/iq');
assert.match(await page.locator('.pro-method').innerText(), /WAIS/);
assert.match(await page.locator('.pro-method').innerText(), /WISC/);
assert.match(await page.locator('.pro-method').innerText(), /瑞文推理测验/);
assert.equal(await page.locator('.pro-band').count(), 7, '智商介绍应展示 7 个韦氏分数区间');
assert.match(await page.locator('.pro-bands').innerText(), /均值 100/);
assert.equal(await page.locator('.variant-card').count(), 2, '智商应可选 WAIS 成人版与 WISC 儿童版');
assert.match(await page.locator('.variant-picker').innerText(), /韦氏智力测评成人版/);
assert.match(await page.locator('.variant-picker').innerText(), /韦氏智力测评儿童版/);
assert.match(await page.locator('.variant-picker').innerText(), /WAIS-IV 结构参考/);
assert.match(await page.locator('.variant-picker').innerText(), /WISC-V 结构参考/);
assert.equal(await page.locator('.variant-card-desc').count(), 0, '版本卡片不应再展示长篇讲解');
assert.equal(await page.locator('.pro-method-disclaimer').count(), 0, '不应再展示长免责声明');
assert.equal(await page.locator('.pro-bands-note').count(), 0, '不应再展示重复区间说明');
assert.equal(await page.locator('.basis-caveat').count(), 0, '理论依据内不再重复免责小字');
await go('/assess/quotient/eq');
assert.match(await page.locator('.pro-method').innerText(), /Schutte/);
assert.match(await page.locator('.pro-method').innerText(), /MSCEIT/);
assert.equal(await page.locator('.variant-card').count(), 2, '情商应可选 EIS 自陈版与 MSCEIT 情景能力版');
await page.locator('.variant-card', { hasText: 'MSCEIT' }).click();
assert.ok((await page.locator('.variant-card.is-active').innerText()).includes('MSCEIT'), '应能切换到 MSCEIT 情景能力版');
await go('/assess/quotient/fq');
assert.equal(await page.locator('.variant-card').count(), 2, '财商应可选理财观念自评与财经知识测验');
assert.match(await page.locator('.variant-picker').innerText(), /财经知识测验/);
console.log('✓ 十商专业测评方法、专业性版本选择与智商 WAIS/WISC 分数区间');

// 完成一次 32 题的智商测评
await go('/assess');
await page.locator('a.assess-card[href="/assess/quotient/iq"]').click();
await page.waitForURL('**/assess/quotient/iq');
assert.equal(await page.locator('.detail-hero h1').innerText(), '智商');
assert.equal(await page.getByText('怎么读结果', { exact: true }).count(), 0, '应移除“怎么读结果”');
assert.equal(await page.getByText('适合什么时候测', { exact: true }).count(), 0, '应移除“适合什么时候测”');
await page.getByRole('button', { name: /本地题库/ }).click();
await page.waitForURL('**/quiz/quotient/iq');
await page.locator('.binary-option').first().waitFor({ state: 'visible' });
assert.equal(await page.locator('.binary-option').count(), 4, 'WAIS 简化版应为四选一客观题');
assert.match(await page.locator('.quiz-count').innerText(), /\/ 32/, '详尽版应使用整套 32 题');
for (let i = 0; i < 32; i += 1) {
  await page.locator('.binary-option').first().click();
  if (i < 31) await page.waitForFunction((n) => document.querySelector('.quiz-count strong')?.textContent?.trim() === n, String(i + 2).padStart(2, '0'));
  else await page.getByRole('button', { name: /提交并查看结果/ }).click();
}
await page.waitForURL('**/result/**');
await page.locator('.result-score-line').waitFor({ state: 'visible' });
assert.match(await page.locator('h1').first().innerText(), /智商/);
assert.match(await page.locator('.result-score-line strong').innerText(), /^\d+$/);
assert.match(await page.locator('.result-score-line').innerText(), /参考指数/, '智商结果应显示非诊断参考指数而非百分制');
assert.match(await page.locator('.result-score-note').innerText(), /答对 \d+ \/ 32 题/, '结果应说明客观题答对数量');
const iqResult = (await state()).records[0].result;
assert.equal(iqResult.variantKey, 'wais', '应记录采用的 WAIS 版本');
assert.ok(iqResult.overall >= 40 && iqResult.overall <= 160, '韦氏估算标准分应在合理区间');
assert.equal((await state()).records.length, 1);
assert.equal(await page.locator('.dim-row').count(), 4, '结果应有四个子维度');
assert.equal(await page.locator('.action-item').count(), 3, '结果应有三条行动建议');
console.log('✓ 完成 WAIS 成人版测评并按标准分与区间解读', await page.locator('.result-score-line strong').innerText());

// 首页手账板更新
await go('/');
assert.equal(await page.locator('.orbit-bubble').count(), 0, '看板不应再出现十商星图气泡');
assert.equal(await page.locator('.scrap-card').count(), 1, '只应钉出已测评的项目');
assert.match(await page.locator('.scrap-card').first().innerText(), /智商/);
assert.match(await page.locator('.scrap-card .scrap-value').first().innerText(), /^\d+分$/);
assert.equal(await page.locator('.scrap-empty').count(), 0, '有测评后不应再显示空状态');
console.log('✓ 首页星图同步最新得分');

// 情境训练
await go('/train');
assert.equal(await page.locator('.train-card').count(), 18, '应有 18 项训练');
await page.locator('a.train-card[href="/train/eq"]').click();
await page.waitForURL('**/train/eq');
await page.locator('.scene-card').first().waitFor({ state: 'visible' });
assert.equal(await page.locator('.scene-card').count(), 8, '每项应有 8 个情境');
await page.locator('.scene-card').first().click();
await page.waitForURL('**/train/eq/**');
await page.locator('#practice-answer').waitFor({ state: 'visible' });
const eqScene = training.items.find((it) => it.key === 'eq').scenes[0];
await page.locator('#practice-answer').fill(eqScene.question.model.say);
await page.getByRole('button', { name: /看看我的回答/ }).click();
await page.waitForURL('**/practice-result/**');
await page.locator('.practice-result-hero').waitFor({ state: 'visible' });
assert.equal((await state()).practice.length, 1);
assert.ok((await state()).practice[0].evaluation.score > 0, '训练评分应大于 0');
assert.ok(await page.locator('.feedback-card').count() >= 2);
console.log('✓ 情境训练完成并评分', (await state()).practice[0].evaluation.score);

// 首页推荐训练卡片同步训练分数与时长
await go('/');
await page.locator('.training-recommend-card select').selectOption('eq');
assert.ok(await page.locator('.training-recommend-card .combo-chart rect').count() >= 1, '训练后应出现当日分数直方图');
const barLabels = await page.locator('.training-recommend-card .combo-chart .chart-bar-label').evaluateAll((els) => els.map((el) => el.textContent || ''));
assert.ok(barLabels.length >= 1 && barLabels.every((t) => /^\d+$/.test(t.trim())), '直方图柱顶应标记分数');
assert.match(await page.locator('.training-recommend-card .training-chart-stat').innerText(), /1 次/);
console.log('✓ 推荐训练卡片同步训练分数与时长');

// 记录页
await go('/records');
assert.equal(await page.locator('.record-row').count(), 2, '应显示 1 条测评 + 1 条训练');
assert.equal(await page.locator('.record-group').count(), 1);
assert.equal(await page.locator('.record-portrait-card').count(), 0, '记录页不应再出现自测画像卡片');
assert.equal(await page.locator('.record-trend-card').count(), 0, '记录页不应再出现训练走势卡片');
console.log('✓ 记录页汇总测评与训练记录');

// 自主出题
await go('/builder');
await page.getByRole('button', { name: '5 题' }).click();
await page.getByRole('button', { name: /开始组卷/ }).click();
await page.waitForURL('**/paper-run');
await page.locator('.quiz-card').waitFor({ state: 'visible' });
for (let i = 0; i < 5; i += 1) {
  if (await page.locator('.binary-option').count()) await page.locator('.binary-option').first().click();
  else await page.locator('.likert-option').nth(2).click();
  if (i < 4) await page.waitForFunction((n) => document.querySelector('.quiz-count strong')?.textContent?.trim() === n, String(i + 2).padStart(2, '0'));
  else await page.getByRole('button', { name: /生成我的画像/ }).click();
}
await page.waitForURL('**/paper-result/**');
await page.locator('.paper-result-hero').waitFor({ state: 'visible' });
assert.equal((await state()).papers.length, 1);
assert.ok(await page.locator('.paper-highlight-card').count() >= 1, '自主出题应生成画像亮点');
console.log('✓ 自主出题组卷、答题与画像');

// MBTI 20 题完整流程
await go('/assess/assess/mbti');
await page.getByRole('button', { name: /本地题库/ }).click();
await page.waitForURL('**/quiz/assess/mbti');
await page.locator('.binary-option').first().waitFor({ state: 'visible' });
for (let i = 0; i < 20; i += 1) {
  await page.locator('.binary-option').first().click();
  if (i < 19) await page.waitForFunction((n) => document.querySelector('.quiz-count strong')?.textContent?.trim() === n, String(i + 2).padStart(2, '0'));
  else await page.getByRole('button', { name: /提交并查看结果/ }).click();
}
await page.waitForURL('**/result/**');
assert.match(await page.locator('.mbti-type-line strong').innerText(), /^[EI][SN][TF][JP]$/);
console.log('✓ MBTI 测评生成类型', await page.locator('.mbti-type-line strong').innerText());

// 记录页：测评、训练、自主出题和 MBTI 都进入统一记录列表
await go('/records');
assert.equal(await page.locator('.record-row').count(), 4, '应显示智商、训练、自主出题与 MBTI 四条记录');
assert.equal(await page.locator('.record-portrait-card').count(), 0, '记录页保持不显示自测画像板块');
console.log('✓ 记录页汇总各类记录');

// 16 型图鉴
await go('/types');
assert.equal(await page.locator('.mbti-group').count(), 4, '应按 NT/NF/SJ/SP 四组展示');
assert.equal(await page.locator('.mbti-card').count(), 16);
await page.locator('.mbti-card').first().click();
await page.locator('.modal-card').waitFor({ state: 'visible' });
await page.locator('.modal-head .icon-button').click();
console.log('✓ 16 型人格图鉴（四组分区）');

// 趋势页、设置、深色
await go('/trend?key=iq');
assert.equal(await page.locator('.trend-chart-card').count(), 1);
await go('/me');
assert.equal(await page.locator('.quotient-tile.is-on').count(), 1);
const tileSizes = await page.locator('.quotient-tile').evaluateAll((els) => els.map((el) => { const r = el.getBoundingClientRect(); return `${Math.round(r.width)}x${Math.round(r.height)}`; }));
assert.equal(new Set(tileSizes).size, 1, `商值地图 10 个单元格尺寸应统一：${[...new Set(tileSizes)].join(', ')}`);
assert.equal(await page.locator('.quotient-tile-icon').count(), 10, '每个商值单元格都应有图标');
assert.equal(await page.locator('.profile-stat').count(), 3, '我的页顶部个人卡应并排展示三项统计');
await page.getByRole('button', { name: '深色' }).click();
assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), 'dark');
await page.getByRole('button', { name: '浅色' }).click();
assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), 'light');
await page.getByRole('button', { name: '大', exact: true }).click();
assert.equal(await page.evaluate(() => document.documentElement.dataset.font), 'large');
await page.getByRole('button', { name: '标准' }).click();
console.log('✓ 趋势、档案与显示设置');

// 记录删除确认
await go('/records');
const before = (await state()).practice.length;
await page.locator('.record-row:has-text("情境训练") .record-delete').first().click();
await page.waitForTimeout(100);
assert.equal((await state()).practice.length, before - 1, '删除记录应同步到本机状态');
console.log('✓ 删除记录');

// 首页推荐训练卡：多日训练数据仍显示分数柱、数值标签并支持按次数视图
await page.evaluate(() => {
  const st = JSON.parse(localStorage.getItem('zihua-web-state-v1'));
  const now = Date.now();
  const mk = (id, daysAgo, score) => ({
    id,
    type: 'practice',
    ts: now - daysAgo * 86400000,
    dim: 'eq',
    dimName: '情商',
    sceneKey: 'criticized',
    sceneName: '沟通与关系',
    questionTitle: '趋势测试题',
    answer: '记录页趋势可视化测试作答内容',
    evaluation: { tooShort: false, charCount: 60, score, level: { label: '不错', text: '' }, hits: [], misses: [], risks: [], summary: '', coverage: { hit: 1, total: 3 } },
  });
  st.practice = [mk('trend1', 3, 55), mk('trend2', 2, 62), mk('trend3', 1, 70)];
  localStorage.setItem('zihua-web-state-v1', JSON.stringify(st));
});
await go('/records');
assert.equal(await page.locator('.record-trend-card').count(), 0, '记录页不再显示训练走势卡片');
await go('/');
await page.locator('.training-recommend-card select').selectOption('eq');
await page.waitForTimeout(250);
assert.equal(await page.locator('.training-recommend-card .combo-chart rect').count(), 3, '三个训练日应有三根分数柱');
assert.equal(await page.locator('.training-recommend-card .chart-bar-label').count(), 3, '每根柱子顶部都应有分值');
await page.locator('.training-recommend-card .chart-mode-toggle button', { hasText: '次数' }).click();
assert.match(await page.locator('.training-recommend-card .training-chart-foot').innerText(), /单次得分/);
console.log('✓ 推荐训练卡组合图（按日期/按次数 + 柱顶分值）');

// 移动端路由 + 无横向溢出
const mobile = await context.newPage();
await mobile.setViewportSize({ width: 390, height: 844 });
for (const route of ['/', '/assess', '/assess/quotient/iq', '/train', '/train/eq', '/records', '/model', '/me', '/trend', '/daily', '/types', '/builder']) {
  await mobile.goto(base + route, { waitUntil: 'networkidle' });
  const width = await mobile.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
  assert.ok(width.sw <= width.cw + 1, `${route} 在 390px 出现横向溢出: ${JSON.stringify(width)}`);
}
assert.equal(await mobile.locator('.bottom-nav').isVisible(), true);
console.log('✓ 390px 移动端全路由无横向溢出');
await mobile.close();

assert.deepEqual(errors, [], `浏览器出现错误: ${errors.join('\n')}`);
console.log('\n全部冒烟测试通过');
if (process.env.SMOKE_STATE_OUT) await context.storageState({ path: process.env.SMOKE_STATE_OUT });
await browser.close();
