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
assert.equal(await page.locator('.dash-cta').count(), 0, '看板右上角不再保留开始一项测评按钮');
assert.equal(await page.getByRole('link', { name: /开始一项测评/ }).count(), 0, '看板不应再出现开始一项测评入口');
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
assert.equal(await page.locator('.daily-fortune-card .fortune-warning-icon').count(), 0, '避雷提醒左侧不应再有盾牌图标');
assert.equal(await page.locator('.daily-fortune-card input').count(), 0, '每日运势卡片内不应再出现出生信息表单');
console.log('✓ 每日运势按资料自动生成并展示今日寄语与五样幸运小物');

// 推荐训练做题 + 十商下拉 + 分数趋势按钮入口
assert.equal(await page.locator('.training-recommend-card').count(), 1, '首页应显示推荐训练做题卡片');
assert.equal(await page.locator('.training-recommend-card select option').count(), 10, '下拉应覆盖十商');
assert.equal(await page.locator('.quotient-select span').count(), 0, '下拉旁不应显示多余小字');
assert.equal(await page.locator('.training-recommend-card .training-chart-block').count(), 0, '看板不再内嵌趋势图');
const trendEntry = page.locator('.training-recommend-card .trend-entry-btn');
assert.equal(await trendEntry.count(), 1, '推荐训练卡底部应有分数趋势按钮');
assert.equal(await trendEntry.getAttribute('href'), '/trend?key=iq', '趋势按钮应带入当前选中的商值');
await page.locator('.training-recommend-card select').selectOption('eq');
assert.match(await page.locator('.training-recommend-card .recommend-code').innerText(), /EQ/);
assert.ok((await page.locator('.training-recommend-card .recommend-body h3').innerText()).length > 0, '应显示推荐题目');
assert.equal(await trendEntry.getAttribute('href'), '/trend?key=eq', '切换商值后趋势按钮应跟随更新');
await trendEntry.click();
await page.waitForURL('**/trend?key=eq');
assert.match(await page.locator('.trend-page h1').innerText(), /成长趋势/);
assert.equal(await page.locator('.trend-picker-row button').count(), 14, '趋势页应覆盖 10 个商值与 4 个百分制量表');
await go('/');
await page.locator('.training-recommend-card select').selectOption('iq');
console.log('✓ 推荐训练做题卡片、十商下拉与分数趋势按钮入口');

// 每日运势独立页
await go('/daily');
await page.locator('.fortune-daily-page .fortune-quote').waitFor({ state: 'visible' });
assert.match(await page.locator('.fortune-daily-page .fortune-quote').innerText(), /今日寄语/);
assert.match(await page.locator('.fortune-daily-page .fortune-warning').innerText(), /避雷提醒/);
// 今日寄语与避雷提醒去掉旋转与图标后，两块内容左边缘与标题起点应互相对齐
const align = await page.evaluate(() => {
  const q = document.querySelector('.fortune-daily-page .fortune-quote');
  const w = document.querySelector('.fortune-daily-page .fortune-warning');
  const qp = document.querySelector('.fortune-daily-page .fortune-quote p');
  const wp = document.querySelector('.fortune-daily-page .fortune-warning p');
  const qLabel = document.querySelector('.fortune-daily-page .fortune-quote .fortune-label');
  const wLabel = document.querySelector('.fortune-daily-page .fortune-warning > div > span');
  const box = (el) => { const r = el.getBoundingClientRect(); return { x: r.x, y: r.y }; };
  return {
    iconCount: document.querySelectorAll('.fortune-warning-icon').length,
    boxDx: Math.abs(box(q).x - box(w).x),
    labelDx: Math.abs(box(qLabel).x - box(wLabel).x),
    textDx: Math.abs(box(qp).x - box(wp).x),
    gapDiff: Math.abs((box(qp).y - box(qLabel).y) - (box(wp).y - box(wLabel).y)),
  };
});
assert.equal(align.iconCount, 0, '每日运势页避雷提醒不应再渲染盾牌图标');
assert.ok(align.boxDx <= 1, `今日寄语与避雷提醒卡片左边缘未对齐：${align.boxDx}`);
assert.ok(align.labelDx <= 1, `两块标签左边缘未对齐：${align.labelDx}`);
assert.ok(align.textDx <= 1, `两块正文左边缘未对齐：${align.textDx}`);
assert.ok(align.gapDiff <= 1, `标签与正文的间距不一致：${align.gapDiff}`);
console.log('✓ 每日运势独立页展示今日手账，今日寄语与避雷提醒已对齐并去掉盾牌图标');

