import { Outlet } from "react-router-dom";
import Navbar from "../Components/Header/Navbar";


const Layout = () => {
  return (
    <div>
      <Navbar />
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default Layout
