import { useState } from "react";
import { APP_NAME } from "../../constants"
import { FiMenu, FiX } from "react-icons/fi";
import { NAVBAR_ITEMS } from "./navbar";


const Navigation = () => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <>
            <nav className={`navbar ${isOpen ? 'max-h-[10000px]' : 'max-h-[80px]'}`}>
                <div className="main-nav">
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
                </div>

            {/* Mobile Dropdown Menu */}
            { (
                <div
                    className={isOpen ? "visible" : "hidden"}
                >
                    <ul className="flex flex-col space-y-3 justify-center items-center">
                        {
                            NAVBAR_ITEMS.map((navbarItem) => (
                                <li key={navbarItem} className="navbar-item">{navbarItem}</li>
                            ))
                        }
                    </ul>
                </div>
            )}
            </nav>
        </>
    )
}

export default Navigation;
