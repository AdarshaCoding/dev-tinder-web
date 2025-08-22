import React from "react";
import { Link } from "react-router-dom";

const Title = () => {
  return (
    <div>
      <h1 className="text-[15px] font-bold text-emerald-600 dark:text-emerald-400 cursor-pointer">
        <span className="cursor-pointer inline-block">
          <Link to={"/"}>DEV-TINDER</Link>
        </span>
      </h1>
    </div>
  );
};

const Header = () => {
  return (
    <div className="navbar bg-base-200 shadow-sm px-5 py-1 min-h-0 h-12 font-mono">
      <div className="flex-1">
        <Title />
      </div>
      <div className="mr-5 font-bold">
        <Link to={"/login"}>
          <button className="btn btn-sm btn-neutral">Login</button>
        </Link>
      </div>
      <div className="flex gap-2">
        <div className="dropdown dropdown-end">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost btn-circle avatar"
          >
            <div className="w-8 rounded-full">
              <img
                alt="Tailwind CSS Navbar component"
                src="https://i.pinimg.com/736x/9e/98/7e/9e987e303b9701fd75cee6dc8183e8da.jpg"
              />
            </div>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-200 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <Link to={"/profile"}>Profile</Link>
            </li>

            <li>
              <p>Logout</p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Header;
