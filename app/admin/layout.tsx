// Bare layout — login page lives here (no auth check, no sidebar).
// Protected pages are under app/admin/(protected)/ which has its own layout.
export const metadata = {
  title: 'Admin – OilGasRE',
  robots: 'noindex, nofollow',
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
