import './ServiceCard.css';
import { ArrowUpRight } from 'lucide-react';

// eslint-disable-next-line no-unused-vars
const ServiceCard = ({ icon: Icon, title, description, delay = 0 }) => {
    const phoneNumber = "6285743237041";
    const message = `Halo Ratelier, saya ingin tahu lebih lanjut tentang layanan ${title}.`;
    const waUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    return (
        <div
            className="service-card"
            style={{ animationDelay: `${delay}s` }}
        >
            <div className="service-card-glow"></div>
            <div className="service-card-content">
                <div className="service-icon-wrapper">
                    <Icon className="service-icon" size={28} />
                </div>
                <h3 className="service-title">{title}</h3>
                <p className="service-description">{description}</p>

                <div className="service-footer">
                    <a href={waUrl} target="_blank" rel="noopener noreferrer" className="service-link">
                        Konsultasi <ArrowUpRight size={16} />
                    </a>
                </div>
            </div>
        </div>
    );
};

export default ServiceCard;
