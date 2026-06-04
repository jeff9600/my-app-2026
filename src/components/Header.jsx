import React from 'react';
import './Header.css';

const Header = () => {
    return (
        <header id="header">
            <div class="nav-brand">JOHN DOE</div>
            <nav>
            <ul>
                <li><a href="index.html">HOME</a></li>
                <li><a href="services.html">SERVICES</a></li>
                <li><a href="portfolio.html">PORTFOLIO</a></li>
                <li><a href="contact.html" class="active">CONTACT</a></li>
                <li><a href="mentions.html">MENTIONS LÉGALES</a></li>
            </ul>
            </nav>
        </header>
    );
};

export default Header;