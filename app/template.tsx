/** Re-mounts on every navigation, giving each page a soft CSS entrance. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="animate-page-in motion-reduce:animate-none">{children}</div>;
}
