import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-top">
                    <div className="footer-brand">
                        <h3 className="footer-logo">Ratelier<span className="text-gradient">.</span></h3>
                        <p className="footer-desc">
                            Mitra digital Anda dalam merancang website dan aplikasi kustom yang menghasilkan dampak nyata bagi bisnis.
                        </p>
                    </div>

                    <div className="footer-links-group">
                        <div className="footer-links">
                            <h4>Layanan</h4>
                            <ul>
                                <li><a href="#services">Landing Page</a></li>
                                <li><a href="#services">Company Profile</a></li>
                                <li><a href="#services">Dashboard Admin</a></li>
                                <li><a href="#services">Custom App</a></li>
                                <li><a href="#portfolio">Portfolio</a></li>
                            </ul>
                        </div>

                        <div className="footer-links">
                            <h4>Perusahaan</h4>
                            <ul>
                                <li><a href="#pricing">Harga</a></li>
                                <li><a href="#faq">FAQ</a></li>
                                <li><a href="#contact">Kontak</a></li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p className="copyright">&copy; {currentYear} Ratelier. All rights reserved.</p>
                    <div className="footer-legal">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
