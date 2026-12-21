import { Rubik, Unbounded } from 'next/font/google';
import './globals.css';

const body = Rubik({ subsets: ['cyrillic', 'cyrillic-ext', 'latin'], weight: ['400', '500', '700'], variable: '--body' });
const display = Unbounded({ subsets: ['cyrillic', 'cyrillic-ext', 'latin'], weight: '700', variable: '--display' });

export const metadata = { title: 'Оны шилдэг 2026', robots: { index: false } };

export default function RootLayout({ children }) {
  return (
    <html lang="mn" className={`${body.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  );
}
