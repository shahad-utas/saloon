import React from "react";
import { useNavigate } from "react-router-dom";

import haircut from "../images/haircut.jpg";
import haircolor from "../images/haircolor.jpg";
import makeup from "../images/makeup.jpg";
import manicure from "../images/manicure.jpg";
import pedicure from "../images/pedicure.jpg";

const Services = () => {
  const navigate = useNavigate();

  const services = [
    {
      name: "Hair Cut",
      price: 5,
      image: haircut,
      description: "Precision cuts and soft styling tailored to your look.",
    },
    {
      name: "Hair Color",
      price: 10,
      image: haircolor,
      description: "Rich tones, glossy finish, and elegant color refresh.",
    },
    {
      name: "Makeup",
      price: 15,
      image: makeup,
      description:
        "Refined makeup application for day events or special nights.",
    },
    {
      name: "Manicure",
      price: 7,
      image: manicure,
      description: "Beautifully groomed hands with a polished salon finish.",
    },
    {
      name: "Pedicure",
      price: 7,
      image: pedicure,
      description: "Relaxing foot care and clean elegant nail styling.",
    },
  ];

  return (
    <div className="services-page">
      <section className="services-layout">
        <div className="page-header text-center">
          <div className="page-eyebrow">Our signature collection</div>
          <h2 className="page-title">
            Beauty services crafted for every moment
          </h2>
          <p className="page-subtitle mx-auto">
            From polished hair appointments to graceful nail and makeup
            sessions, choose the service that suits your style and reserve it
            instantly.
          </p>
        </div>

        <div className="service-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <img
                className="service-image"
                src={service.image}
                alt={service.name}
              />

              <div className="service-body">
                <div className="service-meta">
                  <div>
                    <h5>{service.name}</h5>
                    <p>{service.description}</p>
                  </div>
                  <div className="service-price">{service.price} OMR</div>
                </div>

                <button
                  className="btn-main w-100"
                  onClick={() => navigate("/booking", { state: { service } })}
                >
                  Book This Service
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Services;
