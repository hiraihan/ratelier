import { useState } from 'react';
import './FAQ.css';
import { ChevronDown } from 'lucide-react';
import useScrollReveal from '../hooks/useScrollReveal';

const FAQ = () => {
    const headerRef = useScrollReveal();
    const listRef = useScrollReveal({ threshold: 0.1 });
    const [openIndex, setOpenIndex] = useState(null);

    const faqs = [
        {
            question: 'Berapa lama waktu pengerjaan website?',
            answer: 'Tergantung kompleksitas proyek. Landing page biasanya 1-3 hari, company profile 5-7 hari, dan web app kustom 4-8 minggu. Kami akan memberikan estimasi waktu yang detail setelah konsultasi awal.'
        },
        {
            question: 'Apakah saya bisa request revisi?',
            answer: 'Tentu! Setiap paket sudah termasuk jatah revisi. Untuk paket Starter 2x revisi, Professional 5x revisi, dan Enterprise unlimited revisi. Revisi tambahan bisa diakomodasi dengan biaya terpisah.'
        },
        {
            question: 'Apakah website sudah termasuk domain dan hosting?',
            answer: 'Ya, untuk paket Professional dan Enterprise sudah termasuk domain, hosting, dan SSL selama 1 tahun pertama. Untuk paket Starter, sudah termasuk domain dan hosting dasar.'
        },
        {
            question: 'Teknologi apa yang digunakan?',
            answer: 'Kami menggunakan teknologi modern seperti React, Next.js, dan Node.js untuk memastikan website Anda cepat, aman, dan mudah dikelola. Stack teknologi bisa disesuaikan dengan kebutuhan proyek.'
        },
        {
            question: 'Apakah ada dukungan setelah website jadi?',
            answer: 'Ya, semua paket termasuk dukungan pasca-peluncuran. Paket Starter 14 hari, Professional 30 hari, dan Enterprise 90 hari. Kami juga menawarkan paket maintenance bulanan untuk dukungan jangka panjang.'
        },
        {
            question: 'Bagaimana cara memulai proyek?',
            answer: 'Cukup hubungi kami via WhatsApp atau form kontak di bawah. Kami akan menjadwalkan konsultasi gratis untuk memahami kebutuhan Anda, lalu memberikan proposal dan estimasi biaya.'
        },
    ];

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section id="faq" className="section faq-section">
            <div className="container">
                <div className="section-header reveal" ref={headerRef}>
                    <h2 className="section-title">Frequently Asked <span className="text-gradient">Questions</span>.</h2>
                    <p className="section-subtitle">
                        Jawaban atas pertanyaan yang sering ditanyakan oleh calon klien kami.
                    </p>
                </div>

                <div className="faq-list reveal" ref={listRef}>
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className={`faq-item ${openIndex === index ? 'faq-open' : ''}`}
                        >
                            <button
                                className="faq-question"
                                onClick={() => toggleFAQ(index)}
                                aria-expanded={openIndex === index}
                            >
                                <span>{faq.question}</span>
                                <ChevronDown size={20} className="faq-chevron" />
                            </button>
                            <div className="faq-answer">
                                <p>{faq.answer}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
