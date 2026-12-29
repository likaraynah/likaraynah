export default function Preloader({ visible }) {
  if (!visible) return null;

  return (
    <div className="preloader" role="status" aria-live="polite">
      <div className="preloader-mark">@likaraynah</div>
      <div className="preloader-bar" aria-hidden="true">
        <span />
      </div>
    </div>
  );
}
