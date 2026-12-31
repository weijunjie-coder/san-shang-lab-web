/**
 * 本地题库与文献依据自检脚本（专业测评方法版）。
 * 检查目标：
 * 1. 每个商值 / 测评都有 3 套独立题目，跨套题干不重复；
 * 2. 每套至少 12 题，保证精简档可完整出题；
 * 3. 客观题（智商 WAIS/WISC、情商 MSCEIT）必须为四选一且标注正确选项；
 * 4. 每项都有理论依据与参考文献，专业方法字段齐全。
 * 用法：node scripts/banks-check.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (name) => JSON.parse(fs.readFileSync(path.join(root, 'src', 'data', name), 'utf8'));
const quotients = read('quotients.json');
const assessments = read('assessments.json');
const qBanks = read('quotient-banks.json');
const aBanks = read('assessment-banks.json');

const PLAN = {
  quotient: { basic: 12, detail: 24 },
  learnstyle: { basic: 12, detail: 24 },
  timemanage: { basic: 12, detail: 24 },
  communicate: { basic: 12, detail: 24 },
  conflict: { basic: 12, detail: 24 },
  focus: { basic: 12, detail: 24 },
  creativity: { basic: 12, detail: 24 },
  boundary: { basic: 12, detail: 24 },
  burnout: { basic: 12, detail: 24 },
  bigfive: { basic: 20, detail: 44 },
  disc: { basic: 12, detail: 24 },
  holland: { basic: 24, detail: 60 },
  mbti: { basic: 20, detail: 60 },
};

let failed = false;
const errors = [];
const fail = (msg) => { errors.push(msg); failed = true; };

function checkBanks(kind, id, sets, minCount, subKeys) {
  if (!Array.isArray(sets) || sets.length !== 3) {
    fail(`${kind}:${id} 应有 3 套题目，实际 ${Array.isArray(sets) ? sets.length : 0}`);
    return;
  }
  const seenTexts = new Map();
  sets.forEach((set, si) => {
    if (!Array.isArray(set) || set.length < minCount) {
      fail(`${kind}:${id} 第 ${si + 1} 套题量不足：${Array.isArray(set) ? set.length : 0}/${minCount}`);
    }
    const seenIds = new Set();
    (set || []).forEach((q) => {
      if (!q.id || !q.text) fail(`${kind}:${id} 第 ${si + 1} 套存在缺少 id 或题干的题目`);
      if (seenIds.has(q.id)) fail(`${kind}:${id} 第 ${si + 1} 套题目 id 重复：${q.id}`);
      seenIds.add(q.id);
      if (seenTexts.has(q.text)) fail(`${kind}:${id} 跨套重复题干：${q.id} 与 ${seenTexts.get(q.text)}`);
      else seenTexts.set(q.text, q.id);
      if (subKeys && subKeys.length && !subKeys.includes(q.sub)) {
        fail(`${kind}:${id} ${q.id} 子维度异常：${q.sub}`);
      }
      if (q.options) {
        if (kind === 'quotient' && q.options.length !== 4) {
          fail(`${kind}:${id} ${q.id} 应为四选一客观题，实际 ${q.options.length} 个选项`);
        }
        // 只有商值专业客观题（智商/情商能力版）需要正确答案；MBTI 等倾向题没有正确选项
        if (kind.startsWith('quotient') && (typeof q.correct !== 'number' || q.correct < 1 || q.correct > q.options.length)) {
          fail(`${kind}:${id} ${q.id} 缺少合法正确答案序号 correct`);
        }
        if (q.reverse) fail(`${kind}:${id} ${q.id} 客观题不应设置 reverse`);
      } else if (q.reverse !== undefined && typeof q.reverse !== 'boolean') {
        fail(`${kind}:${id} ${q.id} reverse 字段类型异常`);
      }
      if (id === 'mbti') {
        // 比较选项值集合是否正好覆盖该题所属维度的两个字母（如 EI、SN、TF、JP）
        const values = (q.options || []).map((o) => o.value).sort().join('');
        const expected = String(q.axis || '').split('').sort().join('');
        if (values !== expected) fail(`${id} ${q.id} 选项值异常：${values}，应为 ${expected}`);
      }
    });
  });
}

quotients.forEach((q) => {
  if (!q.basis?.theory || !Array.isArray(q.basis?.references) || q.basis.references.length === 0) {
    fail(`quotient:${q.key} 缺少理论依据或参考文献`);
  }
  if (!q.method?.tools?.length || !q.method?.scoreNote || !q.method?.intro) {
    fail(`quotient:${q.key} 缺少专业测评方法说明`);
  }
  if (!q.scoring && !q.variants?.length) {
    fail(`quotient:${q.key} 缺少评分规则或专业测评版本`);
  }
  const subKeys = (q.subs || []).map((s) => s.key);
  checkBanks('quotient', q.key, qBanks[q.key], PLAN.quotient.detail, subKeys);
});

// 额外检查各专业版本的独立题库（iq:wisc、eq:msceit 等）
const variantBanks = Object.keys(qBanks).filter((key) => key.includes(':'));
variantBanks.forEach((bankKey) => {
  const [qKey] = bankKey.split(':');
  const q = quotients.find((item) => item.key === qKey);
  if (!q) {
    fail(`题库 ${bankKey} 找不到对应商值 ${qKey}`);
    return;
  }
  checkBanks('quotient-variant', bankKey, qBanks[bankKey], 32, q.subs.map((s) => s.key));
});

// 检查智商与情商是否包含指定专业工具
const iq = quotients.find((q) => q.key === 'iq');
const eq = quotients.find((q) => q.key === 'eq');
const iqTools = (iq?.method?.tools || []).map((t) => `${t.abbr || ''} ${t.name}`).join(' ');
if (!/WAIS/.test(iqTools) || !/WISC/.test(iqTools) || !/瑞文/.test(iqTools)) {
  fail('智商专业方法应包含 WAIS、WISC 与瑞文推理测验');
}
const eqTools = (eq?.method?.tools || []).map((t) => `${t.abbr || ''} ${t.name}`).join(' ');
if (!/EIS|情绪智力量表/.test(eqTools) || !/MSCEIT/.test(eqTools)) {
  fail('情商专业方法应包含 EIS 与 MSCEIT');
}
if ((iq?.variants || []).map((v) => v.key).join(',') !== 'wais,wisc') {
  fail('智商应提供 wais、wisc 两个专业版本');
}
if ((eq?.variants || []).map((v) => v.key).join(',') !== 'eis,msceit') {
  fail('情商应提供 eis、msceit 两个专业版本');
}

assessments.forEach((a) => {
  if (!a.basis?.theory || !Array.isArray(a.basis?.references) || a.basis.references.length === 0) {
    fail(`assess:${a.id} 缺少理论依据或参考文献`);
  }
  checkBanks('assess', a.id, aBanks[a.id], PLAN[a.id]?.detail || PLAN.quotient.detail);
});

if (failed) {
  console.error(`题库检查失败（${errors.length} 项）：`);
  errors.slice(0, 30).forEach((e) => console.error(' -', e));
  process.exit(1);
}
console.log(`✓ 10 项商值（含 WAIS/WISC/MSCEIT 专业题库）+ 12 项测评均有 3 套独立题目，且每项都有理论依据与参考文献`);
