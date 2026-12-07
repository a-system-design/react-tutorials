// ⑥ ref を props として受け取る部品
// React 18 までは forwardRef((props, ref) => ...) で包む必要があった。
// React 19 では ref も普通の props として受け取れる。
export default function KeywordInput({ ref, ...props }) {
  return <input ref={ref} type="text" className="keyword-input" {...props} />;
}
