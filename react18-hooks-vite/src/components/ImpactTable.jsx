// ⑥ 表コンポーネント
// react-table v6 は React 18 では保守されていないため、並べ替え・ページングを自前の Hooks で実装している。
// 本格的に移行するときは TanStack Table v8（react-table の後継）を使うのがおすすめ。
import { useEffect, useMemo, useState } from 'react';

const COLUMNS = ['分野', '品目', '地域', '影響', '時期', '重要度'];
const PAGE_SIZE = 10;

export default function ImpactTable({ rows }) {
  const [sortKey, setSortKey] = useState(null);
  const [sortAsc, setSortAsc] = useState(true);
  const [page, setPage] = useState(0);

  // 絞り込み結果が変わったら1ページ目に戻す（useEffect は「何かが変わった後の処理」に使う）
  useEffect(() => setPage(0), [rows]);

  const sorted = useMemo(() => {
    if (!sortKey) return rows;
    const copy = [...rows]; // 元の配列は変更しない（イミュータブル）
    copy.sort((a, b) => a[sortKey].localeCompare(b[sortKey], 'ja') * (sortAsc ? 1 : -1));
    return copy;
  }, [rows, sortKey, sortAsc]);

  const pageCount = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const pageRows = sorted.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  const handleSort = (key) => {
    if (key === sortKey) setSortAsc(!sortAsc);
    else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  return (
    <div>
      <table className="impact-table">
        <thead>
          <tr>
            {COLUMNS.map((c) => (
              <th key={c} onClick={() => handleSort(c)}>
                {c}
                {sortKey === c ? (sortAsc ? ' ▲' : ' ▼') : ''}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {pageRows.length === 0 ? (
            <tr>
              <td colSpan={COLUMNS.length}>該当するデータがありません</td>
            </tr>
          ) : (
            pageRows.map((r) => (
              <tr key={r.id}>
                {COLUMNS.map((c) => (
                  <td key={c}>
                    {c === '重要度' ? <span className={'level level-' + r[c]}>{r[c]}</span> : r[c]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
      <div className="pager">
        <button disabled={page === 0} onClick={() => setPage(page - 1)}>
          前へ
        </button>
        <span>
          {page + 1} / {pageCount} ページ
        </span>
        <button disabled={page >= pageCount - 1} onClick={() => setPage(page + 1)}>
          次へ
        </button>
      </div>
    </div>
  );
}
