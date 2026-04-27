import ThemeToggler from "./ThemeToggler";

export const Header = () => {
  return (
    <nav className="bg-blue-300">
      <div className="container mx-auto p-4 flex gap-2 justify-between">
        <h3 className="text-navbar-foreground text-3xl font-semibold">
          HomeCloset
        </h3>

        <div>
          <ul>
            <li>All Categories</li>
          </ul>
        </div>

        <div>
          <ThemeToggler />
        </div>
      </div>
    </nav>
  );
};
