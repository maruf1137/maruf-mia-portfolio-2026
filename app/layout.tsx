import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Maruf Mia | Full-Stack & AI Engineer',
  description: 'Crafting exceptional digital experiences with code and AI.',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
