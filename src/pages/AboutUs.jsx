// src/pages/Home.jsx
import React from "react";

import aboutbanner from "../assets/images/aboutbanner.png"; // 👈 adjust path if needed
import Tools from "../components/Tools";
import PenPencil from "../components/PenPencil";
import Bags from "../components/Bags";
import AllStationary from "../components/AllStationary"; 

import MyTeam from "../components/MyTeam";


export default function AboutUs() {
  return (

    <div className="px-6 md:px-12 lg:px-20"> 

      {/* Banner Section */}
      <section className="my-8 text-center">
        <img
          src={aboutbanner}
          alt="about Banner"
          className="rounded-2xl shadow-lg mx-auto w-full max-w-6xl"
        />
      </section>

       <Tools />
       <PenPencil/>
       <Bags />
       <AllStationary />
       
       <MyTeam />
      

      
    </div>
  );
}
