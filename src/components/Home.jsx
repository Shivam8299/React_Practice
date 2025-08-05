import React from "react";
import { NavLink } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen flex mt-10 justify-center px-4">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md transition duration-300 ease-in-out transform hover:scale-105">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">Explore Components</h1>

        <div className="flex flex-col gap-4">
          <NavLink
            to="/chips"
            className="block w-full text-center py-3 px-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition duration-300"
          >
            Chips
          </NavLink>

          <NavLink
            to="/accordion"
            className="block w-full text-center py-3 px-6 bg-gradient-to-r from-green-400 to-blue-500 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition duration-300"
          >
            Accordion
          </NavLink>

          <NavLink
            to="/getday"
            className="block w-full text-center py-3 px-6 bg-gradient-to-r from-yellow-400 to-red-500 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition duration-300"
          >
            Get Weekday
          </NavLink>

          <NavLink
            to="/readmore"
            className="block w-full text-center py-3 px-6 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition duration-300"
          >
            Read More
          </NavLink>
        </div>
      </div>
    </div>
  );
}

export default Home;
