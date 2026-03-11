import { useState } from 'react';
import './Contact.css';
import { Send, User, Mail, MessageSquare } from 'lucide-react';
import useScrollReveal from '../hooks/useScrollReveal';

const Contact = () => {
    const headerRef = useScrollReveal();
    const formRef = useScrollReveal({ threshold: 0.1 });

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Kirim via WhatsApp dengan data form
        // TODO: Ganti dengan nomor WhatsApp asli
        const phoneNumber = "6281234567890";
        const waMessage = `Halo Ratelier!%0A%0ANama: ${formData.name}%0AEmail: ${formData.email}%0APesan: ${formData.message}`;
        const waUrl = `https://wa.me/${phoneNumber}?text=${waMessage}`;

        window.open(waUrl, '_blank');
        setIsSubmitted(true);

        // Reset form setelah 3 detik
        setTimeout(() => {
            setIsSubmitted(false);
            setFormData({ name: '', email: '', message: '' });
        }, 3000);
    };

    return (
        <section id="contact" className="section contact-section">
            <div className="container">
                <div className="section-header reveal" ref={headerRef}>
                    <h2 className="section-title">Hubungi <span className="text-gradient">Kami</span>.</h2>
                    <p className="section-subtitle">
                        Punya pertanyaan atau ingin memulai proyek? Isi form di bawah dan kami akan merespons segera.
                    </p>
                </div>

                <div className="contact-wrapper reveal" ref={formRef}>
                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="name" className="form-label">
                                <User size={16} /> Nama Lengkap
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Masukkan nama Anda"
                                required
                                className="form-input"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="email" className="form-label">
                                <Mail size={16} /> Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="email@anda.com"
                                required
                                className="form-input"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="message" className="form-label">
                                <MessageSquare size={16} /> Pesan
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Ceritakan tentang proyek atau kebutuhan Anda..."
                                required
                                rows={5}
                                className="form-input form-textarea"
                            />
                        </div>

                        <button
                            type="submit"
                            className={`form-submit ${isSubmitted ? 'form-submitted' : ''}`}
                            disabled={isSubmitted}
                        >
                            {isSubmitted ? (
                                'Terkirim ✓'
                            ) : (
                                <>
                                    Kirim Pesan <Send size={16} />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="contact-info">
                        <div className="contact-info-card">
                            <h3>Langsung Chat</h3>
                            <p>Prefer langsung ngobrol? Hubungi kami via WhatsApp untuk respons lebih cepat.</p>
                            <a
                                href="https://wa.me/6281234567890?text=Halo%20Ratelier%2C%20saya%20ingin%20bertanya."
                                target="_blank"
                                rel="noopener noreferrer"
                                className="contact-wa-link"
                            >
                                Chat di WhatsApp →
                            </a>
                        </div>

                        <div className="contact-info-card">
                            <h3>Jam Operasional</h3>
                            <p>Senin - Jumat: 09:00 - 18:00 WIB</p>
                            <p>Sabtu: 09:00 - 14:00 WIB</p>
                        </div>

                        <div className="contact-info-card">
                            <h3>Respons Time</h3>
                            <p>Kami biasanya merespons dalam 1-2 jam pada jam kerja.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
