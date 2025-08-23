import { useState } from "react";
import { APP_NAME } from "../../constants"
import { FiMenu, FiX } from "react-icons/fi";
import { NAVBAR_ITEMS } from "./navbar";


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="navbar">
      <div className="navbar-title">{APP_NAME}</div>
      {/* Desktop Menu */}
      <ul className="navbar-menu">
        {
          NAVBAR_ITEMS.map((navbarItem) => (
            <li key={navbarItem} className="navbar-item">{navbarItem}</li>
          ))
        }
      </ul>

      {/* Mobile Menu Toggle */}
      <button
        className="navbar-toggle"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <FiX /> : <FiMenu />}
      </button>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <ul className="navbar-dropdown">
          {
            NAVBAR_ITEMS.map((navbarItem) => (
              <li key={navbarItem} className="navbar-item">{navbarItem}</li>
            ))
          }
        </ul>
      )}
    </nav>
  )
}

export default Navbar;