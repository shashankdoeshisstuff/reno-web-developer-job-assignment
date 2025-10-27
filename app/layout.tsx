import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'School Management Demo',
  description: 'A demo school management system built with Next.js',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <nav className="bg-blue-600 text-white shadow-lg">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center py-4">
              <h1 className="text-2xl font-bold">School Manager Demo</h1>
              <div className="flex space-x-4">
                <a href="/" className="hover:bg-blue-700 px-3 py-2 rounded">Home</a>
                <a href="/add-school" className="hover:bg-blue-700 px-3 py-2 rounded">Add School</a>
                <a href="/show-schools" className="hover:bg-blue-700 px-3 py-2 rounded">View Schools</a>
              </div>
            </div>
          </div>
        </nav>
        <main>{children}</main>
        <footer className="bg-gray-100 border-t mt-12">
          <div className="container mx-auto px-4 py-6 text-center text-gray-600">
            <p>This is a demo application. Data is stored in memory and will reset on page refresh.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}