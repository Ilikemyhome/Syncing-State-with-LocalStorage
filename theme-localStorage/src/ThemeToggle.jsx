import { useLocalStorage } from "./useLocalStorage";
import { useEffect } from "react";

export default function ThemeToggle() {
//   const [theme, setTheme] = useLocalStorage("theme", "light");
  const [theme, setTheme] = useLocalStorage("theme", () => {
  console.log("initializer ran");
  return "light";
});


  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  return (
    <div className={theme}>
      <h1>Current Theme: {theme}</h1>

      <button onClick={() => setTheme("light")}>Light Mode</button>
      <button onClick={() => setTheme("dark")}>Dark Mode</button>
    </div>
  );
}
