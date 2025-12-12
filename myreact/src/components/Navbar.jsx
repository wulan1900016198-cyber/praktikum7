import logo from '../assets/NavMenu.svg'
import menuIcon from '../assets/Icon.svg'
function Navbar() {
  return (
    <nav className="w-full flex items-center justify-between px-6 py-4 shadow">
      
      {/* LOGO */}
      <div className="flex items-center gap-2">
        <img src={logo} alt="Logo" className="w-8 h-8" />
        <h1 className="text-2xl font-bold">Ruang Ekspresi</h1>
      </div>

      {/* MENU ICON */}
      <img 
        src={menuIcon} 
        alt="Menu" 
        className="w-7 h-7 cursor-pointer md:hidden" // mobile only
      />

      {/* NAV LINKS (hidden di mobile) */}
      <div className="hidden md:flex gap-6">
        <a href="#" className="hover:text-blue-500">Home</a>
        <a href="#" className="hover:text-blue-500">Gallery</a>
        <a href="#" className="hover:text-blue-500">About</a>
      </div>

    </nav>
  );
}

export default Navbar;