// 记录页：自测画像与训练走势板块均已去掉，只保留统计、筛选与记录列表
await go('/records');
assert.equal(await page.locator('.record-portrait-card').count(), 0, '记录页应已去掉自测画像板块');
assert.equal(await page.locator('.record-square').count(), 0, '记录页不应再出现测评正方形格子');
assert.equal(await page.locator('.record-trend-card').count(), 0, '记录页应已去掉训练走势卡片');
assert.equal(await page.locator('.empty-state').isVisible(), true, '没有记录时仍应显示空状态');
console.log('✓ 记录页已去掉自测画像与训练走势板块');

// 测评列表
await go('/assess');
assert.equal(await page.locator('.assess-card:not(.fortune-note-card):not(.fortune-group-card)').count(), 22, '应有 22 项测评');
assert.equal(await page.locator('.fortune-group-card').count(), 8, '占卜与术数应先展示 8 个人生主题卡片');
assert.equal(await page.locator('.fortune-note-card').count(), 0, '主列表不直接摊开 32 项工具');
assert.equal(await page.locator('.assess-section').count(), 5, '应有 4 个测评板块和 1 个占卜与术数板块');
assert.equal(await page.locator('.assess-card:not(.fortune-note-card):not(.fortune-group-card) .assess-emoji svg').count(), 22, '测评图标应使用清晰的矢量图');
assert.equal(await page.locator('.fortune-group-card .assess-emoji svg').count(), 8, '主题卡片图标应使用清晰的矢量图');
assert.equal(await page.locator('.assess-emoji img').count(), 0, '不应再出现低分辨率位图图标');
assert.equal(await page.locator('.fortune-section').count(), 1);
// 测评卡片的便签色应按 5 色循环错开：第一行四张互不相同，且同一列上下两行不同色
const gridTints = await page.evaluate(() => {
  const grid = document.querySelector('.assess-grid');
  if (!grid) return [];
  return Array.from(grid.querySelectorAll(':scope > .assess-card')).slice(0, 8).map((el) => getComputedStyle(el).backgroundColor);
});
assert.ok(gridTints.length >= 8, '第一个测评网格应至少有 8 张卡片');
assert.equal(new Set(gridTints.slice(0, 4)).size, 4, `第一行四张卡片应使用四种不同便签色：${gridTints.slice(0, 4).join(' / ')}`);
assert.notEqual(gridTints[0], gridTints[4], '第一列上下两张卡片不应同色');
assert.notEqual(gridTints[1], gridTints[5], '第二列上下两张卡片不应同色');
assert.notEqual(gridTints[2], gridTints[6], '第三列上下两张卡片不应同色');
assert.notEqual(gridTints[3], gridTints[7], '第四列上下两张卡片不应同色');
const firstFortuneHref = await page.locator('.fortune-group-card').first().getAttribute('href');
assert.equal(firstFortuneHref, '/fortune?group=life', '点击人生主题应进入该主题的子卡片页');
await page.locator('.fortune-group-card').first().click();
await page.waitForURL('**/fortune?group=life');
assert.equal(await page.locator('.fortune-page h1').innerText(), '人生主题');
assert.equal(await page.locator('.fortune-note-card').count(), 3, '人生主题下应有姻缘、事业、财运三张子卡片');
const lifeSubNames = await page.locator('.fortune-note-card h3').allTextContents();
assert.deepEqual(lifeSubNames, ['姻缘', '事业', '财运']);
assert.equal(await page.locator('.fortune-note-card').first().getAttribute('href'), '/fortune/marriage');
await page.locator('.fortune-note-card').first().click();
await page.waitForURL('**/fortune/marriage');
assert.match(await page.locator('h1').first().innerText(), /姻缘/);
await go('/assess');
await page.getByRole('tab', { name: /占卜与术数/ }).click();
assert.equal(await page.locator('.fortune-group-card').count(), 8, '占卜筛选下保留 8 个人生主题卡片');
assert.equal(await page.locator('.fortune-note-card').count(), 0, '主题卡片页不直接展示子工具');
assert.equal(await page.locator('.fortune-group').count(), 0, '不再展示旧的手风琴分组目录');
await page.getByRole('tab', { name: /^全部/ }).click();
console.log('✓ 22 项测评与占卜与术数 8 主题 / 子卡片两级入口');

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

