import React from "react";
import { Columns2,Bell,UserPen   } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <>
      <div>
        {/* Left Side */}
        <div>
          <Columns2/>
          <h2>FeetF1rst Shoe Finder</h2>
        </div>
        {/* Right Side */}
        <div>
          <Bell/>
          <UserPen/>
        </div>
      </div>
    </>
  )
};

export default Navbar;
