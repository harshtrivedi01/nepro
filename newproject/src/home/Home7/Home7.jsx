
import "./Home7.css";
import img from "../../assets/work-1.jpg";

export default function Home7 () {
  return (
    <section
      className="video-banner"
      style={{ backgroundImage: `url(${img})` }}
    >
      <div className="video-overlay"></div>

      <div className="video-content">
        <h2 className="video-heading">Togerther we exploare new things</h2>
       
        <div className="play-btn">▶</div>
      </div>
    </section>
  );
};
