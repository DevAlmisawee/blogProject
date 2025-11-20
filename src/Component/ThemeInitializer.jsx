import { useAuth } from "./Hooks/useauthService";
import { useEffect } from "react";
const ThemeInitializer = ({ children }) => {

  const { theme } = useAuth();
 

  useEffect(() => {
    // Ensure theme is applied on initial load
    const root = document.documentElement;
    if (theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  return children;
};
export default ThemeInitializer