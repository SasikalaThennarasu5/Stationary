import React from "react";
import imgPen from "../assets/images/notepen.png"; // <- rename if needed
import imgNotebook from "../assets/images/notebook.png"; // <- rename if needed
import imgSticky from "../assets/images/stickynote.png"; // <- rename if needed
import imgStapler from "../assets/images/stapler.png"; // <- rename if needed


export default function AllStationary() {
return (
<section className="font-roboto bg-white">
<div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-10 py-12 md:py-16">
{/* Heading */}
<header className="max-w-4xl mx-auto text-left mb-8">
<h2 className="text-lg md:text-xl font-bold tracking-tight text-black">
ALL STATIONERY
</h2>
<p className="mt-3 text-[15px] leading-relaxed text-neutral-700">
We offer a wide range of stationery essentials, from notebooks, folders, and sticky notes to markers, staplers, and rulers. Each item is chosen for quality, functionality, and style—perfect for school, office, or creative use.
</p>
</header>


{/* Images Grid */}
<div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 items-center justify-items-center">
<figure className="rounded-2xl overflow-hidden shadow-[0_6px_20px_rgba(0,0,0,0.08)] bg-[#D3DFF8] flex justify-center p-4">
<img
src={imgPen}
alt="Silver pen"
className="w-full h-full object-contain max-h-[180px]"
loading="eager"
/>
</figure>


<figure className="rounded-2xl overflow-hidden shadow-[0_6px_20px_rgba(0,0,0,0.08)] bg-[#D3DFF8] flex justify-center p-4">
<img
src={imgNotebook}
alt="Small spiral notebook"
className="w-full h-full object-contain max-h-[180px]"
loading="lazy"
/>
</figure>


<figure className="rounded-2xl overflow-hidden shadow-[0_6px_20px_rgba(0,0,0,0.08)] bg-[#D3DFF8] flex justify-center p-4">
<img
src={imgSticky}
alt="Yellow sticky note with pin"
className="w-full h-full object-contain max-h-[180px]"
loading="lazy"
/>
</figure>


<figure className="rounded-2xl overflow-hidden shadow-[0_6px_20px_rgba(0,0,0,0.08)] bg-[#D3DFF8] flex justify-center p-4">
<img
src={imgStapler}
alt="Red stapler"
className="w-full h-full object-contain max-h-[180px]"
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