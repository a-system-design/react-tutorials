// ① エントリポイント（React 18 と同じ createRoot）
// React 19 では ReactDOM.render は完全に削除されたので、createRoot しか使えない
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './components/App.jsx';
import './style.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
