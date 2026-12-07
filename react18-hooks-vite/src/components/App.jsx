// ③ 親コンポーネント（関数コンポーネント + Hooks）
// React16版 App.js と同じ動きを、class ではなく関数で書いている
import { useMemo, useState } from 'react';
import { useCsv } from '../useCsv.js';
import FilterBar from './FilterBar.jsx';
import ImpactTable from './ImpactTable.jsx';

// public/ に置いたファイルはそのままのパスで取得できる
const CSV_URL = import.meta.env.BASE_URL + 'impact_sample.csv';

export default function App() {
  const { rows, loading, error } = useCsv(CSV_URL);
  // state は値ごとに useState で持つ（this.state / this.setState は使わない）
  const [field, setField] = useState('');
  const [keyword, setKeyword] = useState('');

  // ④ useMemo: rows/field/keyword が変わったときだけ再計算（本番サイトの memoize-one の代わり）
  const filtered = useMemo(
    () =>
      rows.filter((r) => {
        if (field && r['分野'] !== field) return false;
        if (keyword && !(r['品目'] + r['地域'] + r['影響']).includes(keyword)) return false;
        return true;
      }),
    [rows, field, keyword]
  );

  const fields = useMemo(() => Array.from(new Set(rows.map((r) => r['分野']))), [rows]);

  if (loading) return <p>読み込み中…</p>;
  if (error) return <p className="error">エラー: {error}</p>;

  return (
    <div className="app">
      <h1>農林水産業への影響（サンプル）</h1>
      <p className="note">React 18 / 関数コンポーネント + Hooks / Vite 版</p>
      {/* setField をそのまま渡せる（this のバインドを気にしなくてよい） */}
      <FilterBar
        fields={fields}
        field={field}
        keyword={keyword}
        onFieldChange={setField}
        onKeywordChange={setKeyword}
      />
      <p>
        {filtered.length} 件 / 全 {rows.length} 件
      </p>
      <ImpactTable rows={filtered} />
    </div>
  );
}
