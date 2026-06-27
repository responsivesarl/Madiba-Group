// Minimal root layout for the admin route group.
// Inherits html/body from app/layout.tsx — no public Header/Footer here.
export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
