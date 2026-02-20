/**
 * Public Layout
 * No providers needed - public access doesn't require auth or alerts
 */

export const metadata = {
  title: "RLAPP - Pantalla de Espera",
  description: "Monitoreo de colas de espera en tiempo real",
};

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
