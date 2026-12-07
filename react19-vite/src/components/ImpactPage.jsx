// ④ データを使う本体
import { use, useActionState, useMemo, useRef, useState } from 'react';
import FilterBar from './FilterBar.jsx';
import ImpactTable from './ImpactTable.jsx';

// ⑤ Action 関数: フォーム送信時に呼ばれる（async にできる）
// 第1引数は前回の state、第2引数は FormData
async function searchAction(prevKeyword, formData) {
  // 本番ならここでサーバへの問い合わせなどを行う。動きを見るためにわざと 400ms 待つ
  await new Promise((r) => setTimeout(r, 400));
  return String(formData.get('keyword') ?? '').trim();
}

export default function ImpactPage({ csvPromise }) {
  // React 19: use(Promise) で結果を直接受け取る。待っている間は外側の Suspense が表示される
  // （React 18 版の useEffect + useState(loading) が丸ごと不要になる）
  const rows = use(csvPromise);

  const [field, setField] = useState('');

  // React 19: useActionState = 「Action を実行して結果を state に入れる」+「実行中フラグ」
  const [keyword, formAction, isPending] = useActionState(searchAction, '');

  // ⑥ ref を子コンポーネントに渡す（React 19 では forwardRef が不要）
  const inputRef = useRef(null);

  const fields = useMemo(() => Array.from(new Set(rows.map((r) => r['分野']))), [rows]);
  const filtered = useMemo(
    () =>
      rows.filter((r) => {
        if (field && r['分野'] !== field) return false;
        if (keyword && !(r['品目'] + r['地域'] + r['影響']).includes(keyword)) return false;
        return true;
      }),
    [rows, field, keyword]
  );

  return (
    <>
      <FilterBar
        fields={fields}
        field={field}
        keyword={keyword}
        onFieldChange={setField}
        formAction={formAction}
        inputRef={inputRef}
      />
      <p>
        {filtered.length} 件 / 全 {rows.length} 件
        {keyword && <>（キーワード「{keyword}」）</>}
        {isPending && <span className="pending"> 検索中…</span>}
      </p>
      <ImpactTable rows={filtered} />
    </>
  );
}
