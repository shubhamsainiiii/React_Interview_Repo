import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
    return (
        <div className="bg-gray-200 px-6 py-3 shadow-sm shadow-gray-500 fixed w-full">
            <div className="flex items-center justify-between">
                <Link to="/" className="font-bold text-lg">
                    Questions
                </Link>
                <nav className="flex items-center space-x-6">
                    <Link className="hover:text-indigo-800 transition-all duration-300" to="/counter">
                        Counter
                    </Link>
                    <Link className="hover:text-indigo-800 transition-all duration-300" to="/countdown">
                        Countdown
                    </Link>
                    <Link className="hover:text-indigo-800 transition-all duration-300" to="/countdown-2">
                        Countdown-2
                    </Link>
                    <Link className="hover:text-indigo-800 transition-all duration-300" to="/api">
                        API
                    </Link>
                </nav>

                {/* Right: Empty for now (can add login/profile later) */}
                <div></div>
            </div>
        </div>
    );
};

export default Navbar;
