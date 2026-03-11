import './Hero.css';
import WhatsAppButton from '../components/WhatsAppButton';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
    return (
        <section id="home" className="hero-section">
            <div className="hero-background">
                <div className="hero-gradient-orb orb-1"></div>
                <div className="hero-gradient-orb orb-2"></div>
                <div className="hero-grid"></div>
            </div>

            <div className="container hero-container fade-in">
                <h1 className="hero-title">
                    Bangun Identitas Digital Berkelas.<br />
                    <span className="text-gradient">Percepat Growth Bisnis Anda.</span>
                </h1>

                <p className="hero-subtitle">
                    Kami mendesain & membangun website yang menghasilkan leads
                    dan meningkatkan kepercayaan klien Anda.
                </p>

                <div className="hero-cta-group">
                    <WhatsAppButton text="Mulai Proyek Anda" variant="primary" className="hero-main-btn" />
                    <a href="#services" className="hero-secondary-btn">
                        Lihat Layanan <ArrowRight size={18} />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