// 自定义情境：添加、在无模型时用通用备用题、删除（不动练习记录）
await go('/train/eq');
await page.getByRole('button', { name: /添加情境/ }).click();
await page.locator('#custom-scene-name').fill('和领导争取资源');
await page.getByRole('button', { name: '添加', exact: true }).click();
await page.locator('.scene-card.is-custom').waitFor({ state: 'visible' });
assert.equal(await page.locator('.scene-card.is-custom').count(), 1, '应显示新加的自定义情境');
assert.match(await page.locator('.scene-card.is-custom').innerText(), /和领导争取资源/);
assert.match(await page.locator('.scene-card.is-custom .scene-custom-tag').innerText(), /我加的/);
const customState = await state();
assert.equal(customState.customScenes.eq.length, 1, '自定义情境应写入本机状态');
assert.equal(customState.customScenes.eq[0].name, '和领导争取资源');
await page.locator('.scene-card.is-custom').click();
await page.waitForURL('**/train/eq/c**');
await page.locator('#practice-answer').waitFor({ state: 'visible', timeout: 5000 });
assert.equal(await page.locator('.practice-source-note').count(), 1, '无模型时自定义情境应回退到通用备用题');
await go('/train/eq');
assert.equal(await page.locator('.scene-card').count(), 9, '加入自定义情境后应有 9 张情境卡');
await page.locator('.scene-delete-btn').click();
await page.waitForTimeout(150);
assert.equal(await page.locator('.scene-card.is-custom').count(), 0, '删除后自定义情境应从列表移除');
assert.equal((await state()).customScenes.eq.length, 0, '删除后本机自定义情境应为空');
console.log('✓ 自定义情境：添加、无模型备用题、删除');

// 情境训练
await go('/train');
assert.equal(await page.locator('.training-overview').count(), 0, '情境训练页应去掉「共 144 个场景」板块');
assert.equal(await page.getByText(/共 \d+ 个场景/).count(), 0, '不应再出现场景总数提示条');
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

// 首页推荐训练卡片保留分数趋势入口
await go('/');
assert.equal(await page.locator('.training-recommend-card .trend-entry-btn').count(), 1, '训练后仍保留分数趋势按钮入口');
assert.equal(await page.locator('.training-recommend-card .training-chart-block').count(), 0, '看板不再展示训练组合图');
console.log('✓ 推荐训练卡片保留分数趋势入口');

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

// 性格与职业板块：大五人格 / DISC / 霍兰德都能从详情页进入对应图鉴，支持分区筛选与点卡片看详情
for (const [testId, title, groupCount, cardCount] of [
  ['bigfive', '大五人格图鉴', 5, 10],
  ['disc', 'DISC 行为风格图鉴', 2, 4],
  ['holland', '霍兰德职业兴趣图鉴', 3, 6],
]) {
  await go(`/assess/assess/${testId}`);
  const entry = page.locator('.types-entry');
  assert.equal(await entry.count(), 1, `${testId} 详情页应有图鉴入口卡片`);
  assert.equal(await entry.getAttribute('href'), `/atlas/${testId}`, `${testId} 图鉴入口应指向对应图鉴`);
  await entry.click();
  await page.waitForURL(`**/atlas/${testId}`);
  assert.equal(await page.locator('.types-heading h1').innerText(), title);
  assert.equal(await page.locator('.atlas-group').count(), groupCount, `${testId} 图鉴分区数量`);
  assert.equal(await page.locator('.atlas-card').count(), cardCount, `${testId} 图鉴卡片数量`);
  await page.locator('.type-filter button').nth(1).click();
  assert.equal(await page.locator('.atlas-group').count(), 1, `${testId} 图鉴筛选后只显示对应分区`);
  await page.locator('.atlas-card').first().click();
  await page.locator('.modal-card').waitFor({ state: 'visible' });
  assert.ok((await page.locator('.atlas-detail .type-detail-desc').innerText()).length > 20, `${testId} 图鉴卡片应能打开详情弹窗`);
  await page.locator('.modal-head .icon-button').click();
}
console.log('✓ 性格与职业三套图鉴（大五人格 / DISC / 霍兰德）');

