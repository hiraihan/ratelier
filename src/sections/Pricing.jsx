import './Pricing.css';
import WhatsAppButton from '../components/WhatsAppButton';
import { Check } from 'lucide-react';
import useScrollReveal from '../hooks/useScrollReveal';

const Pricing = () => {
    const headerRef = useScrollReveal();
    const gridRef = useScrollReveal({ threshold: 0.1 });

    const plans = [
        {
            name: 'Starter',
            price: '800',
            unit: 'k',
            description: 'Cocok untuk bisnis kecil yang butuh kehadiran online profesional.',
            features: [
                'Landing Page 1 halaman',
                'Desain responsif mobile',
                'Integrasi WhatsApp',
                'Domain & hosting 1 tahun',
                'Revisi 2x',
            ],
            popular: false,
            waMessage: 'Halo Ratelier, saya tertarik dengan paket Starter.',
        },
        {
            name: 'Professional',
            price: '3.5',
            unit: 'jt',
            description: 'Untuk bisnis yang serius membangun kredibilitas digital.',
            features: [
                'Company Profile multi-halaman',
                'Desain custom eksklusif',
                'Animasi & micro-interactions',
                'SEO on-page optimization',
                'Domain, hosting & SSL',
                'Revisi 5x',
                'Support 30 hari',
            ],
            popular: true,
            waMessage: 'Halo Ratelier, saya tertarik dengan paket Professional.',
        },
        {
            name: 'Enterprise',
            price: 'Custom',
            unit: '',
            description: 'Solusi kustom untuk kebutuhan bisnis yang kompleks.',
            features: [
                'Web App / Dashboard kustom',
                'Backend & database',
                'User authentication',
                'Payment gateway',
                'Desain UI/UX lengkap',
                'Revisi unlimited',
                'Support 90 hari',
                'Maintenance bulanan',
            ],
            popular: false,
            waMessage: 'Halo Ratelier, saya tertarik dengan paket Enterprise. Bisa diskusi lebih lanjut?',
        },
    ];

    return (
        <section id="pricing" className="section pricing-section">
            <div className="container">
                <div className="section-header reveal" ref={headerRef}>
                    <h2 className="section-title">Investasi untuk <span className="text-gradient">Bisnis Anda</span>.</h2>
                    <p className="section-subtitle">
                        Pilih paket yang sesuai dengan kebutuhan dan skala bisnis Anda. Semua harga bisa disesuaikan.
                    </p>
                </div>

                <div className="pricing-grid reveal-stagger" ref={gridRef}>
                    {plans.map((plan, index) => (
                        <div key={index} className={`pricing-card ${plan.popular ? 'pricing-popular' : ''}`}>
                            {plan.popular && <div className="pricing-badge">Paling Populer</div>}
                            <div className="pricing-card-header">
                                <h3 className="pricing-name">{plan.name}</h3>
                                <div className="pricing-price">
                                    {plan.price === 'Custom' ? (
                                        <span className="pricing-amount">Custom</span>
                                    ) : (
                                        <>
                                            <span className="pricing-currency">Rp</span>
                                            <span className="pricing-amount">{plan.price}</span>
                                            <span className="pricing-unit">{plan.unit}</span>
                                        </>
                                    )}
                                </div>
                                <p className="pricing-desc">{plan.description}</p>
                            </div>

                            <ul className="pricing-features">
                                {plan.features.map((feature, i) => (
                                    <li key={i}>
                                        <Check size={16} className="pricing-check" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <div className="pricing-cta">
                                <WhatsAppButton
                                    text="Pilih Paket"
                                    variant={plan.popular ? 'primary' : 'secondary'}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pricing;
