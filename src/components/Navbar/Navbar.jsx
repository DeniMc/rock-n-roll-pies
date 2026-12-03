import React, {useState, useEffect} from 'react'
import { Link } from 'react-router-dom'
import Logo from '../../images/logo-white.png'
import { FaHamburger } from "react-icons/fa";
import { Button } from '../Button'
import { IoCloseSharp } from "react-icons/io5";
import './Navbar.css';


function Navbar() {

    const [click, setClick] = useState(false)
    const [button, setButton] = useState(true)
    const handleClick = () => setClick(!click);
    const closeMobileMenu = () => setClick(false);

    const showButton = () => {
        if (window.innerWidth <= 960) {
            setButton(false);
        } else {
            setButton(true);
        }
    };

    useEffect(() => {
        showButton();
    } )

    window.addEventListener('resize', showButton)

  return (
    <>
    <nav className='navbar'>
        <div className="navbar-container">
            <Link to="/" className="navbar-logo" onClick={closeMobileMenu}>
                <img className='pies-logo' src={Logo} alt="Rock and Roll Pies Logo" />
            </Link>
            <div className="menu-icon" onClick={handleClick}>
            {click ? <IoCloseSharp /> : <FaHamburger />}
            </div>
            <ul className={click ? 'nav-menu active' : 'nav-menu'}>
                <li className='nav-item'>
                    <Link to='/' className='nav-links' onClick={closeMobileMenu}>
                        Home
                    </Link>
                </li>
                <li className='nav-item'>
                    <Link to='/about' className='nav-links' onClick={closeMobileMenu}>
                        About
                    </Link>
                    </li>
                    <li className='nav-item'>
                    <Link to='/events' className='nav-links' onClick={closeMobileMenu}>
                        Events
                    </Link>
                    </li>
                    <li className='nav-item'>
                    <Link to='/socials' className='nav-links' onClick={closeMobileMenu}>
                        Follow us
                    </Link>
                </li>
                <li className='nav-item'>
                    <Link to='/gallery' className='nav-links' onClick={closeMobileMenu}>
                        Gallery
                    </Link>
                </li>
                <li className='nav-item'>
                    <Link to='/contact' className='nav-links-mobile' onClick={closeMobileMenu}>
                        Contact
                    </Link>
                </li>
            </ul>
            {button && <Button to="/contact" buttonStyle='btn--outline'>Contact Us</Button>}
            
        </div>
    </nav>
    </>
  )
}

export default Navbar