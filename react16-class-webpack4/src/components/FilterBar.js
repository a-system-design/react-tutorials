// ⑦ 子コンポーネント（絞り込みUI）
// 自分では state を持たず、親から props で値と関数を受け取るだけ
import React from 'react';

export default class FilterBar extends React.Component {
  render() {
    const { fields, field, keyword, onFieldChange, onKeywordChange } = this.props;
    return (
      <div className="filter-bar">
        <label>
          分野：
          <select value={field} onChange={(e) => onFieldChange(e.target.value)}>
            <option value="">すべて</option>
            {fields.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </label>
        <label>
          キーワード：
          <input
            type="text"
            value={keyword}
            placeholder="例: 水稲、高温"
            onChange={(e) => onKeywordChange(e.target.value)}
          />
        </label>
      </div>
    );
  }
}
