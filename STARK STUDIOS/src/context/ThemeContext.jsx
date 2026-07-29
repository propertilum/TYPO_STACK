import React, { createContext, useState, useEffect, useContext } from 'react';

// 1. Create the Context object
const ThemeContext = createContext();

// 2. Create the Provider Component wrapper
export const ThemeProvider = ({ children }) => {
  // Check if a theme was previously saved in localStorage, default to 'cyberpunk'
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('typo-stack-theme') || 'cyberpunk';
  });

  // Whenever the theme changes, update the HTML element attribute and save it
  useEffect(() => {
    // Inject the data-theme attribute onto the root <html> tag
    document.documentElement.setAttribute('data-theme', theme);
    
    // Persist the choice so it stays when the user refreshes the page
    localStorage.getItem('typo-stack-theme');
    localStorage.setItem('typo-stack-theme', theme);
  }, [theme]);

  // The function components will call to cycle or pick a theme
  const changeTheme = (themeName) => {
    setTheme(themeName);
  };

  return (
    <ThemeContext.Provider value={{ theme, changeTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// 3. Create a custom hook for easy access across our portfolio files
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used inside a ThemeProvider');
  }
  return context;
};