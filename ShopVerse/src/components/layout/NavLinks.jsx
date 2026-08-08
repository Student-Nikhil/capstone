import { NavLink } from "react-router-dom";

const links = [
  {
    name: "Home",
    path: "/",
  },
  {
    name: "Categories",
    path: "/categories",
  },
  {
    name: "Deals",
    path: "/deals",
  },
  {
    name: "About",
    path: "/about",
  },
  {
    name: "Contact",
    path: "/contact",
  },
];

const NavLinks = () => {
  return (
    <nav className="hidden items-center gap-10 lg:flex">
      {links.map((link) => (
        <NavLink
          key={link.name}
          to={link.path}
          className={({ isActive }) =>
            `font-medium transition duration-300 ${
              isActive
                ? "text-blue-600"
                : "text-slate-700 hover:text-blue-600"
            }`
          }
        >
          {link.name}
        </NavLink>
      ))}
    </nav>
  );
};

export default NavLinks;