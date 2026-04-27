"use client";
import { useTheme } from "@/hooks";
import { VscColorMode } from "react-icons/vsc";

const ThemeToggler = () => {
  const { toggleTheme } = useTheme();
  return <VscColorMode onClick={() => toggleTheme()} />;
};

export default ThemeToggler;