// 情商 / 财商详情页：版本卡不再带「简化 / 模拟 / 非官方」等括号说明；情商三张方法卡单行铺满且标题不折行
await go('/assess/quotient/eq');
const eqVariants = await page.locator('.variant-list').innerText();
assert.equal(/（[^）]*(?:简化|模拟|非官方)[^）]*）/.test(eqVariants), false, '情商版本卡不应再出现简化/模拟/非官方括号标签');
const eqTools = await page.locator('.pro-tool-top strong').evaluateAll((els) => els.map((el) => ({ whiteSpace: getComputedStyle(el).whiteSpace, height: Math.round(el.getBoundingClientRect().height) })));
assert.equal(eqTools.length, 3, '情商应有三个专业测评方法');
assert.ok(eqTools.every((t) => t.whiteSpace === 'nowrap' && t.height < 30), '专业测评方法名称应保持单行不折行');
await go('/assess/quotient/fq');
const fqVariants = await page.locator('.variant-list').innerText();
assert.equal(/（[^）]*(?:简化|模拟|非官方)[^）]*）/.test(fqVariants), false, '财商版本卡不应再出现简化/模拟/非官方括号标签');
console.log('✓ 情商 / 财商版本标签清理与方法卡单行布局');

// 训练详情页头图复用对应测评详情页的手账背景图
await go('/train/iq');
const trainHeroBg = await page.locator('.train-item-hero').evaluate((el) => getComputedStyle(el).getPropertyValue('--hero-bg'));
assert.match(trainHeroBg, /\/assets\/hero\/iq\.webp/, '智商训练详情页应复用智商测评头图背景');
const trainHeroImage = await page.locator('.train-item-hero').evaluate((el) => getComputedStyle(el).backgroundImage);
assert.match(trainHeroImage, /\/assets\/hero\/iq\.webp/, '训练头图背景应实际渲染测评头图');
console.log('✓ 训练详情页复用测评头图背景');

