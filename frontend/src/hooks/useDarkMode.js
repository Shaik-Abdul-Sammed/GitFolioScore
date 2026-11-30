import { useEffect, useState } from 'react';

export default function useDarkMode(defaultVal = false) {
  const [dark, setDark] = useState(() => {
    try {
      const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('dark_mode') : null;
      return saved !== null ? JSON.parse(saved) : defaultVal;
    } catch {
      return defaultVal;
    }
  });

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('dark_mode', JSON.stringify(dark));
      }
    } catch {
      // storage blocked in sandbox
    }
  }, [dark]);

  return [dark, setDark];
}
