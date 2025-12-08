import React, { useState } from "react";

import FormField from "./FormField";

export default function AppointmentForm() {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        service: "",
        cleaner: ""
    });

    const handleChange = (e) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form submitted:", formData);
    };

    return (
        <div className="appointment-form-container">
            <form className="appointment-form" onSubmit={handleSubmit}>

                <FormField
                    label="Name"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                />

                <FormField
                    type="tel"
                    label="Phone Number"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                />

                <FormField
                    type="select"
                    label="Services"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    options={[
                        { value: "deep-cleaning", label: "Deep Cleaning" },
                        { value: "regular-cleaning", label: "Regular Cleaning" },
                        { value: "window-cleaning", label: "Window Cleaning" },
                    ]}
                />

                <FormField
                    type="select"
                    label="Cleaners"
                    name="cleaner"
                    value={formData.cleaner}
                    onChange={handleChange}
                    options={[
                        { value: "cleaner1", label: "Cleaner 1" },
                        { value: "cleaner2", label: "Cleaner 2" },
                        { value: "cleaner3", label: "Cleaner 3" },
                    ]}
                />

             <div className="form-button-wrapper">
                <button type="submit" className="appointment-button">
                    Book Appointment
                </button>
             </div>
            </form>
        </div>
    );
}
