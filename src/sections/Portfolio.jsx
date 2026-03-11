import './Portfolio.css';
import useScrollReveal from '../hooks/useScrollReveal';

const Portfolio = () => {
    const headerRef = useScrollReveal();
    const gridRef = useScrollReveal({ threshold: 0.1 });

    /**
     * Cara mengganti screenshot:
     * 1. Simpan file gambar (PNG/JPG/WebP) ke folder public/portfolio/
     * 2. Update field `image` di bawah dengan path file, contoh: '/portfolio/nama-file.png'
     * 3. Ukuran disarankan: 800x600px atau rasio 4:3
     */
    const projects = [
        {
            title: 'E-Commerce Dashboard',
            category: 'Dashboard Management',
            image: '/portfolio/project-1.svg',
            features: ['Analytics Real-time', 'Order Management', 'Inventory System'],
        },
        {
            title: 'Firma Hukum Indonesia',
            category: 'Company Profile',
            image: '/portfolio/project-2.svg',
            features: ['Desain Profesional', 'Multi-bahasa', 'Contact Form'],
        },
        {
            title: 'KedaiCiamik',
            category: 'Landing Page',
            image: '/portfolio/project-3.svg',
            features: ['Design Modern', 'CTA Optimized', 'SEO Friendly'],
        },
    ];

    return (
        <section id="portfolio" className="section portfolio-section">
            <div className="container">
                <div className="section-header reveal" ref={headerRef}>
                    <h2 className="section-title">Hasil Karya <span className="text-gradient">Terpilih</span>.</h2>
                    <p className="section-subtitle">
                        Beberapa contoh proyek yang telah kami kerjakan untuk klien dari berbagai industri.
                    </p>
                </div>

                <div className="portfolio-grid reveal-stagger" ref={gridRef}>
                    {projects.map((project, index) => (
                        <div key={index} className="portfolio-card">
                            <div className="portfolio-card-preview">
                                <img
                                    src={project.image}
                                    alt={`Screenshot ${project.title}`}
                                    className="portfolio-image"
                                    loading="lazy"
                                />
                            </div>
                            <div className="portfolio-card-info">
                                <span className="portfolio-category">{project.category}</span>
                                <h3 className="portfolio-title">{project.title}</h3>
                                <div className="portfolio-features">
                                    {project.features.map((feat, i) => (
                                        <span key={i} className="portfolio-feature-tag">{feat}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
