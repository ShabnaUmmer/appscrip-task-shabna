import React, { useState } from 'react';
import './Header.css'; // Make sure your CSS (from the previous step) is in this file
import { 
    FaSearch, 
    FaRegHeart, 
    FaShoppingBag, 
    FaBars, 
    FaTimes, 
    FaChevronDown 
} from 'react-icons/fa';

const Header = ({ onSearch }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(prev => !prev);
    };

    const handleSearchClick = () => {
        // This would typically open a search overlay/input on desktop
        console.log("Search icon clicked");
    };
    
    // Links for both desktop nav and mobile menu
    const navLinks = [
        { name: 'SHOP', href: '#shop' },
        { name: 'SKILLS', href: '#skills' },
        { name: 'STORIES', href: '#stories' },
        { name: 'ABOUT', href: '#about' },
        { name: 'CONTACT US', href: '#contact' }
    ];

    // Promotional messages for the desktop black banner
    const promoMessages = [
        'HANDCRAFTED & ETHICALLY SOURCED',
        'FREE SHIPPING ON ORDERS OVER $150',
        'NEW ARRIVALS - SHOP THE LATEST'
    ];

    

    return (
        <header className="main-header">
            {/* 1. Top Promotional Banner */}
            <div className="promo-banner">
                <div className="promo-text-group">
                    {promoMessages.map((msg, index) => (
                        <span key={index} className="promo-text">{msg}</span>
                    ))}
                </div>
            </div>

            {/* 2. Main Desktop Bar (Logo and Icons) */}
            <div className="main-desktop-bar">
                {/* Left Side (Menu Icon and Brand Icon) - Menu icon is hidden on Desktop */}
                <div className="nav-left">
                    <span className="mobile-brand-icon">
                        <img src="assets/images/logo.png" alt="Brand Icon" />
                    </span>
                </div>
                
                {/* Center: Main Logo */}
                <span className="logo">LOGO</span>

                {/* Right Side: Icons and Language Selector */}
                <div className="desktop-icons-group">
                    <FaSearch className="nav-icon" size={20} onClick={handleSearchClick} />
                    <FaRegHeart className="nav-icon" size={20} />
                    <FaShoppingBag className="nav-icon" size={20} />
                    <div className="language-selector">ENG <FaChevronDown size={10} /></div>
                </div>
            </div>
            
            {/* 3. Desktop Navigation Links Bar */}
            <nav className="desktop-nav-links">
                {navLinks.map(link => (
                    <a key={link.name} href={link.href} className="nav-link">{link.name}</a>
                ))}
            </nav>

            {/* ------------------------------------------------ */}
            {/* --- MOBILE VIEW (Header and Menu) --- */}
            {/* ------------------------------------------------ */}

            {/* Mobile Nav Bar (Visible on Mobile only) */}
            <div className="mobile-nav-bar">
                {/* Left Side: Hamburger and secondary icon */}
                <div className="nav-left">
                    <FaBars className="nav-icon menu-icon" size={24} onClick={toggleMobileMenu} />
                    <span className="mobile-brand-icon">
                        <img src="assets/images/logo.png" alt="Brand Icon" />
                    </span>
                </div>
                
                {/* Center: Logo */}
                <div className="nav-center">
                    <span className="logo">LOGO</span>
                </div>

                {/* Right Side: Search, Wishlist, Cart */}
                <div className="nav-right">
                    <FaSearch className="nav-icon" size={20} onClick={handleSearchClick} />
                    <FaRegHeart className="nav-icon" size={20} />
                    <FaShoppingBag className="nav-icon" size={20} />
                </div>
            </div>

            {/* Mobile Menu Dropdown (Full-screen overlay) */}
            {isMobileMenuOpen && (
                <div className="mobile-menu-overlay">
                    <div className="mobile-menu-content">
                        {/* Close Button and Logo Header */}
                        <div className="mobile-menu-header">
                            <span className="logo">LOGO</span>
                            <FaTimes size={24} onClick={toggleMobileMenu} className="close-icon" />
                        </div>

                        {/* Navigation Links */}
                        <ul className="mobile-nav-list">
                            {navLinks.map(link => (
                                <li key={link.name} onClick={toggleMobileMenu}>
                                    <a href={link.href}>{link.name}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;