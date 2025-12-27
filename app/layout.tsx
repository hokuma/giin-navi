import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '柏市議員ナビ',
  description: '柏市の困りごとに合った議員を探せるWebサービス',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="antialiased">
        <div className="min-h-screen flex flex-col">
          <header className="border-b bg-white">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
              <Link href="/" className="text-xl font-bold text-blue-600 hover:text-blue-700">
                柏市議員ナビ
              </Link>
              <nav>
                <Link
                  href="/about"
                  className="text-sm text-gray-600 hover:text-gray-900 underline"
                >
                  このサイトについて
                </Link>
              </nav>
            </div>
          </header>
          <main className="flex-1">{children}</main>
          <footer className="border-t bg-gray-50 py-6">
            <div className="container mx-auto px-4 text-center text-sm text-gray-600">
              <p>柏市議員ナビ - 参考情報としてご利用ください</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
