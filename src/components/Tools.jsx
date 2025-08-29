import React from "react";
import imgLeft from "../assets/images/trending5.png"; 
import imgCenter from "../assets/images/notepen.png"; 
import imgRight from "../assets/images/diary.png"; 


export default function Tools() {
return (
<section className="font-roboto bg-white">
<div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-10 py-12 md:py-16">
{/* Heading */}
<header className="text-center max-w-3xl mx-auto">
<h1 className="text-[22px] leading-tight md:text-[28px] font-bold tracking-tight text-black">
Tools for School, Fuel for Success
</h1>
<p className="mt-4 text-[15px] leading-relaxed text-neutral-700">
We provide quality stationery and school supplies to support learning, creativity, and organization. From classrooms to home desks, we’re here to help students and educators stay prepared and inspired.
</p>
</header>


{/* Image Row */}
<div className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
{/* Card 1 */}
<figure className="rounded-2xl overflow-hidden shadow-[0_6px_20px_rgba(0,0,0,0.08)] bg-[#D3DFF8]">
<img
src={imgLeft}
alt="Stationery kit in red theme"
className="w-full h-full object-cover aspect-[16/9] md:aspect-[4/3]"
loading="eager"
/>
</figure>


{/* Card 2 */}
<figure className="rounded-2xl overflow-hidden shadow-[0_6px_20px_rgba(0,0,0,0.08)] bg-[#D3DFF8]">
<img
src={imgCenter}
alt="Open notebook with pens"
className="w-full h-full object-cover aspect-[16/9] md:aspect-[4/3]"
loading="lazy"
/>
</figure>


{/* Card 3 */}
<figure className="rounded-2xl overflow-hidden shadow-[0_6px_20px_rgba(0,0,0,0.08)] bg-[#D3DFF8]">
<img
src={imgRight}
alt="Planner and pencil"
className="w-full h-full object-cover aspect-[16/9] md:aspect-[4/3]"
loading="lazy"
/>
</figure>
</div>


{/* Subtle brand accent bar for visual polish on large screens */}
<div className="hidden md:block mt-12 h-1 w-24 mx-auto rounded-full bg-[#097AFA]"></div>
</div>
</section>
);
}