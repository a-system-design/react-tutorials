// ② 親コンポーネント（クラスコンポーネント）
// 役割: CSV を読み込み、絞り込み条件を state に持ち、子コンポーネントへ渡す
import React from 'react';
import parse from 'csv-parse/lib/sync';
import csvUrl from '../data/impact_sample.csv'; // file-loader により URL 文字列になる
import FilterBar from './FilterBar';
import ImpactTable from './ImpactTable';

export default class App extends React.Component {
  // state の初期値（class properties 構文）
  state = {
    rows: [], // CSV の全行
    loading: true,
    error: null,
    field: '', // 分野の絞り込み（'' = すべて）
    keyword: '' // キーワード検索
  };

  // ③ 画面に表示された直後に1回だけ呼ばれる → データ取得はここ
  componentDidMount() {
    fetch(csvUrl)
      .then((res) => res.text())
      .then((text) => {
        // columns: true で「1行目を見出し」としてオブジェクト配列にする
        const rows = parse(text, { columns: true, skip_empty_lines: true });
        this.setState({ rows, loading: false });
      })
      .catch((error) => this.setState({ error: error.message, loading: false }));
  }

  // ④ イベントハンドラ。アロー関数で書くと this が App に固定される
  handleFieldChange = (field) => {
    this.setState({ field });
  };

  handleKeywordChange = (keyword) => {
    this.setState({ keyword });
  };

  // ⑤ 絞り込み処理。render のたびに計算する（本番サイトは memoize-one でキャッシュ）
  getFilteredRows() {
    const { rows, field, keyword } = this.state;
    return rows.filter((r) => {
      if (field && r['分野'] !== field) return false;
      if (keyword) {
        const text = r['品目'] + r['地域'] + r['影響'];
        if (!text.includes(keyword)) return false;
      }
      return true;
    });
  }

  // ⑥ state が変わるたびに render() が呼ばれ、画面が更新される
  render() {
    const { rows, loading, error, field, keyword } = this.state;
    if (loading) return <p>読み込み中…</p>;
    if (error) return <p className="error">エラー: {error}</p>;

    const fields = Array.from(new Set(rows.map((r) => r['分野'])));
    const filtered = this.getFilteredRows();

    return (
      <div className="app">
        <h1>農林水産業への影響（サンプル）</h1>
        <p className="note">React 16 / クラスコンポーネント / webpack 4 版</p>
        <FilterBar
          fields={fields}
          field={field}
          keyword={keyword}
          onFieldChange={this.handleFieldChange}
          onKeywordChange={this.handleKeywordChange}
        />
        <p>
          {filtered.length} 件 / 全 {rows.length} 件
        </p>
        <ImpactTable rows={filtered} />
      </div>
    );
  }
}
