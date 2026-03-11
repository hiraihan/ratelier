import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import WhatsAppButton from './WhatsAppButton';
import ThemeToggle from './ThemeToggle';
import './Navbar.css';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Layanan', href: '#services' },
        { name: 'Portfolio', href: '#portfolio' },
        { name: 'Harga', href: '#pricing' },
        { name: 'FAQ', href: '#faq' },
    ];

    const handleScrollToSection = (e, href) => {
        e.preventDefault();
        setIsMobileMenuOpen(false);
        const element = document.querySelector(href);
        if (element) {
            const navbarHeight = 80;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.scrollY - navbarHeight;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    return (
        <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
            <div className="container navbar-container">
                {/* Logo */}
                <a href="#" className="navbar-logo" onClick={(e) => handleScrollToSection(e, '#home')}>
                    Ratelier<span className="text-gradient">.</span>
                </a>

                {/* Desktop Navigation */}
                <div className="navbar-links desktop-only">
                    {navLinks.map((link, index) => (
                        <a
                            key={index}
                            href={link.href}
                            className="nav-link"
                            onClick={(e) => handleScrollToSection(e, link.href)}
                        >
                            {link.name}
                        </a>
                    ))}
                </div>

                {/* CTA Button + Theme Toggle */}
                <div className="navbar-cta desktop-only">
                    <WhatsAppButton text="Konsultasi Gratis" variant="outline" className="navbar-btn" />
                    <ThemeToggle />
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="mobile-menu-btn mobile-only"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label="Toggle menu"
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu Dropdown */}
            <div className={`mobile-menu ${isMobileMenuOpen ? 'is-open' : ''}`}>
                <div className="mobile-menu-content">
                    {navLinks.map((link, index) => (
                        <a
                            key={index}
                            href={link.href}
                            className="mobile-nav-link"
                            onClick={(e) => handleScrollToSection(e, link.href)}
                        >
                            {link.name}
                        </a>
                    ))}
                    <div className="mobile-menu-cta">
                        <ThemeToggle />
                        <WhatsAppButton text="Konsultasi Gratis" variant="primary" />
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
