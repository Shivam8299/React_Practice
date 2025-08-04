import React from "react";
import Chips from "../pages/Chips";
import { NavLink } from "react-router-dom";

function Home() {
  return (
    <div className="w-full  flex justify-center ">
      <div className="flex flex-col w-46 justify-center ">
        <NavLink 
        to="chips"
        className="text-gray-700 mb-3 hover:text-red-500 font-medium text-2xl"
        >Chips</NavLink>
        <NavLink 
        to="/accordion"
        className="text-gray-700 mb-3 hover:text-red-500 font-medium text-2xl"
        >Accordion</NavLink>

      </div>
    </div>
  );
}

export default Home;
