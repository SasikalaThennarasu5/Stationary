import React from "react";
import imgPens from "../assets/images/pens.png"; // <- rename if needed
import imgPencils from "../assets/images/pencils.png"; // <- rename if needed


export default function PenPencil() {
return (
<section className="font-roboto bg-white">
<div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-10 py-12 md:py-16">
{/* Heading */}
<header className="max-w-4xl mx-auto text-left mb-8">
<h2 className="text-lg md:text-xl font-bold tracking-tight text-black">
PEN & PENCIL
</h2>
<p className="mt-3 text-[15px] leading-relaxed text-neutral-700">
At Supplyhive, we believe a great pen is more than just a writing tool—it’s an expression of thought, precision, and personality. From smooth everyday ballpoints to elegant signature pens, we offer reliable writing instruments designed for comfort, style, and performance.
</p>
</header>


{/* Images Row */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-center">
<figure className="rounded-2xl overflow-hidden shadow-[0_6px_20px_rgba(0,0,0,0.08)] bg-[#D3DFF8] flex justify-center">
<img
src={imgPens}
alt="Assorted pens"
className="w-full h-full object-contain max-h-[320px]"
loading="eager"
/>
</figure>


<figure className="rounded-2xl overflow-hidden shadow-[0_6px_20px_rgba(0,0,0,0.08)] bg-[#D3DFF8] flex justify-center">
<img
src={imgPencils}
alt="Colored pencils"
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