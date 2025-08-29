import React from "react";
import notebook from "../assets/images/notebook.png"; // replace with your image

export default function Essentials() {
  return (
    <section className="py-12 px-8 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left side - text */}
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold mb-2">1. Writing Essentials</h3>
            <p className="text-gray-700">
              From everyday ballpoint pens to premium gel pens and highlighters, 
              our writing tools ensure clarity, comfort, and reliability. Perfect 
              for classrooms, offices, or creative spaces.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-2">2. Paper Products</h3>
            <p className="text-gray-700">
              Whether it’s notebooks, notepads, printer paper, or sticky notes, 
              our paper supplies cover every need with durability and smooth 
              performance.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-2">3. Classroom & Office Tools</h3>
            <p className="text-gray-700">
              Keep workspaces efficient with rulers, staplers, scissors, erasers, 
              and more. These tools bring order and precision to daily tasks in 
              both educational and professional environments.
            </p>
          </div>
        </div>

        {/* Right side - image with hover */}
        <div className="flex justify-center">
          <div className="overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition duration-300">
            <img
              src={notebook}
              alt="Notebook and Pen"
              className="w-full h-auto transform hover:scale-105 transition duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
