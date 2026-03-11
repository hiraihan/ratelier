import WhatsAppButton from '../components/WhatsAppButton';
import './FinalCTA.css';
import useScrollReveal from '../hooks/useScrollReveal';

const FinalCTA = () => {
    const ctaRef = useScrollReveal();

    return (
        <section className="section final-cta-section">
            <div className="container">
                <div className="cta-box reveal" ref={ctaRef}>
                    <div className="cta-glow"></div>
                    <div className="cta-content">
                        <h2 className="cta-title">Siap Membawa Bisnis Anda ke <span className="text-gradient">Level Berikutnya?</span></h2>
                        <p className="cta-subtitle">
                            Konsultasi pertama GRATIS — tanpa komitmen. Ceritakan ide Anda, dan kami akan berikan rekomendasi terbaik untuk bisnis Anda.
                        </p>
                        <div className="cta-actions">
                            <WhatsAppButton text="Hubungi Kami Sekarang" variant="primary" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FinalCTA;
