import type { JSX } from "react";
import { NavLink } from "react-router-dom";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const linkBase =
  "px-3 py-2 rounded-md font-medium transition-colors";

const activeLink = "bg-orange-600 text-white";
const inactiveLink = "text-gray-600 hover:bg-gray-50";

const Sidebar = ({ isOpen, onClose }: SidebarProps): JSX.Element => {
  return (
    <aside
      className={`
        fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-white shadow-lg
        transform transition-transform duration-300 ease-in-out
        z-20
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
      `}
    >
      <nav className="p-6 flex flex-col gap-2">
        <NavLink
          to="/"
          end
          onClick={onClose}
          className={({ isActive }) =>
            `${linkBase} ${isActive ? activeLink : inactiveLink}`
          }
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/Einnahmen"
          onClick={onClose}
          className={({ isActive }) =>
            `${linkBase} ${isActive ? activeLink : inactiveLink}`
          }
        >
          Einnahmen
        </NavLink>

        <NavLink
          to="/produkte"
          onClick={onClose}
          className={({ isActive }) =>
            `${linkBase} ${isActive ? activeLink : inactiveLink}`
          }
        >
          Produkte
        </NavLink>

        <NavLink
          to="/bestellungen"
          onClick={onClose}
          className={({ isActive }) =>
            `${linkBase} ${isActive ? activeLink : inactiveLink}`
          }
        >
          Bestellungen
        </NavLink>

        <NavLink
          to="/lager"
          onClick={onClose}
          className={({ isActive }) =>
            `${linkBase} ${isActive ? activeLink : inactiveLink}`
          }
        >
          Lager & Standorte
        </NavLink>
        
        
      </nav>
    </aside>
  );
};

export default Sidebar;
