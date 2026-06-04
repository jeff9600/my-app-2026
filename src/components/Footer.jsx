import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-section">
                    <h4>À propos</h4>
                    <p>Description de votre site ou entreprise.</p>
                </div>
                <div className="footer-section">
                    <h4>Liens</h4>
                    <ul>
                        <li><a href="#home">Accueil</a></li>
                        <li><a href="#about">À propos</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                </div>
                <div className="footer-section">
                    <h4>Contact</h4>
                    <p>Email: info@example.com</p>
                    <p>Téléphone: +33 1 23 45 67 89</p>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; 2025 Mon Site. Tous droits réservés.</p>
            </div>
        </footer>
    );
};

export default Footer;