import './Advantages.css';
import { CheckCircle2 } from 'lucide-react';
import useScrollReveal from '../hooks/useScrollReveal';

const Advantages = () => {
    const contentRef = useScrollReveal();
    const visualRef = useScrollReveal({ threshold: 0.2 });

    const points = [
        {
            title: 'Desain Eksklusif & Modern',
            desc: 'Kami tidak menggunakan template. Setiap website dibuat khusus (custom) dengan estetika terdepan yang mencerminkan identitas brand Anda.'
        },
        {
            title: 'Performa Optimal (SEO & Kecepatan)',
            desc: 'Kode yang bersih dan ringan memastikan website Anda memuat cepat dan mudah ditemukan di Google.'
        },
        {
            title: 'Responsif di Semua Perangkat',
            desc: 'Tampilan tetap sempurna dan nyaman digunakan baik dari HP, Tablet, maupun Desktop.'
        },
        {
            title: 'Dukungan & Konsultasi',
            desc: 'Tim kami selalu siap membantu dan berdiskusi untuk memastikan website Anda mencapai tujuannya.'
        }
    ];

    return (
        <section id="advantages" className="section advantages-section">
            <div className="container">
                <div className="advantages-layout">
                    <div className="advantages-content reveal" ref={contentRef}>
                        <div className="badge-text">Mengapa Ratelier?</div>
                        <h2 className="section-title advantages-title">
                            Standar Agensi, <br /><span className="text-gradient">Hasil Eksklusif</span>.
                        </h2>
                        <p className="advantages-subtitle">
                            Website berkualitas adalah investasi jangka panjang. Kami di Ratelier tidak sekadar "bikin web", tapi membangun aset digital yang memperkuat citra dan penjualan perusahaan Anda.
                        </p>

                        <div className="advantages-list">
                            {points.map((point, i) => (
                                <div key={i} className="advantage-item">
                                    <div className="advantage-icon">
                                        <CheckCircle2 color="var(--accent-secondary)" />
                                    </div>
                                    <div className="advantage-text">
                                        <h4>{point.title}</h4>
                                        <p>{point.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="advantages-visual reveal" ref={visualRef}>
                        <div className="mockup-container">
                            <div className="mockup-frame">
                                <div className="mockup-header">
                                    <span></span><span></span><span></span>
                                </div>
                                <div className="mockup-body">
                                    <div className="mockup-content mock-pulse">
                                        <div className="mock-line w-70"></div>
                                        <div className="mock-line w-40"></div>
                                        <div className="mock-box"></div>
                                        <div className="mock-grid">
                                            <div className="mock-card"></div>
                                            <div className="mock-card"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="mockup-glow"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Advantages;
