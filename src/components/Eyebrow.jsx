// Small section label with a square bullet, e.g. "■ Portfolio".
export default function Eyebrow({ children, className = "" }) {
  return (
    <p className={`flex items-center gap-2 text-[11px] ${className}`}>
      <span className="h-1.5 w-1.5 bg-current" />
      {children}
    </p>
  );
}
