// src/components/TheTeam.jsx
import React from "react";
import ownerImg from "../assets/images/team1.png";
import managerImg from "../assets/images/team2.png";
import keeperImg from "../assets/images/team3.png";

export default function MyTeam() {
  const team = [
    {
      name: "Seth Rollins",
      role: "Shop Owner",
      image: ownerImg,
    },
    {
      name: "John",
      role: "Manager",
      image: managerImg,
    },
    {
      name: "Robin",
      role: "Shop Keeper",
      image: keeperImg,
    },
  ];

  return (
    <section className="w-full bg-white py-12 px-4 md:px-12 font-['Roboto']">
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-[#097AFA] mb-4">
          The Team
        </h2>
        <p className="text-gray-700 text-base md:text-lg leading-relaxed">
          Our team is a dedicated group of professionals passionate about
          delivering quality stationery in bulk with efficiency and care. With
          expertise in sourcing, logistics, and customer service, we ensure
          every order meets the highest standards.
        </p>
      </div>

      {/* Team Members */}
      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {team.map((member, index) => (
          <div
            key={index}
            className="flex flex-col items-center bg-[#D3DFF8] rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 p-6"
          >
            <img
              src={member.image}
              alt={member.name}
              className="w-full h-64 object-cover rounded-lg shadow-md"
            />
            <h3 className="mt-6 text-lg md:text-xl font-bold text-gray-900">
              {member.name}
            </h3>
            <p className="text-gray-600 text-sm md:text-base">{member.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
