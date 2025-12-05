export default function Testimonial ({ title, designation, description, img }) {
    return (
        <div className="carousel-card">
        <div className="card-left">
            <img src={img} alt={title} className="card-image" />
        </div>
        <div className="card-right">
            <h3 className="card-title">{title}</h3>
            <p className="card-designation">{designation}</p>
            <p className="card-description">{description}</p>
        </div>
    </div>
    );
};