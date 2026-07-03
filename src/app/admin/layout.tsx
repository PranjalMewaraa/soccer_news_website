export const metadata = { title: "Admin — GoalWire" };

// Passthrough — the login page renders bare, panel pages get chrome from the
// (panel) route group layout.
export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
