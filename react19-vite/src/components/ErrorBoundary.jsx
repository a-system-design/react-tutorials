// エラーを受け止めるコンポーネント
// ※ React 19 でも ErrorBoundary だけはクラスで書く必要がある（関数版はまだ無い）
import { Component } from 'react';

export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (this.state.error) return <p className="error">エラー: {this.state.error.message}</p>;
    return this.props.children;
  }
}
