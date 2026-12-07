// ① エントリポイント
// React 18 では createRoot() を使う（ReactDOM.render は非推奨→React 19で削除）
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './components/App.jsx';
import './style.css';

createRoot(document.getElementById('root')).render(
  // StrictMode: 開発時だけ問題を検出してくれる。useEffect が2回呼ばれるのはこのため
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
