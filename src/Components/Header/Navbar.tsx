import { Columns2, LogOut } from "lucide-react";

interface NavbarProps {
  onToggleSidebar: () => void;
}

const Navbar = ({ onToggleSidebar }: NavbarProps)=> {
  return (
    <header className="h-16 bg-white shadow-sm flex items-center justify-between px-4 sticky top-0 z-20">
      <div className="flex items-center gap-4">
        <button onClick={onToggleSidebar}>
          <Columns2 />
        </button>
        <h2 className="text-lg font-semibold">FeetF1rst Shoe Finder</h2>
      </div>

      <div className="flex items-center gap-8">
        {/* <Bell />
        <UserPen /> */}
        <LogOut/>
      </div>
    </header>
  );
};


export default Navbar;
