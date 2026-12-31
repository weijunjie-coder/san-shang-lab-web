import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BrainCircuit, Clock3, Footprints, ListTodo, MessageCircleMore, Sparkles } from 'lucide-react';
import { FocusShell } from '../components/Layout';
import { getTrainingItem } from '../lib/data';
import { createId } from '../lib/helpers';
import { isModelReady, useModelConfig } from '../lib/modelConfig';
import { fallbackCustomTrainingQuestion, generateCustomTrainingQuestion } from '../lib/customTraining';
import { evaluatePractice, normalizeAnswerText } from '../lib/scoring';
import { useApp } from '../lib/storage';
import type { PracticeRecord, TrainingScene } from '../lib/types';

const MODE_COPY = {
  talk: { title: '写下你具体会怎么说', placeholder: '写下你具体会怎么说…', icon: MessageCircleMore, label: '说一说' },
  think: { title: '写下你的思路和结论', placeholder: '写下你的思路和结论…', icon: BrainCircuit, label: '想一想' },
  act: { title: '写下你的判断和下一步', placeholder: '写下你的判断和下一步…', icon: Footprints, label: '做一做' },
} as const;

type TrainingQuestion = NonNullable<TrainingScene['question']>;
type GeneratedQuestion = { key: string; question: TrainingQuestion; source: 'ai' | 'fallback' };

export default function Practice() {
  const { itemKey, sceneKey } = useParams<{ itemKey: string; sceneKey: string }>();
  const navigate = useNavigate();
  const { addPractice, state } = useApp();
  const config = useModelConfig();
  const [answer, setAnswer] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [generated, setGenerated] = useState<GeneratedQuestion | null>(null);
  const [questionError, setQuestionError] = useState('');
  const item = itemKey ? getTrainingItem(itemKey) : undefined;
  const presetScene = item?.scenes.find((s) => s.key === sceneKey);
  const customScene = itemKey && sceneKey ? (state.customScenes?.[itemKey] || []).find((s) => s.key === sceneKey) : undefined;
  const generatedQuestion = generated && generated.key === sceneKey ? generated.question : null;
  const question = presetScene?.question || generatedQuestion;
  const scene = presetScene || (customScene ? { key: customScene.key, name: customScene.name, hint: customScene.hint, question: generatedQuestion } : undefined);

  useEffect(() => {
    if (!item || !customScene || presetScene) return;
    let cancelled = false;
    setGenerated(null);
    setQuestionError('');
    const fallback = fallbackCustomTrainingQuestion(item, customScene.name);
    if (!isModelReady(config)) {
      if (fallback) setGenerated({ key: customScene.key, question: fallback, source: 'fallback' });
      else setQuestionError('这个训练项暂时没有可用的备用题。');
      return () => { cancelled = true; };
    }
    generateCustomTrainingQuestion(item, customScene.name, config)
      .then((next) => {
        if (!cancelled) setGenerated({ key: customScene.key, question: next, source: 'ai' });
      })
      .catch(() => {
        if (cancelled) return;
        if (fallback) setGenerated({ key: customScene.key, question: fallback, source: 'fallback' });
        else setQuestionError('智能出题失败，请稍后再试。');
      });
    return () => { cancelled = true; };
  }, [itemKey, sceneKey, config]);

  const copy = item ? MODE_COPY[item.mode] : null;
  const Icon = copy?.icon || MessageCircleMore;
  const normalized = useMemo(() => normalizeAnswerText(answer).length, [answer]);
  const valid = normalized >= 12;

  if (!item) {
    return (
      <FocusShell title="情境训练">
        <div className="not-found"><h1>没有找到这项训练</h1><Link className="btn btn-primary" to="/train">回到训练</Link></div>
      </FocusShell>
    );
  }

  if (!presetScene && !customScene) {
    return (
      <FocusShell title="情境训练">
        <div className="not-found"><h1>没有找到这个情境</h1><Link className="btn btn-primary" to="/train">回到训练</Link></div>
      </FocusShell>
    );
  }

  if (!question || !scene) {
    return (
      <FocusShell title={`${item.name} · 情境`}>
        <div className="not-found">
          <h1>{questionError || `正在按「${customScene?.name || ''}」出题…`}</h1>
          <Link className="btn btn-primary" to={`/train/${item.key}`}>回到训练</Link>
        </div>
      </FocusShell>
    );
  }

  const close = () => navigate(`/train/${item.key}`);
  const placeholder = copy?.placeholder || '写下你的回答…';
  const allSceneKeys = [...(state.customScenes?.[item.key] || []).map((s) => s.key), ...item.scenes.map((s) => s.key)];
  const sceneIndex = allSceneKeys.indexOf(scene.key) + 1;
  const isFallback = generated?.key === sceneKey && generated?.source === 'fallback';

  const submit = () => {
    if (!valid || submitting) return;
    setSubmitting(true);
    const evaluation = evaluatePractice(answer, scene);
    const record: PracticeRecord = {
      id: createId('practice'),
      type: 'practice',
      ts: Date.now(),
      dim: item.key,
      dimName: item.name,
      sceneKey: scene.key,
      sceneName: scene.name,
      questionTitle: question.title,
      questionSnapshot: { title: question.title, scene: question.scene, task: question.task, minutes: question.minutes },
      answer: answer.trim(),
      evaluation,
    };
    addPractice(record);
    navigate(`/practice-result/${record.id}`, { replace: true });
  };

  return (
    <FocusShell title={`${item.name} · ${scene.name}`} eyebrow="情境训练" onClose={close}>
      <div className="practice-page">
        <div className="practice-topline">
          <Link to={`/train/${item.key}`} className="text-link"><ArrowLeft size={15} /> 换一个情境</Link>
          <span className="practice-count">情境 {String(sceneIndex).padStart(2, '0')} <i>/ {String(allSceneKeys.length).padStart(2, '0')}</i></span>
        </div>

        {isFallback && (
          <p className="practice-source-note">
            当前先用训练项的通用备用题。<Link to="/model" className="text-link">配置模型</Link>
          </p>
        )}

        <section className="paper-card practice-scene-card">
          <div className="practice-mode"><Icon size={15} /> {copy?.label} · 约 {question.minutes} 分钟</div>
          <h1>{question.title}</h1>
          <p className="practice-story">{question.scene}</p>
          <div className="task-box">
            <span className="task-label"><ListTodo size={16} /> 你的任务</span>
            <p>{question.task}</p>
          </div>
        </section>

        <section className="paper-card practice-answer-card">
          <label htmlFor="practice-answer">
            <span className="section-kicker"><Sparkles size={15} /> 你的回答</span>
            <h2>{copy?.title}</h2>
          </label>
          <textarea
            id="practice-answer"
            autoFocus
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                e.preventDefault();
                submit();
              }
            }}
            placeholder={placeholder}
            rows={6}
            maxLength={1200}
          />
          <div className="practice-answer-foot">
            <span className={`char-count ${valid ? 'is-ready' : ''}`}>{valid ? `${normalized} 字` : `还差 ${12 - normalized} 字`}</span>
            <span className="practice-time"><Clock3 size={14} /> 写具体一点，按 Enter 可换行</span>
            <button className="btn btn-primary" onClick={submit} disabled={!valid || submitting}>
              看看我的回答 <ArrowRight size={17} />
            </button>
          </div>
        </section>
      </div>
    </FocusShell>
  );
}
