// ② CSV を読み込む Promise を作る関数
// React 19 の use() は「Promise を渡すと、結果が出るまで待って値を返す」。
// ただし render のたびに新しい Promise を作ると無限に待ち直すので、URL ごとにキャッシュする。
import { parse } from 'csv-parse/browser/esm/sync';

const cache = new Map();

export function fetchCsv(url) {
  if (!cache.has(url)) {
    const promise = fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.text();
      })
      .then((text) => parse(text, { columns: true, skip_empty_lines: true }));
    cache.set(url, promise);
  }
  return cache.get(url);
}
