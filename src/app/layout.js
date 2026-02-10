import { AuthProvider } from "@/context/AuthContext";
import { ThemeProvider } from "@/context/ThemeContext";
import "./globals.css";

export const metadata = {
  title: "Aksamedia Dashboard",
  description: "Frontend Test",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const theme = localStorage.getItem('theme') || 'system';
                  const root = document.documentElement;
                  
                  // Always remove both classes first
                  root.classList.remove('light', 'dark');
                  
                  // Determine which theme to apply
                  let themeToApply = theme;
                  if (theme === 'system') {
                    themeToApply = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                  }
                  
                  // Apply the theme class
                  root.classList.add(themeToApply);
                  console.log('[Theme Init]', { stored: theme, applied: themeToApply, classList: root.className });
                } catch (e) {
                  console.error('[Theme Init Error]', e);
                }
              })();
            `,
          }}
        />
      </head>
      <body suppressHydrationWarning className="antialiased">
        <ThemeProvider>
          <AuthProvider>
            {children}
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}