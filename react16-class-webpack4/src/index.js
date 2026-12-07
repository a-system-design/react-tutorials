// ① エントリポイント
// React 16 では ReactDOM.render() で #root にアプリを描画する
import React from 'react';
import ReactDOM from 'react-dom';
import App from './components/App';
import './style.css';

ReactDOM.render(<App />, document.getElementById('root'));
