# React 19 学習サンプル（use・Actions・ref の props 渡し + Vite）

`../react18-hooks-vite` と**同じ画面**を、React 19 で増えた書き方で作り直したプロジェクトです。
React 18 版を読んだあとに、差分を見比べながら読む想定です。

> データ（`public/impact_sample.csv`）は学習用に作った**架空のサンプル**です。

## React 18 版との違い（早見表）

| やりたいこと | React 18 版 | この React 19 版 |
|---|---|---|
| データ取得 | `useEffect` + `useState`（rows / loading / error の3つ） | `use(promise)` で値を直接受け取る |
| 読み込み中の表示 | `if (loading) return ...` | `<Suspense fallback=...>` |
| エラー表示 | `if (error) return ...` | `ErrorBoundary`（クラス） |
| キーワード検索 | `onChange` のたびに setState | `<form action={関数}>` + `useActionState`（Actions） |
| 送信中の表示 | 自分で `isLoading` を管理 | `useActionState` の `isPending` / `useFormStatus` |
| 子に ref を渡す | `forwardRef((props, ref) => ...)` で包む | `function X({ ref })` と普通の props で受け取れる |
| ページタイトル | `useEffect` で `document.title = ...` | JSX に `<title>` を書くだけ |
| `ReactDOM.render` | 非推奨（警告） | **削除**。`createRoot` のみ |

その他（このサンプルでは使っていない主な変更）: `useOptimistic`（送信中に先に画面を更新）、`<Context value>` を直接 Provider として書ける、`propTypes` / `defaultProps`（関数コンポーネント）の廃止、ref のコールバックがクリーンアップ関数を返せる。

---

## 1. 準備と起動

- **Node.js 18.18 以上**（20 / 22 推奨。22 で確認済み）、**VS Code**

1. VS Code で「ファイル → フォルダーを開く」→ `react19-vite` を選ぶ
2. 推奨拡張機能をインストール
3. ターミナルで

```bash
npm install
npm run dev
```

4. http://localhost:5173 が開きます。デバッグは「実行とデバッグ」→「Chromeでデバッグ」▶

> React 18 版と同じポート（5173）なので、同時に動かすときはどちらかを止めるか、Vite が自動で 5174 にずらします。

## 2. ファイル構成

```
react19-vite/
├── index.html / vite.config.js / package.json
├── public/impact_sample.csv
└── src/
    ├── main.jsx               … ① createRoot（18 と同じ）
    ├── csv.js                 … ② CSV を読む Promise（キャッシュ付き）
    ├── style.css
    └── components/
        ├── App.jsx            … ③ Suspense と ErrorBoundary で包む、<title>
        ├── ErrorBoundary.jsx  …   エラー表示（ここだけクラス）
        ├── ImpactPage.jsx     … ④ use() / ⑤ useActionState / ⑥ useRef
        ├── FilterBar.jsx      … ⑦ <form action> と useFormStatus
        ├── KeywordInput.jsx   … ⑥ ref を props で受け取る
        └── ImpactTable.jsx    … 表（18 版と同じ）
```

## 3. コードの読み方

### ② `csv.js` と ④ `use()` — データ取得
```js
const rows = use(csvPromise);
```
`use` に Promise を渡すと、結果が出るまでコンポーネントは「一時停止」し、その間は一番近い `<Suspense fallback>` が表示されます。失敗したら一番近い `ErrorBoundary` が表示されます。
React 18 版の `useCsv`（useEffect・3つの state・cancelled フラグ）がまるごと要らなくなります。

**注意点**: render 中に毎回 `fetch()` すると Promise が毎回新しくなり、永遠に読み込み中になります。だから `csv.js` で URL ごとに Promise をキャッシュしています。本番では TanStack Query などのライブラリがこの役目を担うのが一般的です。

### ⑤ Actions — `<form action>` と `useActionState`
```jsx
const [keyword, formAction, isPending] = useActionState(searchAction, '');
<form action={formAction}> ... </form>
```
- `searchAction(前回の値, formData)` が送信時に呼ばれ、戻り値が新しい `keyword` になります。async にできます。
- 実行中は `isPending` が true。フォームの中の部品なら `useFormStatus()` でも送信中かどうかが分かります（検索ボタンの表示切替）。
- `e.preventDefault()` や入力欄ごとの `onChange` / state が不要です。
- React 19 は Action 完了後に**フォームを自動でリセット**します。入力欄に `defaultValue={keyword}` を入れているのは、検索した語を残すためです。
- 動きを見るため、`searchAction` にはわざと 400ms の待ちを入れています。

React 18 版は「1文字打つごとに絞り込み」、この版は「検索ボタン（Enter）で絞り込み」です。分野の select は 18 版と同じく即時反映のままにして、両方の書き方を並べています。

### ⑥ ref を props で渡す
```jsx
export default function KeywordInput({ ref, ...props }) {
  return <input ref={ref} {...props} />;
}
```
「入力欄へ移動」ボタンを押すと `inputRef.current.focus()` で検索欄にフォーカスします。React 18 までは `forwardRef` が必要でした。

### ③ `<title>`
コンポーネントの中に `<title>` を書くと、React が `<head>` に移してくれます（ブラウザのタブ名が変わります）。

## 4. 本番サイト（React 16）から React 19 へ移行する場合

- いきなり 19 ではなく、**16 → 18.3 → 19** と段階的に上げるのが公式の推奨です。18.3 は 19 で消える機能に警告を出してくれます。
- 19 で削除されたもの: `ReactDOM.render` / `hydrate`、文字列 ref（`ref="input"`）、古い Context API（`contextTypes`）、関数コンポーネントの `propTypes` / `defaultProps` など。
- react-table v6・react-modal・react-tooltip など古いライブラリが 19 に対応しているかを先に確認してください（react-table v6 は非対応なので TanStack Table v8 等へ置き換え）。
- クラスコンポーネント自体は 19 でも動きます。

## 5. 練習課題

1. 「地域」の絞り込みもフォームに入れて、Action でまとめて受け取る（`formData.get('region')`）
2. `csv.js` の URL をわざと間違えて、ErrorBoundary が表示されるのを確認する
3. `useOptimistic` を使って、検索ボタンを押した瞬間にキーワード表示だけ先に変える
