import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  };

  const themeStyles = {
    light: {
      background: 'bg-gradient-to-br from-blue-50 to-cyan-100',
      navbar: 'bg-gradient-to-r from-blue-600 to-cyan-700',
      navbarText: 'text-white',
      navbarButtonActive: 'bg-white text-blue-600',
      navbarButtonInactive: 'bg-blue-500 hover:bg-blue-400',
      card: 'bg-white',
      cardBorder: 'border-gray-200',
      textPrimary: 'text-gray-800',
      textSecondary: 'text-gray-600',
      textMuted: 'text-gray-500',
      input: 'border-gray-200 bg-white text-gray-900 placeholder-gray-500 focus:ring-blue-500 focus:border-blue-500',
      buttonPrimary: 'bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700',
      buttonSecondary: 'bg-gray-400',
      accent: 'text-blue-500',
      warning: 'bg-orange-50 border-orange-400 text-orange-700',
      success: 'text-green-500',
      error: 'text-red-500',
      code: 'bg-gray-100 text-gray-800 border-gray-300',
      tooltip: 'bg-white border-gray-200 text-gray-800'
    },
    dark: {
      background: 'bg-gradient-to-br from-gray-900 to-gray-800',
      navbar: 'bg-gradient-to-r from-gray-800 to-gray-700',
      navbarText: 'text-white',
      navbarButtonActive: 'bg-purple-600 text-white',
      navbarButtonInactive: 'bg-gray-600 hover:bg-gray-500 text-gray-200',
      card: 'bg-gray-800',
      cardBorder: 'border-gray-700',
      textPrimary: 'text-gray-100',
      textSecondary: 'text-gray-300',
      textMuted: 'text-gray-400',
      input: 'border-gray-600 bg-gray-700 text-gray-100 placeholder-gray-400 focus:ring-purple-500 focus:border-purple-500',
      buttonPrimary: 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700',
      buttonSecondary: 'bg-gray-600',
      accent: 'text-purple-400',
      warning: 'bg-orange-900 border-orange-500 text-orange-200',
      success: 'text-green-400',
      error: 'text-red-400',
      code: 'bg-gray-900 text-gray-100 border-gray-600',
      tooltip: 'bg-gray-700 border-gray-600 text-gray-100'
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, themeStyles: themeStyles[theme] }}>
      {children}
    </ThemeContext.Provider>
  );
};
