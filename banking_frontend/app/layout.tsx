import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "Banking Frontend",
  description: "Next.js frontend for banking system"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <Navbar />
        <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
