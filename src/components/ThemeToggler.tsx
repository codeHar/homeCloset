"use client";

import { useTheme } from "next-themes";
import { VscColorMode } from "react-icons/vsc";

const ThemeToggler = () => {
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return <VscColorMode size={25} onClick={toggleTheme} />;
};

export default ThemeToggler;
