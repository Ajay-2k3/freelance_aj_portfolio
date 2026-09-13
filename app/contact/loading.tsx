export default function Loading() {
  return (
    <div className="shell loading-page" role="status">
      <p className="eyebrow">AJAY / SYSTEM BOOT</p>
      <div className="boot-flow">
        <span>Frontend</span>
        <i>→</i>
        <span>API</span>
        <i>→</i>
        <span>Database</span>
      </div>
      <div className="loading-skeleton" />
      <div className="loading-skeleton short" />
      <span className="sr-only">Loading page</span>
    </div>
  );
}
