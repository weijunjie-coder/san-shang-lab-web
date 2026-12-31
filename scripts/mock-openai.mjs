#!/usr/bin/env node
/**
 * 仅用于本地测试的 OpenAI 兼容模拟接口。
 * 例：node scripts/mock-openai.mjs  → http://127.0.0.1:48999/v1
 * 它不会真正调用任何模型，也不用于生产环境。
 */
import http from 'node:http';

const port = Number(process.env.MOCK_PORT || 48999);

function contentText(content) {
  if (typeof content === 'string') return content;
  if (!Array.isArray(content)) return '';
  return content.map((part) => {
    if (typeof part === 'string') return part;
    if (part && part.type === 'text') return String(part.text || '');
    if (part && part.type === 'image_url') return '[image]';
    return '';
  }).join('\n');
}

function contentFor(messages) {
  const system = messages.filter((m) => m.role === 'system').map((m) => contentText(m.content)).join('\n');
  const user = messages.filter((m) => m.role === 'user').map((m) => contentText(m.content)).join('\n');
  const hasImage = messages.some((m) => Array.isArray(m.content) && m.content.some((p) => p && p.type === 'image_url'));

  if (system.includes('连接测试助手')) return '连接成功';
  if (system.includes('占卜与术数解读助手')) {
    return JSON.stringify({
      title: '把这次结果讲成大白话',
      summary: '你正在认真看眼前这一步。这次的结果更像一面镜子，提醒你先分清自己能掌控的部分，再把注意力放回今天能做的事。',
      sections: [
        { title: '核心信息', body: '这次解读的依据来自本地规则的测算结果。先记住最有帮助的那条线索，不需要把所有术语都记住。', evidence: '来自本次本地结果摘要', detail: ['先看眼前这一步'] },
        { title: '关系与相处', body: '在人与人的关系里，先确认彼此在意的点，再表达你的想法，会比急着给结论更有帮助。', evidence: '传统象意', detail: [] },
        { title: '事业与方向', body: '把目标拆成今天能完成的一小步，先做起来，再根据反馈调整方向。', evidence: '本地结果提示', detail: ['先完成一件小事'] },
        { title: '生活提醒', body: '给自己留一点缓冲时间，保持作息和节奏，重要的事不必一次决定。', evidence: '传统提醒', detail: [] },
      ],
      actions: ['把眼下最在意的一件事写下来', '今天先推进其中最小的一步'],
    });
  }
  if (system.includes('为情境训练设计 1 道新题')) {
    const sceneName = (system.match(/指定情境：「([^」]+)」/) || user.match(/指定情境：「([^」]+)」/) || [])[1] || '自定义情境';
    const task = (system.match(/作答要求「([^」]+)」/) || [])[1] || '写下你具体会怎么说';
    return JSON.stringify({
      title: `在${sceneName}时怎么开口`,
      sceneTag: sceneName,
      scene: `周三下午，你遇到「${sceneName}」的情况：对方有自己的安排，你手里也有具体的难处。你需要在不让关系变僵的前提下，把情况和请求说清楚。`,
      task,
      minutes: 3,
      cueLabels: ['先说清事实', '讲出自己的影响', '提出具体请求'],
      riskLabels: ['直接指责对方', '只说情绪不给请求'],
      model: {
        think: '先说客观事实，再说自己的顾虑，接着提出一个具体可执行的请求，并给对方回应和说明困难的空间。',
        say: '我想先和你确认一下现在的情况。我对这件事有一点顾虑，能不能今天下班前一起对一下？如果时间不方便，你告诉我什么时候合适。',
        tip: '把请求说具体，也给对方一个能回答的机会。',
      },
    });
  }
  if (system.includes('手相解读师傅')) {
    return hasImage
      ? '掌型与整体气质\n你的掌心纹路清晰，掌型偏方中有柔，整体呈现出做事有条理、愿意承担的一面。\n\n姻缘与婚姻\n你在关系里更看重稳定与回应，适合把真实感受直接说出来。\n\n性格倾向\n你通常先观察再行动，熟悉之后会展现热情与坚持。\n\n事业与方向\n适合需要耐心、条理与长期投入的方向，遇到变化时先抓重点。\n\n健康与状态\n日常留意休息与放松，给眼睛和肩颈留出休息的时间。'
      : '没有收到图片，暂时无法辨认手掌照片。';
  }
  if (system.includes('阳宅解读师傅')) {
    return hasImage
      ? '格局与整体\n户型整体方正，主要空间分布较清楚，适合分区明确地安排日常活动。\n\n采光与通风\n保持南北主要窗门的通风路线，避免用家具挡住采光面。\n\n动线安排\n入户到客厅的动线尽量保持畅通，常用物品放在顺手的位置。\n\n居住舒适度\n休息区与活动区适当分开，会让日常起居更从容。'
      : '没有收到图片，暂时无法辨认户型图。';
  }
  if (system.includes('中文描述出题助手')) {
    // 描述出题：按用户提示里的「本批题量」返回对应数量的四选一模拟题
    const count = Number((user.match(/本批题量：(\d+)/) || [])[1] || 10);
    const questions = Array.from({ length: count }, (_, i) => ({
      text: `模拟描述题 ${i + 1}：阅读题干后，请选出最符合要求的一项。`,
      options: ['选项 A', '选项 B', '选项 C', '选项 D'],
      answer: (i % 4) + 1,
    }));
    return JSON.stringify({ title: '模拟描述出题卷', questions });
  }
  if (system.includes('中文专业测评出题助手') || system.includes('中文自评量表出题助手')) {
    const count = Number((user.match(/题量：(\d+)/) || [])[1] || 5);
    const isMbti = user.includes('MBTI 情境二选一');
    // 四选一专业客观题（智商/财商/MSCEIT 等版本）：返回带选项与正确项序号的模拟题
    const isChoice = user.includes('四选一专业客观题');
    const list = Array.from({ length: count }, (_, i) => {
      if (isMbti) {
        return {
          text: `智能测试情境 ${i + 1}：社团要临时调整周末活动安排，你会先怎么参与？`,
          left: '先把想到的新安排说出来，再听大家补充',
          right: '先把大家的想法听完，再慢慢整理自己的方案',
        };
      }
      if (isChoice) {
        return {
          sub: '',
          text: `智能测试题 ${i + 1}：请根据题干条件选出唯一正确的一项。`,
          options: ['选项 A', '选项 B', '选项 C', '选项 D'],
          answer: (i % 4) + 1,
        };
      }
      return {
        text: `智能测试题 ${i + 1}：面对一个没做过的小任务，我会先弄清最关键的下一步。`,
        reverse: i % 4 === 3,
      };
    });
    return JSON.stringify(list);
  }
  if (system.includes('自评结果解读者')) {
    return '这次自评呈现出的倾向是：你已经开始留意自己的做事方式，也会在行动前多确认一步。\n\n你比较突出的地方，是能把问题拆开、把想法说清楚；相对需要补的，是在被临时打断后及时回到原来的计划上。\n\n今天可以先做一件小事：把眼下最想推进的任务拆成三步，只开始第一步，并把手机放到看不见的地方。';
  }
  if (system.includes('情境训练教练')) {
    return '你具体做到了先说明事实，再提出自己的请求，这让对方知道接下来该怎么做。\n\n还可以补上时间点：把“希望以后注意”改成“这次讨论结束后，你能把分工发到群里吗”。\n\n更合适的说法是：“刚才的分工和我理解的不一样。我想先确认我的部分，再看要不要调整，我们能在今天放学前对一下吗？”';
  }
  return '连接成功';
}

const server = http.createServer((req, res) => {
  if (req.method !== 'POST' || !/\/chat\/completions$/.test(req.url || '')) {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: { message: 'Not Found' } }));
    return;
  }
  let raw = '';
  req.on('data', (chunk) => (raw += chunk));
  req.on('end', () => {
    if (!req.headers.authorization || !req.headers.authorization.startsWith('Bearer ')) {
      res.statusCode = 401;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ error: { message: 'Missing API Key' } }));
      return;
    }
    try {
      const body = JSON.parse(raw || '{}');
      const content = contentFor(Array.isArray(body.messages) ? body.messages : []);
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({
        id: 'chatcmpl-mock-' + Date.now(),
        object: 'chat.completion',
        model: body.model || 'mock-model',
        choices: [{ index: 0, message: { role: 'assistant', content }, finish_reason: 'stop' }],
        usage: { prompt_tokens: 12, completion_tokens: 30, total_tokens: 42 },
      }));
    } catch (error) {
      res.statusCode = 400;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ error: { message: error instanceof Error ? error.message : 'Bad Request' } }));
    }
  });
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Mock OpenAI server ready: http://127.0.0.1:${port}/v1`);
});
