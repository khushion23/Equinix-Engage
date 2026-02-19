

import React, { useState } from "react";

const Header = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <header className="w-full bg-background border-b border-border shadow-sm z-20 sticky top-0">
      <div className="container mx-auto flex flex-row items-center justify-between py-3 px-4 sm:px-6 gap-2">
        {/* Logo */}
        <div className="flex items-center">
          <img src="/observenow-logo.webp" alt="Observe Now Logo" className="h-8 sm:h-10 w-auto mr-4 sm:mr-6" />
        </div>
        {/* Hamburger menu for mobile */}
        <div className="sm:hidden flex items-center">
          <button
            className="flex flex-col justify-center items-center w-8 h-8"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open navigation menu"
          >
            <span className="w-6 h-0.5 bg-white mb-1 rounded" />
            <span className="w-6 h-0.5 bg-white mb-1 rounded" />
            <span className="w-6 h-0.5 bg-white rounded" />
          </button>
        </div>
        {/* Navigation for desktop */}
        <nav className="hidden sm:flex items-center gap-8 flex-wrap justify-center sm:justify-start">
          <a href="/" className="text-base sm:text-lg font-medium text-foreground hover:text-blue-500 transition">Home</a>
          <a href="#about" className="text-base sm:text-lg font-medium text-foreground hover:text-blue-500 transition">About</a>
          <a href="#why-attend" className="text-base sm:text-lg font-medium text-foreground hover:text-blue-500 transition">Why Attend</a>
          <a href="#contact" className="text-base sm:text-lg font-medium text-foreground hover:text-blue-500 transition">Contact</a>
        </nav>
        {/* Register Now Button */}
        <a
          href="#register"
          className="hidden sm:inline-block mt-2 sm:mt-0 sm:ml-8 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-white bg-gradient-to-r from-purple-600 to-blue-500 shadow-md transition-all duration-200 hover:from-purple-700 hover:to-blue-600 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 text-sm sm:text-base"
          style={{ letterSpacing: '0.03em' }}
        >
          Register Now
        </a>
        {/* Sidebar for mobile */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 bg-black bg-opacity-60 flex">
            <div className="w-64 bg-background h-full shadow-lg flex flex-col p-6">
              <button
                className="self-end mb-6 text-white text-2xl"
                onClick={() => setSidebarOpen(false)}
                aria-label="Close navigation menu"
              >
                &times;
              </button>
              <nav className="flex flex-col gap-6">
                <a href="/" className="text-lg font-medium text-foreground hover:text-blue-500 transition" onClick={() => setSidebarOpen(false)}>Home</a>
                <a href="#about" className="text-lg font-medium text-foreground hover:text-blue-500 transition" onClick={() => setSidebarOpen(false)}>About</a>
                <a href="#why-attend" className="text-lg font-medium text-foreground hover:text-blue-500 transition" onClick={() => setSidebarOpen(false)}>Why Attend</a>
                <a href="#contact" className="text-lg font-medium text-foreground hover:text-blue-500 transition" onClick={() => setSidebarOpen(false)}>Contact</a>
                <a href="#register" className="mt-4 px-4 py-2 rounded-full text-white bg-gradient-to-r from-purple-600 to-blue-500 shadow-md transition-all duration-200 hover:from-purple-700 hover:to-blue-600 text-base" onClick={() => setSidebarOpen(false)}>Register Now</a>
              </nav>
            </div>
            <div className="flex-1" onClick={() => setSidebarOpen(false)} />
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;