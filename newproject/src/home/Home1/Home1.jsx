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
        title="Leave the house cleaning chores to us."
        description="Let us do the dirty work, so you don't have to."
        buttonText="LEARN MORE"
      />

      <AppointmentForm />
    </main>
  );
}
