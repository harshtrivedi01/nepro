import React from "react";
import "./Home1.css";
import img from "./../../assets/herosection.jpg";
import Banner from "../../component/Banner";
import AppointmentForm from "../../component/AppointmentForm";

export default function Home1() {
  return (
    <main className="main">
      <Banner
        image={img}
        title="All Your Files in One Secure Location."
        description="We store all your most important files in one secure location."
        buttonText="LEARN MORE"
      />

      <AppointmentForm />
    </main>
  );
}
