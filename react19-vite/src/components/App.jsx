// ③ 一番外側のコンポーネント
// 「読み込み中」は Suspense、「エラー」は ErrorBoundary に任せる。
// React 18 版の loading / error の state と if 文が不要になる。
import { Suspense } from 'react';
import ErrorBoundary from './ErrorBoundary.jsx';
import ImpactPage from './ImpactPage.jsx';
import { fetchCsv } from '../csv.js';

const CSV_URL = import.meta.env.BASE_URL + 'impact_sample.csv';

export default function App() {
  return (
    <div className="app">
      {/* React 19: <title> をコンポーネント内に書くと自動で <head> に入る */}
      <title>農林水産業への影響（React 19 サンプル）</title>
      <h1>農林水産業への影響（サンプル）</h1>
      <p className="note">React 19 / use・Actions・ref の props 渡し / Vite 版</p>
      <ErrorBoundary>
        <Suspense fallback={<p>読み込み中…</p>}>
          <ImpactPage csvPromise={fetchCsv(CSV_URL)} />
        </Suspense>
      </ErrorBoundary>
    </div>
  );
}
