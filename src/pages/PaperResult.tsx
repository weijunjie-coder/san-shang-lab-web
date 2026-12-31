import type { CSSProperties } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpenCheck, ChevronRight, PenLine, RotateCcw, Sparkles } from 'lucide-react';
import ExportButtons from '../components/ExportButtons';
import PaperExportButtons from '../components/PaperExportButtons';
import { SectionMeta, SECTION_MAP } from '../lib/data';
import { formatTime } from '../lib/helpers';
import { paperExportFileName } from '../lib/paperExport';
import { buildReportModel, reportFileName } from '../lib/reportModel';
import { useApp } from '../lib/storage';

export default function PaperResult() {
  const { id } = useParams<{ id: string }>();
  const { state } = useApp();
  const record = state.papers.find((p) => p.id === id);
  if (!record) {
    return (
      <div className="not-found page-enter">
        <div className="not-found-art"><PenLine size={36} /></div>
        <h1>这张自主练习卷已经不在本机</h1>
        <Link className="btn btn-primary" to="/builder">再组一张卷</Link>
      </div>
    );
  }

  // 自定义卷（描述出题）用百分制得分展示，普通组卷仍展示题目数量与画像
  const isCustom = record.mode === 'custom' && typeof record.score === 'number';
  const score = isCustom ? record.score! : 0;
  const customHeading = score >= 90 ? '这张卷答得很稳' : score >= 75 ? '大部分都答对了' : score >= 60 ? '基础过关，再补几处' : '先把错题过一遍';

  return (
    <div className="paper-result-page page-enter">
      <nav className="crumbs" aria-label="面包屑">
        <Link to="/records"><ArrowLeft size={15} /> 记录</Link>
        <ChevronRight size={14} />
        <span>自主出题</span>
      </nav>

      <header className="result-title-row">
        <div>
          <p className="page-kicker">{isCustom ? '描述出题' : '自主出题'} · {record.count} 道题</p>
          <h1>{record.title}</h1>
          <p className="result-date">{formatTime(record.ts)}</p>
        </div>
        <div className="result-head-actions">
          <Link to="/builder" className="btn btn-primary btn-sm"><RotateCcw size={15} /> {isCustom ? '再出一张' : '再组一张'}</Link>
          <ExportButtons model={buildReportModel(record)} fileName={reportFileName(record)} />
        </div>
      </header>

      {/* 描述出题：答题完成后可导出带作答与对错标记的 CSV 和试卷 PDF */}
      {isCustom && record.questions?.length ? (
        <div className="paper-result-export">
          <PaperExportButtons
            paper={{
              title: record.title,
              description: record.description,
              questions: record.questions,
              answers: record.answers,
              score: record.score,
            }}
            fileName={paperExportFileName(record.title)}
            pdfLabel="导出试卷 PDF"
          />
        </div>
      ) : null}

      <section className="paper-card paper-result-hero">
        <span className="paper-result-icon"><Sparkles size={27} strokeWidth={1.5} /></span>
        <div>
          <p className="section-kicker">{isCustom ? '答题结果' : '综合画像'}</p>
          <h2>{isCustom ? customHeading : '这是这张卷留下的线索'}</h2>
          <p>{record.summary}</p>
        </div>
        <div className="paper-result-number">
          <strong>{isCustom ? score : record.count}</strong>
          <span>{isCustom ? '分' : '道题'}</span>
        </div>
      </section>

      <section className="paper-highlights-section">
        <div className="scenes-heading">
          <div>
            <p className="page-kicker">{isCustom ? '结果' : '亮点'}</p>
            <h2>{isCustom ? '得分与错题回顾' : '从不同侧面看见自己'}</h2>
          </div>
        </div>
        <div className="paper-highlights-grid">
          {record.highlights.map((h) => {
            const meta: SectionMeta = SECTION_MAP[h.section];
            return (
              <article key={`${h.title}-${h.badge}`} className="paper-highlight-card paper-card" style={{ '--sec': meta.color, '--sec-soft': meta.soft } as CSSProperties}>
                <span className="highlight-dot" />
                <div className="highlight-head"><span>{h.tag || meta.short}</span><strong>{h.badge}</strong></div>
                <h2>{h.title}</h2>
                <p>{h.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <div className="result-footer-nav">
        <Link to="/builder" className="btn btn-primary"><PenLine size={17} /> {isCustom ? '再出一张卷' : '再组一张卷'}</Link>
        <Link to="/assess" className="btn btn-ghost"><BookOpenCheck size={17} /> 去看看完整测评</Link>
        <Link to="/records" className="btn btn-ghost">全部记录 <ArrowRight size={17} /></Link>
      </div>
    </div>
  );
}
