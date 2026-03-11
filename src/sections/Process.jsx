import './Process.css';
import { MessageSquare, Palette, Code2, Rocket } from 'lucide-react';
import useScrollReveal from '../hooks/useScrollReveal';

const Process = () => {
    const headerRef = useScrollReveal();
    const stepsRef = useScrollReveal({ threshold: 0.1 });

    const steps = [
        {
            icon: MessageSquare,
            number: '01',
            title: 'Konsultasi',
            description: 'Kami mendengarkan kebutuhan Anda secara mendalam dan memberikan rekomendasi solusi terbaik.'
        },
        {
            icon: Palette,
            number: '02',
            title: 'Desain',
            description: 'Tim desain kami membuat mockup visual yang detail sebelum masuk ke tahap development.'
        },
        {
            icon: Code2,
            number: '03',
            title: 'Development',
            description: 'Kode ditulis dengan standar terbaik — bersih, cepat, dan mudah dikelola.'
        },
        {
            icon: Rocket,
            number: '04',
            title: 'Launch & Support',
            description: 'Website Anda go-live dengan dukungan pasca-peluncuran untuk memastikan semuanya berjalan lancar.'
        }
    ];

    return (
        <section id="process" className="section process-section">
            <div className="container">
                <div className="section-header reveal" ref={headerRef}>
                    <h2 className="section-title">Bagaimana Kami <span className="text-gradient">Bekerja</span>.</h2>
                    <p className="section-subtitle">
                        Proses yang transparan dan terstruktur, dari ide awal hingga website Anda tayang.
                    </p>
                </div>

                <div className="process-timeline reveal-stagger" ref={stepsRef}>
                    {steps.map((step, index) => (
                        <div key={index} className="process-step">
                            <div className="process-step-number">{step.number}</div>
                            <div className="process-step-icon">
                                <step.icon size={24} />
                            </div>
                            <h3 className="process-step-title">{step.title}</h3>
                            <p className="process-step-desc">{step.description}</p>
                            {index < steps.length - 1 && <div className="process-connector"></div>}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Process;
