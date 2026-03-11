import './Testimonials.css';
import { Star, Quote } from 'lucide-react';
import useScrollReveal from '../hooks/useScrollReveal';

const Testimonials = () => {
    const headerRef = useScrollReveal();
    const gridRef = useScrollReveal({ threshold: 0.1 });

    const testimonials = [
        {
            name: 'Ahmad Fauzan',
            role: 'CEO, PT Maju Bersama',
            text: 'Ratelier benar-benar mengubah cara klien memandang bisnis kami. Website yang mereka buat sangat profesional dan langsung meningkatkan inquiry dari calon client.',
            rating: 5
        },
        {
            name: 'Siti Nurhaliza',
            role: 'Marketing Director, Firma Hukum Adisatya',
            text: 'Prosesnya transparan dan komunikasinya sangat baik. Hasil akhirnya melebihi ekspektasi kami. Website company profile kami sekarang jadi kebanggaan perusahaan.',
            rating: 5
        },
        {
            name: 'Budi Santoso',
            role: 'Founder, TokoBaju.id',
            text: 'Dashboard management yang dibuatkan sangat memudahkan tim kami dalam mengelola pesanan harian. Desainnya modern dan sangat intuitif.',
            rating: 5
        }
    ];

    return (
        <section id="testimonials" className="section testimonials-section">
            <div className="container">
                <div className="section-header reveal" ref={headerRef}>
                    <h2 className="section-title">Apa Kata <span className="text-gradient">Klien Kami</span>.</h2>
                    <p className="section-subtitle">
                        Kepuasan klien adalah prioritas utama. Berikut testimoni dari mereka yang telah bekerja sama dengan kami.
                    </p>
                </div>

                <div className="testimonials-grid reveal-stagger" ref={gridRef}>
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="testimonial-card">
                            <div className="testimonial-quote-icon">
                                <Quote size={24} />
                            </div>
                            <div className="testimonial-rating">
                                {Array.from({ length: testimonial.rating }).map((_, i) => (
                                    <Star key={i} size={16} fill="var(--accent-secondary)" color="var(--accent-secondary)" />
                                ))}
                            </div>
                            <p className="testimonial-text">{testimonial.text}</p>
                            <div className="testimonial-author">
                                <div className="testimonial-avatar">
                                    {testimonial.name.charAt(0)}
                                </div>
                                <div className="testimonial-author-info">
                                    <h4>{testimonial.name}</h4>
                                    <p>{testimonial.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
