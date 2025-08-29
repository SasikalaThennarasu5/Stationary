import React from "react";
import imgBag1 from "../assets/images/bag1.png"; // <- rename if needed
import imgBag2 from "../assets/images/bag2.png"; // <- rename if needed


export default function Bags() {
return (
<section className="font-roboto bg-white">
<div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-10 py-12 md:py-16">
{/* Heading */}
<header className="max-w-4xl mx-auto text-left mb-8">
<h2 className="text-lg md:text-xl font-bold tracking-tight text-black">
BAGS
</h2>
<p className="mt-3 text-[15px] leading-relaxed text-neutral-700">
Our school and office bags combine durability, comfort, and smart design to keep you organized on the go. Whether for class or the workplace, they’re built to carry what matters most—safely and in style.
</p>
</header>


{/* Images Row */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-center">
<figure className="rounded-2xl overflow-hidden shadow-[0_6px_20px_rgba(0,0,0,0.08)] bg-[#D3DFF8] flex justify-center">
<img
src={imgBag1}
alt="Black leather office bag"
className="w-full h-full object-contain max-h-[320px]"
loading="eager"
/>
</figure>


<figure className="rounded-2xl overflow-hidden shadow-[0_6px_20px_rgba(0,0,0,0.08)] bg-[#D3DFF8] flex justify-center">
<img
src={imgBag2}
alt="Brown leather satchel bag"
className="w-full h-full object-contain max-h-[320px]"
loading="lazy"
/>
</figure>
</div>


{/* Accent underline */}
<div className="hidden md:block mt-12 h-1 w-20 mx-auto rounded-full bg-[#097AFA]"></div>
</div>
</section>
);
}