// Debug helper untuk test tema
export const themeDebug = {
  getTheme: () => localStorage.getItem('theme'),
  getHTMLClass: () => document.documentElement.className,
  getHTMLThemeAttr: () => document.documentElement.getAttribute('data-theme'),
  setTheme: (theme) => {
    localStorage.setItem('theme', theme);
    location.reload();
  },
  log: () => {
    console.log('=== THEME DEBUG ===');
    console.log('localStorage.theme:', localStorage.getItem('theme'));
    console.log('HTML classList:', document.documentElement.classList.toString());
    console.log('System prefers dark:', window.matchMedia('(prefers-color-scheme: dark)').matches);
    console.log('================');
  }
};

// Jalankan debug di console browser dengan: themeDebug.log()
if (typeof window !== 'undefined') {
  (window as any).themeDebug = themeDebug;
}
