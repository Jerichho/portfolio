const navItems = [
  { name: "Projects", path: "#projects" },
  { name: "Experience", path: "#experience" },
  { name: "Skills", path: "#skills" },
  { name: "Contact", path: "#contact" },
];

export default function Navbar() {
  return (
    <header className="site-header">
      <nav aria-label="Main navigation" className="page-width flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3">
        <a href="/#home" aria-label="Jericho Christopher Guiang, home" className="monogram">
          JG.
        </a>
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm sm:gap-x-6">
          {navItems.map(({ name, path }) => (
            <li key={path}>
              <a href={`/${path}`} className="nav-link block py-2">
                {name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
