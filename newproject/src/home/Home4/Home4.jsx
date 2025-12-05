import React from "react";
import "./Home4.css";
import img1 from "../../assets/staff-1.jpg";
import img2 from "../../assets/staff-2.jpg";
import img3 from "../../assets/staff-3.jpg";
import Teamcard from "../../component/Teamcard";

const data ={
  heading: "Team & staff",
  title: "Our Team",
  paragraph: `We have a professional team with years of  experience in providing
  high-quality services.`
}

export default function Home4() {
  return (
    <section className="team-section">

      <div className="team-left">
        <h2 className="head">{data.heading}</h2>
        <h2 className="team-heading">{data.title}</h2>
        <p className="team-paragraph">
          {data.paragraph}
         
        </p>
        <button className="team-btn">VIEW ALL STAFF</button>
      </div>

    
      <div className="team-right">
        <Teamcard Name="John Doe" Role="Cleaning Expert" img1={img1} />
        <Teamcard Name="Jane Smith" Role="Customer Support" img1={img2} />  
        <Teamcard Name="Mike Johnson" Role="Operations Manager" img1={img3} />
      </div>
    </section>
  );
};


