import { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { AppShell } from './components/Layout';
import { applyAppearance } from './lib/appearance';
import { AppProvider, useApp } from './lib/storage';
import Dashboard from './pages/Dashboard';
import Assessments from './pages/Assessments';
import AssessmentDetail from './pages/AssessmentDetail';
import Quiz from './pages/Quiz';
import Result from './pages/Result';
import Training from './pages/Training';
import TrainingItem from './pages/TrainingItem';
import Practice from './pages/Practice';
import PracticeResult from './pages/PracticeResult';
import Records from './pages/Records';
import Me from './pages/Me';
import Trend from './pages/Trend';
import Daily from './pages/Daily';
import MbtiTypes from './pages/MbtiTypes';
// 性格与职业板块的通用图鉴页（大五人格 / DISC / 霍兰德共用）
import CareerAtlas from './pages/CareerAtlas';
import Builder from './pages/Builder';
import PaperRun from './pages/PaperRun';
import PaperResult from './pages/PaperResult';
import ModelConfigPage from './pages/ModelConfig';
import Fortune from './pages/Fortune';
import FortuneTool from './pages/FortuneTool';

function NotFound() {
  return (
    <div className="not-found page-enter">
      <div className="not-found-code">404</div>
      <h1>这一页走丢了</h1>
      <p>回到看板，继续慢慢认识自己。</p>
      <Link to="/" className="btn btn-primary"><ArrowLeft size={17} /> 回到看板</Link>
    </div>
  );
}

function ThemeManager() {
  const { state } = useApp();
  useEffect(() => {
    const root = document.documentElement;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const dark = state.settings.theme === 'dark' || (state.settings.theme === 'system' && mq.matches);
      applyAppearance(root, state.settings, dark);
    };
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, [state.settings]);
  return null;
}

export default function App() {
  return (
    <AppProvider>
      <ThemeManager />
      <BrowserRouter>
        <Routes>
          <Route element={<AppShell />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/assess" element={<Assessments />} />
            <Route path="/assess/:kind/:id" element={<AssessmentDetail />} />
            <Route path="/result/:id" element={<Result />} />
            <Route path="/train" element={<Training />} />
            <Route path="/train/:itemKey" element={<TrainingItem />} />
            <Route path="/practice-result/:id" element={<PracticeResult />} />
            <Route path="/records" element={<Records />} />
            <Route path="/me" element={<Me />} />
            <Route path="/trend" element={<Trend />} />
            <Route path="/daily" element={<Daily />} />
            <Route path="/types" element={<MbtiTypes />} />
            {/* 大五人格 / DISC / 霍兰德图鉴：/atlas/bigfive、/atlas/disc、/atlas/holland */}
            <Route path="/atlas/:id" element={<CareerAtlas />} />
            <Route path="/builder" element={<Builder />} />
            <Route path="/model" element={<ModelConfigPage />} />
            <Route path="/fortune" element={<Fortune />} />
            <Route path="/fortune/:id" element={<FortuneTool />} />
            <Route path="/paper-result/:id" element={<PaperResult />} />
            <Route path="*" element={<NotFound />} />
          </Route>
          <Route path="/quiz/:kind/:id" element={<Quiz />} />
          <Route path="/paper-run" element={<PaperRun />} />
          <Route path="/train/:itemKey/:sceneKey" element={<Practice />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
