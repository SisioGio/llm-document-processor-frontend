import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../utils/AuthContext";

const MainNav = () => {
  const { logout, auth } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const handleLinkClick = () => {
    setIsOpen(false); // Close the mobile menu when a link is clicked
  };

  return (
    <nav className="custom-gradient-nav fixed top-0 left-0 w-full shadow-xl h-20 z-50 rounded-b-md">
      <div className=" mx-auto flex justify-around items-center px-6 h-full">
        {/* Logo */}
        <a
          href="/#home"
          className="text-3xl font-extrabold text-white tracking-wide hover:text-yellow-400 transition duration-300 transform"
        >
          <span className="text-white neon-text text-shadow-xl">AIDOCEXTRACTOR</span>
        </a>

        {/* Mobile Menu Button */}
        <button
          className="xl:hidden text-white text-3xl focus:outline-none hover:text-yellow-400 transition duration-300"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          ☰
        </button>

        {/* Nav Links */}
        <ul
  className={`z-30 absolute xl:static top-20 left-0 w-full xl:w-auto bg-black xl:bg-transparent xl:flex xl:items-center xl:space-x-6 px-6 py-4 xl:px-0 transition-all duration-300 ease-in-out transform ${
    isOpen ? "block " : "hidden xl:block "
  }`}
>
  <li className="py-3 px-2  text-center hover:text-gold transition duration-300 transform  relative hover:bg-indigo-700 rounded-lg hover:bg-opacity-30 ">
    <a href="/#home" onClick={handleLinkClick} className="text-white text-xl font-light hover:text-fuchsia-300">
      Home
    </a>
    {/*  */}
  </li>

  <li className="py-3 px-2  text-center hover:text-gold transition duration-300 transform  relative hover:bg-indigo-700 rounded-lg hover:bg-opacity-30 ">
    <a href="/#why-us" onClick={handleLinkClick} className="text-white text-xl font-light hover:text-fuchsia-300">
      Why Us
    </a>
    {/*  */}
  </li>

  <li className="py-3 px-2  text-center hover:text-gold transition duration-300 transform  relative hover:bg-indigo-700 rounded-lg hover:bg-opacity-30">
    <a href="/#how-it-works" onClick={handleLinkClick} className="text-white text-xl font-light hover:text-fuchsia-300">
      How it works
    </a>
    
  </li>
  <li className="py-3 px-2  text-center hover:text-gold transition duration-300 transform  relative hover:bg-indigo-700 rounded-lg hover:bg-opacity-30">
    <a href="/docs" onClick={handleLinkClick} className="text-white text-xl font-light hover:text-fuchsia-300">
      API
    </a>
    
  </li>
  <li className="py-3 px-2  text-center hover:text-gold transition duration-300 transform  relative hover:bg-indigo-700 rounded-lg hover:bg-opacity-30">
    <a href="/#faqs" onClick={handleLinkClick} className="text-white text-xl font-light hover:text-fuchsia-300">
      FAQS
    </a>
    
  </li>
  {auth ? (
    <>
      <li className="py-3 px-2  text-center hover:text-gold transition duration-300 transform  relative hover:bg-indigo-700 rounded-lg hover:bg-opacity-30">
        <Link to="/extract" onClick={handleLinkClick} className="text-white text-xl font-light hover:text-fuchsia-300">
          Try it Out!
        </Link>
        </li>
        <li className="py-3 px-2  text-center hover:text-gold transition duration-300 transform  relative hover:bg-indigo-700 rounded-lg hover:bg-opacity-30">
        <Link to="/account" onClick={handleLinkClick} className="text-white text-xl font-light hover:text-fuchsia-300">
          Account
        </Link>
        
      </li>
        {/* <li className="py-3 px-2  text-center hover:text-gold transition duration-300 transform  relative hover:bg-indigo-700 rounded-lg hover:bg-opacity-30">
        <Link to="/project" onClick={handleLinkClick} className="text-white text-xl font-light hover:text-fuchsia-300">
          Project Creator (New)
        </Link>
        
      </li> */}

      <li className="py-3 px-2  text-center hover:text-gold transition duration-300 transform  relative hover:bg-indigo-700 rounded-lg hover:bg-opacity-30">
        <button
          onClick={() => {
            logout();
            setIsOpen(false); // Close the menu on logout
          }}
          className=" text-white text-xl font-light hover:text-fuchsia-300"
        >
          Logout
        </button>
        
      </li>
    </>
  ) : (
    <>
      <li className="py-3 px-2  text-center hover:text-gold transition duration-300 transform  relative hover:bg-indigo-700 rounded-lg ">
        <Link to="/login" onClick={handleLinkClick} className="text-white text-xl font-light hover:text-fuchsia-300">
          Login
        </Link>
        
      </li>
      <li className="py-3 px-2  text-center hover:text-gold transition duration-300 transform  relative hover:bg-indigo-700 rounded-lg ">
        <Link to="/register" onClick={handleLinkClick} className="text-white text-xl font-light hover:text-fuchsia-300">
          Register
        </Link>
       
      </li>
    </>
  )}
</ul>

      </div>

      
    </nav>
  );
};

export default MainNav;
