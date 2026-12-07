// ⑦ 絞り込みUI
import { useFormStatus } from 'react-dom';
import KeywordInput from './KeywordInput.jsx';

// React 19: useFormStatus で「自分を囲む <form> が送信中か」を子から知れる
function SearchButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending}>
      {pending ? '検索中…' : '検索'}
    </button>
  );
}

export default function FilterBar({ fields, field, keyword, onFieldChange, formAction, inputRef }) {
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

      {/* React 19: <form action={関数}> で送信時に Action が呼ばれる。
          e.preventDefault() も onSubmit も不要。入力欄の値は FormData で受け取る */}
      <form action={formAction} className="search-form">
        <label>
          キーワード：
          {/* React 19 は Action 完了後にフォームを自動リセットする。
              defaultValue に検索済みのキーワードを入れておくと、リセット後もその値が残る */}
          <KeywordInput ref={inputRef} name="keyword" defaultValue={keyword} placeholder="例: 水稲、高温" />
        </label>
        <SearchButton />
        <button type="button" onClick={() => inputRef.current?.focus()}>
          入力欄へ移動
        </button>
      </form>
    </div>
  );
}
