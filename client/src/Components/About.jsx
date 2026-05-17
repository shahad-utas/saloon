import React from "react";

export const projectInfo = {
  name: "Velvet Glow Salon",
  description:
    "Velvet Glow Salon is a booking web application for salon services.",
  features: ["services", "booking", "appointments", "reviews", "profile"],
};

export const salonServices = [
  "Hair Cut",
  "Hair Color",
  "Makeup",
  "Manicure",
  "Pedicure",
];

export const teamMembers = ["Shihab", "Salon Team"];

export const getServiceCount = () => salonServices.length;

export const getTeamSize = () => teamMembers.length;

export const getProjectTitle = () => projectInfo.name;

export const isSalonFeatureEnabled = (feature) => {
  return projectInfo.features.includes(feature.toLowerCase());
};

const About = () => {
  return (
    <div>
      <h2>About Velvet Glow Salon</h2>

      <p>
        Velvet Glow Salon is a booking web application that helps customers book
        salon services and manage their appointments online.
      </p>

      <h3>Salon Services</h3>
      <ul>
        {salonServices.map((service) => (
          <li key={service}>{service}</li>
        ))}
      </ul>

      <h3>Team Members</h3>
      <ul>
        {teamMembers.map((member) => (
          <li key={member}>{member}</li>
        ))}
      </ul>
    </div>
  );
};

export default About;
