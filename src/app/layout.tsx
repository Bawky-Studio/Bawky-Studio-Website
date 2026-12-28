/** Each section renders its own <html>. This layout exists so not-found.tsx can catch unknown addresses. */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
