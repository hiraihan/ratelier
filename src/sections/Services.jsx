import './Services.css';
import ServiceCard from '../components/ServiceCard';
import { Layout, Building, LayoutDashboard, CodeXml } from 'lucide-react';
import useScrollReveal from '../hooks/useScrollReveal';

const Services = () => {
    const headerRef = useScrollReveal();
    const gridRef = useScrollReveal({ threshold: 0.1 });

    const services = [
        {
            icon: Layout,
            title: 'Landing Page Spesialis',
            description: 'Halaman tunggal yang difokuskan pada konversi tinggi untuk campaign marketing atau promosi produk Anda.',
            delay: 0.1
        },
        {
            icon: Building,
            title: 'Company Profile',
            description: 'Representasi digital bisnis Anda dengan desain profesional untuk meningkatkan kredibilitas dan trust klien.',
            delay: 0.2
        },
        {
            icon: LayoutDashboard,
            title: 'Dashboard Management',
            description: 'Sistem informasi berbasis web dengan UI/UX modern untuk mengelola data bisnis Anda secara efisien.',
            delay: 0.3
        },
        {
            icon: CodeXml,
            title: 'Custom Web Application',
            description: 'Solusi perangkat lunak kustom yang dirancang khusus untuk memenuhi kebutuhan dan workflow unik bisnis Anda.',
            delay: 0.4
        }
    ];

    return (
        <section id="services" className="section services-section">
            <div className="container">
                <div className="section-header reveal" ref={headerRef}>
                    <h2 className="section-title">Solusi Digital <span className="text-gradient">Terbaik</span>.</h2>
                    <p className="section-subtitle">
                        Pilih layanan yang paling sesuai dengan kebutuhan bisnis Anda. Setiap proyek dikerjakan secara kustom, tanpa template.
                    </p>
                </div>

                <div className="services-grid reveal-stagger" ref={gridRef}>
                    {services.map((service, index) => (
                        <ServiceCard
                            key={index}
                            icon={service.icon}
                            title={service.title}
                            description={service.description}
                            delay={service.delay}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
