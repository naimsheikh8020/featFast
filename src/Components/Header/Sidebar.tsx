import type { JSX } from "react";
import { NavLink } from "react-router-dom";

interface SidebarProps {
  isOpen: boolean;
}

const Sidebar = ({ isOpen }: SidebarProps): JSX.Element => {
  return (
    <aside
      className={`
        fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-white shadow-lg
        transform transition-transform duration-300 ease-in-out
        z-20
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
      `}
    >
      <nav className="p-6 flex flex-col gap-4">
        <NavLink to="/" end>Dashboard</NavLink>
        <NavLink to="/produkte">Produkte</NavLink>
        <NavLink to="/bestellungen">Bestellungen</NavLink>
        <NavLink to="/lager">Lager & Standorte</NavLink>
      </nav>
    </aside>
  );
};


export default Sidebar;
