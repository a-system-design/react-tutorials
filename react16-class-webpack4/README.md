# React 16 学習サンプル（クラスコンポーネント + webpack 4）

A-PLAT 農水ツール（impact.html など）の**現行構成を小さく再現**した学習用プロジェクトです。
CSV を fetch して、絞り込みできる表（react-table v6）を表示します。

| 項目 | このサンプル | 本番サイト |
|---|---|---|
| React | 16.13.1 | 16.13.1 |
| 書き方 | クラスコンポーネント + setState | 同じ |
| ビルド | webpack 4 + Babel | 同じ |
| 表 | react-table v6 | 同じ |
| CSV | file-loader でハッシュ付きURL → fetch → csv-parse | 同じ方式 |

> データ（`src/data/impact_sample.csv`）は学習用に作った**架空のサンプル**です。

---

## 1. 準備

- **Node.js**: 18 / 20 / 22 で動作確認（22 で確認済み）
- **VS Code**

> ⚠ webpack 4 は新しい Node（17以降）の OpenSSL 3 と相性が悪く、そのままだと
> `error:0308010C:digital envelope routines::unsupported` で止まります。
> このプロジェクトでは `package.json` のスクリプトで `NODE_OPTIONS=--openssl-legacy-provider` を自動で付けているので、普通に `npm start` すれば動きます。
> 本番サイトのリポジトリをビルドするときも同じ対処が必要になる可能性が高いです。

## 2. VS Code で開いて動かす

1. VS Code で「ファイル → フォルダーを開く」→ この `react16-class-webpack4` フォルダを選ぶ
2. 右下に「推奨拡張機能をインストールしますか？」と出たら **インストール**（ESLint / Prettier / Rainbow CSV）
3. メニュー「ターミナル → 新しいターミナル」を開き、次を実行

```bash
npm install
npm start
```

4. ブラウザで http://localhost:8080 が自動で開きます
5. `src/components/App.js` の `<h1>` の文字を変えて保存 → ブラウザが自動で更新されるのを確認

**デバッグ**: `npm start` 中に VS Code 左の「実行とデバッグ」→「Chromeでデバッグ」を選んで ▶。
`App.js` の行番号左をクリックしてブレークポイントを置くと、そこで止まって変数を見られます。

本番用ファイルの作成は `npm run build`（`dist/` に出力）。

## 3. ファイル構成

```
react16-class-webpack4/
├── package.json          … 使うライブラリとコマンド
├── webpack.config.js     … ビルド設定（loader の役割をコメントで解説）
├── .babelrc              … JSX と class properties を変換する設定
├── public/index.html     … <div id="root"> だけのHTML
└── src/
    ├── index.js          … ① 入口。ReactDOM.render
    ├── style.css
    ├── data/impact_sample.csv
    └── components/
        ├── App.js        … ②〜⑥ データ取得・state・絞り込み
        ├── FilterBar.js  … ⑦ 絞り込みUI
        └── ImpactTable.js… ⑧ react-table v6 の表
```

ソース中の ①〜⑧ の番号順に読むと流れが追えます。

## 4. コードの読み方（番号順）

### ① `src/index.js` — 入口
```js
ReactDOM.render(<App />, document.getElementById('root'));
```
HTML の `#root` に `App` を描画します。本番サイトも同じです。

### ②〜③ `App.js` — state とデータ取得
- `state = { rows: [], loading: true, ... }` が画面の「状態」。
- `componentDidMount()` は**画面に出た直後に1回だけ**呼ばれるライフサイクルメソッド。ここで CSV を `fetch` → `csv-parse` で配列化 → `this.setState(...)`。
- `import csvUrl from '../data/impact_sample.csv'` は、webpack の file-loader が CSV を `data/impact_sample.1a2b3c4d.csv` のようなファイルにコピーし、その **URL 文字列** を返す仕組みです。

### ④ イベントハンドラ
```js
handleFieldChange = (field) => { this.setState({ field }); };
```
クラスでは `this` の扱いが落とし穴です。アロー関数で書く（class properties）と `this` が App に固定されます。普通のメソッドで書くと、子に渡したときに `this` が undefined になります。

### ⑤〜⑥ 絞り込みと render
`setState` すると React が `render()` を呼び直し、画面が更新されます。
絞り込みは render のたびに計算しています（本番サイトは `memoize-one` でキャッシュ）。

### ⑦ `FilterBar.js` — 親子の値の受け渡し
子は state を持たず、`this.props` で受け取った値を表示し、変更時は親から渡された関数を呼ぶだけ。
「**状態は親が持ち、子は props で受け取る**」のが React の基本パターンです。

### ⑧ `ImpactTable.js` — react-table v6
`columns`（列定義）と `data` を渡すだけで、並べ替え・ページングが付きます。`Cell` で表示をカスタマイズできます。

## 5. 練習課題

1. 「地域」で絞り込む `<select>` を追加する（state に `region` を足す）
2. 表の行をクリックしたら `alert` ではなく、下に詳細を表示する
3. CSV に列を1つ足して、表に表示する

次は同じアプリを React 18 で書き直した `../react18-hooks-vite` と見比べてください。
