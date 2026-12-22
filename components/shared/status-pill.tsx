export function Status({ children, tone }: { children: React.ReactNode; tone: string }) {
  return <span className={`status-pill ${tone}`}><span className="status-mark" />{children}</span>
}
