// ⑤ 子コンポーネント。props を引数の分割代入で受け取る
export default function FilterBar({ fields, field, keyword, onFieldChange, onKeywordChange }) {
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