// 分数趋势页：覆盖十商标准分/满分刻度与百分制量表
await go('/trend?key=iq');
assert.equal(await page.locator('.trend-chart-card').count(), 1);
const iqTicks = await page.locator('.trend-chart-card .chart-tick').allTextContents();
assert.ok(iqTicks.includes('160'), '智商趋势纵轴应按韦氏标准分量程显示到 160');
await page.evaluate(() => {
  const st = JSON.parse(localStorage.getItem('zihua-web-state-v1'));
  const now = Date.now();
  const mk = (id, daysAgo, percent, label) => ({
    id,
    type: 'assessment',
    kind: 'assess',
    assessmentId: 'focus',
    name: '专注力测评',
    code: 'FA',
    section: 'study',
    ts: now - daysAgo * 86400000,
    tier: 'basic',
    setIndex: 0,
    answers: {},
    result: { mode: 'scale', complete: true, percent, level: { label, text: '测试区间说明' }, summary: '最近专注状态摘要', tip: '保持固定学习时段。' },
  });
  st.records.push(mk('focus-1', 3, 52, '时好时坏'), mk('focus-2', 0, 68, '较稳定'));
  localStorage.setItem('zihua-web-state-v1', JSON.stringify(st));
});
await go('/trend?key=focus');
assert.match(await page.locator('.trend-picker-row button.is-active').innerText(), /FA/);
assert.equal(await page.locator('.trend-stat').first().locator('strong').innerText(), '68/100');
assert.equal(await page.locator('.trend-scale-summary').innerText(), '最近专注状态摘要');
assert.equal(await page.locator('.trend-history-row').count(), 2, '专注力趋势应展示两次历史记录');
await go('/me');
assert.equal(await page.locator('.bulb-item').count(), 14, '分数灯串应串起十商与 4 个百分制量表');
assert.equal(await page.locator('.light-wire path').count(), 1, '所有灯泡应挂在同一根灯线上');
assert.equal(await page.locator('.light-master, [role="switch"]').count(), 0, '分数灯串不再保留总开关按钮');
const bulbArt = await page.locator('.bulb-art').evaluateAll((els) => els.map((el) => ({ src: el.getAttribute('src'), ok: el.complete && el.naturalWidth > 0 })));
assert.equal(bulbArt.length, 14, '每个灯泡都应使用同一款灯泡贴纸图');
assert.ok(bulbArt.every((a) => a.src === '/assets/bulb-yellow.png' && a.ok), '灯泡贴纸图应加载成功');
assert.equal(await page.locator('.bulb-item.is-lit').count(), 2, '已出分的智商与专注力灯泡应点亮');
assert.equal(await page.locator('.bulb-item.is-dark').count(), 12, '未测评的灯泡应保持不亮');
assert.equal(await page.locator('.bulb-score.is-empty').count(), 12, '未测评的灯泡应显示未测');
const bulbNames = await page.locator('.bulb-name').evaluateAll((els) => els.map((el) => { const r = el.getBoundingClientRect(); return { left: r.left, right: r.right }; }));
assert.ok(bulbNames.every((r, i) => i === 0 || r.left >= bulbNames[i - 1].right + 1), '灯泡下的测评名称不应互相重叠');
const bulbIntensity = () => page.locator('.bulb-item').evaluateAll((els) => els.map((el) => Number(el.style.getPropertyValue('--intensity'))));
const intensities = await bulbIntensity();
assert.ok(intensities.every((v, i) => i === 0 || i === 10 ? v > 0 && v <= 1 : v === 0), '有分数的灯泡按分数获得亮度，未测为 0');
assert.ok(intensities[10] > intensities[0], '量表得分占比更高时灯泡应更亮');
// 所有灯泡的光晕都必须是同一种暖黄光，且未测灯泡光晕完全透明
const haloStyles = await page.locator('.bulb-halo').evaluateAll((els) => els.map((el) => ({ bg: getComputedStyle(el).backgroundImage, opacity: Number(getComputedStyle(el).opacity) })));
assert.equal(new Set(haloStyles.map((h) => h.bg)).size, 1, '所有灯泡应统一使用黄光');
assert.match(haloStyles[0].bg, /255,\s*242,\s*176|255,\s*214,\s*86|255,\s*190,\s*42/, '光晕颜色应为暖黄色');
assert.equal(haloStyles[0].opacity > 0, true, '已测灯泡应有黄光光晕');
assert.equal(haloStyles[1].opacity, 0, '未测灯泡光晕应完全透明');
const artFilters = await page.locator('.bulb-art').evaluateAll((els) => els.map((el) => getComputedStyle(el).filter));
assert.match(artFilters[1], /grayscale\(1\)/, '未测灯泡应去色不亮');
assert.match(artFilters[0], /brightness\(/, '已测灯泡应带亮度黄光');
const artTransforms = await page.locator('.bulb-art').evaluateAll((els) => els.map((el) => getComputedStyle(el).transform));
assert.ok(artTransforms.every((t) => /^matrix\(-1,/.test(t)), '所有灯泡应倒置 180° 挂在灯线上');
assert.equal(await page.locator('.last-activity').count(), 0, '分数灯串底部不再显示最近一条记录');
assert.equal(await page.locator('.light-overview').getByText(/最近一条记录/).count(), 0, '灯串卡片内不应再出现最近一条记录文案');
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

// 看板分数趋势入口：带入选中商值，趋势页可切换到百分制量表
await go('/');
const dashTrend = page.locator('.training-recommend-card .trend-entry-btn');
await page.locator('.training-recommend-card select').selectOption('eq');
assert.equal(await dashTrend.getAttribute('href'), '/trend?key=eq', '看板趋势按钮应带入当前选中的商值');
await dashTrend.click();
await page.waitForURL('**/trend?key=eq');
assert.equal(await page.locator('.empty-state').count(), 1, '情商没有测评记录时应显示空状态');
await page.locator('.trend-picker-row button', { hasText: 'FA' }).click();
assert.equal(await page.locator('.trend-history-row').count(), 2, '切换到专注力标签应展示百分制量表趋势');
console.log('✓ 看板趋势入口跳转与趋势页多测评切换');

// 移动端路由 + 无横向溢出
const mobile = await context.newPage();
await mobile.setViewportSize({ width: 390, height: 844 });
for (const route of ['/', '/assess', '/assess/quotient/iq', '/assess/quotient/eq', '/assess/assess/bigfive', '/atlas/bigfive', '/atlas/disc', '/atlas/holland', '/train', '/train/eq', '/train/iq', '/records', '/model', '/me', '/trend', '/daily', '/types', '/builder']) {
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
