import React, {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

const AppContext = createContext(null);

export function AppProvider({ children }) {

  // THEME
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "dark";
  });

  // LAST SEARCHED PLACES
  const [lastPlaces, setLastPlaces] = useState([]);

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <AppContext.Provider
      value={{
        theme,
        setTheme,

        // LOCATION MEMORY
        lastPlaces,
        setLastPlaces,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error(
      "useApp must be used within an AppProvider"
    );
  }

  return context;
}