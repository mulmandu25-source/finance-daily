import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';

export const metadata: Metadata = {
  title: {
    default: 'Finance Daily',
    template: '%s · Finance Daily'
  },
  description: 'Daily curated finance news with concise summaries and commentary.',
  metadataBase: new URL('https://example.com')
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <header className="border-b">
          <div className="container py-4 flex items-center justify-between">
            <Link href="/" className="text-xl font-semibold">Finance Daily</Link>
            <nav className="text-sm text-gray-600">
              <Link href="/newsletter" className="hover:underline">Newsletter</Link>
            </nav>
          </div>
        </header>
        <main className="container py-10">
          {children}
        </main>
        <footer className="border-t">
          <div className="container py-6 text-sm text-gray-500">
            © {new Date().getFullYear()} Finance Daily
          </div>
        </footer>
      </body>
    </html>
  );
}

