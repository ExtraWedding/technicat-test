'use client';

import { createContext, useContext, useEffect, useState, useCallback } from 'react';

const ThemeContext = createContext();

export const useThemeContext = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useThemeContext must be used within ThemeProvider');
  }
  return context;
};

const applyThemeToDOM = (themeValue) => {
  if (typeof document === 'undefined') return;

  const root = document.documentElement;
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const themeToApply = themeValue === 'system' ? (systemPrefersDark ? 'dark' : 'light') : themeValue;

  // Remove both classes
  root.classList.remove('light', 'dark');
  // Add the correct one
  root.classList.add(themeToApply);
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('system');
  const [mounted, setMounted] = useState(false);

  // Initialize on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'system';
    setTheme(savedTheme);
    applyThemeToDOM(savedTheme);
    setMounted(true);
  }, []);

  // Apply theme when it changes
  useEffect(() => {
    if (mounted) {
      applyThemeToDOM(theme);
    }
  }, [theme, mounted]);

  const toggleTheme = useCallback((newTheme) => {
    localStorage.setItem('theme', newTheme);
    setTheme(newTheme);
  }, []);

  // Listen to system theme changes when in 'system' mode
  useEffect(() => {
    if (theme !== 'system' || !mounted) return;

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const handleChange = (e) => {
      applyThemeToDOM('system');
    };

    mediaQuery.addEventListener('change', handleChange);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, [theme, mounted]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, mounted }}>
      {children}
    </ThemeContext.Provider>
  );
};
