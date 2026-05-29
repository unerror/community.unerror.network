import './globals.css';
import { readTheme } from '@/app/_lib/theme';
import ThemeProvider from '@/app/_components/ThemeProvider';
import Shell from '@/app/_components/Shell';

export const metadata = {
  title: 'Unerror — community of builders',
  description: 'A private community for builders, coders, and tinkerers. Federated, end-to-end encrypted, backed by Matrix.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  const theme = readTheme();
  return (
    <html lang="en"
      data-theme={theme.theme}
      data-typo={theme.typo}
      data-borders={theme.borders}
      data-density={theme.density}
      style={{ '--user-accent': theme.accent }}
    >
      <body>
        <ThemeProvider initialTheme={theme}>
          <Shell>{children}</Shell>
        </ThemeProvider>
      </body>
    </html>
  );
}
