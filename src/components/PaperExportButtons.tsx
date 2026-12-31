import { useState } from 'react';
import { FileDown, FileSpreadsheet, LoaderCircle } from 'lucide-react';
import {
  exportPaperCsv,
  exportPaperPdf,
  paperExportFileName,
  type PaperExportData,
} from '../lib/paperExport';

/** 描述出题试卷导出按钮：支持 CSV 与 A4 试卷 PDF；只展示两个动作，不添加多余说明 */
export default function PaperExportButtons({
  paper,
  fileName,
  pdfLabel = '导出 PDF',
}: {
  paper: PaperExportData;
  fileName?: string;
  pdfLabel?: string;
}) {
  const [busy, setBusy] = useState<'csv' | 'pdf' | null>(null);
  const [error, setError] = useState('');
  const name = fileName || paperExportFileName(paper.title);

  const run = async (kind: 'csv' | 'pdf') => {
    if (busy) return;
    setBusy(kind);
    setError('');
    try {
      if (kind === 'csv') exportPaperCsv(paper, name);
      else await exportPaperPdf(paper, name);
    } catch (err) {
      setError(err instanceof Error ? err.message : '导出失败，请重试。');
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="export-actions paper-export-actions">
      <button type="button" className="btn btn-ghost btn-sm" onClick={() => run('csv')} disabled={!!busy}>
        {busy === 'csv' ? <LoaderCircle size={15} className="spin" /> : <FileSpreadsheet size={15} />}
        {busy === 'csv' ? '生成中…' : '导出 CSV'}
      </button>
      <button type="button" className="btn btn-ghost btn-sm" onClick={() => run('pdf')} disabled={!!busy}>
        {busy === 'pdf' ? <LoaderCircle size={15} className="spin" /> : <FileDown size={15} />}
        {busy === 'pdf' ? '生成中…' : pdfLabel}
      </button>
      {error && <span className="export-error" role="alert">{error}</span>}
    </div>
  );
}
