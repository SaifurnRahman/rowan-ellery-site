import { Oswald, Source_Serif_4, Inter } from 'next/font/google';
import './globals.css';

const head = Oswald({ subsets: ['latin'], weight: ['500', '600'], variable: '--f-head' });
const serif = Source_Serif_4({ subsets: ['latin'], weight: ['400', '600'], style: ['normal', 'italic'], variable: '--f-serif' });
const sans = Inter({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--f-sans' });

export const metadata = {
  title: 'Rowan Ellery — Speaker',
  description: 'Calm decisions in chaotic rooms. Rowan Ellery helps leaders make clear calls under pressure.',
  openGraph: {
    title: 'Rowan Ellery — Speaker',
    description: 'Calm decisions in chaotic rooms.',
    images: ['/img/stage.webp'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${head.variable} ${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
