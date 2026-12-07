// ② カスタムフック: 「CSV を読み込んで rows / loading / error を返す」処理を切り出したもの
// React16版の componentDidMount + setState に相当する
import { useEffect, useState } from 'react';
import { parse } from 'csv-parse/browser/esm/sync';

export function useCsv(url) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false; // 画面を離れた後に setState しないためのフラグ
    fetch(url)
      .then((res) => res.text())
      .then((text) => {
        if (cancelled) return;
        setRows(parse(text, { columns: true, skip_empty_lines: true }));
        setLoading(false);
      })
      .catch((e) => {
        if (cancelled) return;
        setError(e.message);
        setLoading(false);
      });
    // クリーンアップ関数（componentWillUnmount に相当）
    return () => {
      cancelled = true;
    };
  }, [url]); // 依存配列: url が変わったときだけ再実行

  return { rows, loading, error };
}
