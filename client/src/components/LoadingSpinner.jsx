export default function LoadingSpinner({ fullPage = false, label = 'Loading' }) {
  if (fullPage) {
    return (
      <div className="spinner-page" role="status" aria-label={label}>
        <div className="spinner" />
      </div>
    );
  }
  return <div className="spinner" role="status" aria-label={label} />;
}
