
const Header = () => (
  <header className="w-full bg-background border-b border-border shadow-sm z-20 sticky top-0">
    <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between py-3 px-4 sm:px-6 gap-2 sm:gap-0">
      {/* Logo */}
      <div className="flex items-center mb-2 sm:mb-0">
        <img src="/observenow-logo.webp" alt="Observe Now Logo" className="h-8 sm:h-10 w-auto mr-4 sm:mr-6" />
      </div>
      {/* Navigation */}
      <nav className="flex items-center gap-4 sm:gap-8 flex-wrap justify-center sm:justify-start">
        <a href="/" className="text-base sm:text-lg font-medium text-foreground hover:text-blue-500 transition">Home</a>
        <a href="#about" className="text-base sm:text-lg font-medium text-foreground hover:text-blue-500 transition">About</a>
        <a href="#why-attend" className="text-base sm:text-lg font-medium text-foreground hover:text-blue-500 transition">Why Attend</a>
        <a href="#contact" className="text-base sm:text-lg font-medium text-foreground hover:text-blue-500 transition">Contact</a>
      </nav>
      {/* Register Now Button */}
      <a
        href="#register"
        className="mt-2 sm:mt-0 sm:ml-8 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full font-bold text-white bg-gradient-to-r from-purple-600 to-blue-500 shadow-md transition-all duration-200 hover:from-purple-700 hover:to-blue-600 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 text-sm sm:text-base"
        style={{ letterSpacing: '0.03em' }}
      >
        Register Now
      </a>
    </div>
  </header>
);

export default Header;