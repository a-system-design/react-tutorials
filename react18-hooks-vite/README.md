# React 18 学習サンプル（関数コンポーネント + Hooks + Vite）

`../react16-class-webpack4` と**まったく同じ画面**を、React 18 の書き方で作り直したプロジェクトです。
A-PLAT 農水ツールを改修するときの「移行後の姿」のイメージとして使えます。

| 項目 | React 16 版 | この React 18 版 |
|---|---|---|
| 描画の開始 | `ReactDOM.render` | `createRoot(...).render` |
| コンポーネント | `class ... extends React.Component` | ただの関数 |
| 状態 | `this.state` / `this.setState` | `useState` |
| データ取得 | `componentDidMount` | `useEffect` |
| キャッシュ | （本番は memoize-one） | `useMemo` |
| 処理の再利用 | 難しい | カスタムフック（`useCsv`） |
| 表 | react-table v6 | 自前実装（本番移行なら TanStack Table v8） |
| ビルド | webpack 4 + Babel（設定が長い） | Vite（設定ほぼ不要・起動が速い） |
| CSV の置き場 | `src/data`（import してURL化） | `public/`（そのままのパスで fetch） |

> データ（`public/impact_sample.csv`）は学習用に作った**架空のサンプル**です。

---

## 1. 準備

- **Node.js 18.18 以上**（20 / 22 推奨。22 で確認済み）
- **VS Code**
- webpack 4 版のような OpenSSL の回避設定は**不要**です。

## 2. VS Code で開いて動かす

1. VS Code で「ファイル → フォルダーを開く」→ この `react18-hooks-vite` フォルダを選ぶ
2. 推奨拡張機能が出たら **インストール**
3. 「ターミナル → 新しいターミナル」で

```bash
npm install
npm run dev
```

4. http://localhost:5173 が開きます。保存すると一瞬で反映されます（HMR）
5. デバッグは「実行とデバッグ」→「Chromeでデバッグ」▶

本番用ファイルは `npm run build`（`dist/` に出力）、出来上がりの確認は `npm run preview`。

## 3. ファイル構成

```
react18-hooks-vite/
├── package.json
├── vite.config.js        … 設定はこれだけ
├── index.html            … Vite はここから直接 src/main.jsx を読む
├── public/impact_sample.csv
└── src/
    ├── main.jsx          … ① 入口。createRoot
    ├── useCsv.js         … ② カスタムフック（CSV読み込み）
    ├── style.css
    └── components/
        ├── App.jsx       … ③〜④ useState / useMemo
        ├── FilterBar.jsx … ⑤
        └── ImpactTable.jsx … ⑥ 並べ替え・ページングを Hooks で実装
```

> Vite では JSX を書くファイルの拡張子を `.jsx` にします。

## 4. コードの読み方（React 16 版と見比べながら）

### ① `main.jsx` — createRoot
```jsx
createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
```
React 18 の新しい描画方法です。`ReactDOM.render` のままでも React 18 で動きますが警告が出て、React 19 では削除されています。
`StrictMode` は開発時だけ `useEffect` をわざと2回実行して、後片付け漏れを見つけてくれます（開発中に fetch が2回出るのは正常）。

### ② `useCsv.js` — カスタムフック
```js
const [rows, setRows] = useState([]);
useEffect(() => { fetch(url)... ; return () => { cancelled = true; }; }, [url]);
```
- `useState` = 1つの値と、それを変える関数のペア。
- `useEffect(処理, [依存])` = 描画後に実行。依存配列 `[url]` が変わったときだけ再実行。`[]` なら最初の1回だけ（= componentDidMount）。
- `return` で返す関数は後片付け（= componentWillUnmount）。
- `use` で始まる関数にまとめると、**他の画面でもそのまま使い回せます**。本番サイトの impact / adaptation の両方で CSV 読み込みを共通化できます。

### ③〜④ `App.jsx`
- `this` が一切出てきません。`setField` をそのまま子に渡せます。
- `useMemo(() => 計算, [rows, field, keyword])` で、依存が変わったときだけ再計算します。

### ⑤ `FilterBar.jsx`
`function FilterBar({ fields, field, ... })` と、props を引数で受け取るだけ。

### ⑥ `ImpactTable.jsx`
react-table v6 は古く React 18 では保守対象外なので、並べ替え・ページングを `useState` と `useMemo` で書いています。
`useEffect(() => setPage(0), [rows])` は「絞り込み結果が変わったら1ページ目へ戻す」処理です。

## 5. 本番サイト移行時のポイント

1. まず React 16 → 18 に上げ、`ReactDOM.render` を `createRoot` に変える（クラスコンポーネントは**そのまま動く**ので、一気に全部書き換えなくてよい）
2. react-table v6 / react-modal / react-tooltip など古いライブラリの React 18 対応を確認・置き換え
3. 画面ごとに少しずつクラス → 関数 + Hooks に書き換える。CSV 読み込みは `useCsv` のようなカスタムフックに共通化
4. webpack 4 → Vite（または webpack 5）へ移行し、OpenSSL 回避設定を不要にする

## 6. 練習課題

1. 「地域」の絞り込みを追加する（`useState` を1つ足すだけ）
2. `useCsv` を使って別の CSV を読む2つ目の表を作る
3. 絞り込み条件を URL のクエリ（`?field=農業`）に保存する（本番の adaptation.html と同じ機能）

次は React 19 の新しい書き方で作り直した `../react19-vite` と見比べてください。
