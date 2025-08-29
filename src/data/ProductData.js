import commonInfo from "./CommonProductInfo";

import calculator1 from "../assets/images/calculator1.jpeg";
import calculator2 from "../assets/images/calculator2.jpeg";
import calculator3 from "../assets/images/calculator3.jpeg";
import calculator4 from "../assets/images/calculator4.jpeg";
import calculator5 from "../assets/images/calculator5.jpeg";
import calculator6 from "../assets/images/calculator6.jpeg";

import notebook1 from "../assets/images/notebook1.jpeg";
import notebook2 from "../assets/images/notebook2.jpeg";
import notebook3 from "../assets/images/notebook3.jpeg";
import notebook4 from "../assets/images/notebook4.jpeg";
import notebook5 from "../assets/images/notebook5.jpeg";
import notebook6 from "../assets/images/notebook6.jpeg";

import pen1 from "../assets/images/pen1.jpeg";
import pen2 from "../assets/images/pen2.jpeg";
import pen3 from "../assets/images/pen3.jpeg";
import pen4 from "../assets/images/pen4.jpeg";
import pen5 from "../assets/images/pen5.jpeg";
import pen6 from "../assets/images/pen6.jpeg";

import sketchbook1 from "../assets/images/sketchbook1.jpeg";
import sketchbook2 from "../assets/images/sketchbook2.jpeg";
import sketchbook3 from "../assets/images/sketchbook3.jpeg";
import sketchbook4 from "../assets/images/sketchbook4.jpeg";
import sketchbook5 from "../assets/images/sketchbook5.jpeg";
import sketchbook6 from "../assets/images/sketchbook6.jpeg";

import paper1 from "../assets/images/paper1.jpeg";
import paper2 from "../assets/images/paper2.jpeg";
import paper3 from "../assets/images/paper3.jpeg";
import paper4 from "../assets/images/paper4.jpeg";
import paper5 from "../assets/images/paper5.jpeg";
import paper6 from "../assets/images/paper6.jpeg";

import ink1 from "../assets/images/ink1.jpeg";
import ink2 from "../assets/images/ink2.jpeg";
import ink3 from "../assets/images/ink3.jpeg";
import ink4 from "../assets/images/ink4.jpeg";
import ink5 from "../assets/images/ink5.jpeg";
import ink6 from "../assets/images/ink6.jpeg";

import schoolkit1 from "../assets/images/schoolkit1.webp";
import schoolkit2 from "../assets/images/schoolkit2.webp";
import schoolkit3 from "../assets/images/schoolkit3.jpg";
import schoolkit4 from "../assets/images/schoolkit4.webp";
import schoolpouch from "../assets/images/schoolpouch.webp";

import file6 from "../assets/images/file6.webp";
import file7 from "../assets/images/file7.webp";
import file8 from "../assets/images/file8.webp";
import file9 from "../assets/images/file9.webp";

import eraser1 from "../assets/images/eraser1.webp";
import eraser2 from "../assets/images/eraser2.webp";
import eraser3 from "../assets/images/eraser3.webp";
import eraser4 from "../assets/images/eraser4.webp";
import eraser5 from "../assets/images/eraser5.webp";
import eraser6 from "../assets/images/eraser6.webp";

import folder1 from "../assets/images/folder1.webp";
import folder2 from "../assets/images/folder2.webp";
import folder3 from "../assets/images/folder3.webp";
import folder4 from "../assets/images/folder4.webp";
import folder5 from "../assets/images/folder5.webp";
import folder6 from "../assets/images/folder6.webp";

import sharp1 from "../assets/images/sharp1.webp";
import sharp2 from "../assets/images/sharp2.webp";
import sharp3 from "../assets/images/sharp3.webp";
import sharpener4 from "../assets/images/sharp4.webp";
import sharp5 from "../assets/images/sharp5.webp";
import sharp6 from "../assets/images/sharp6.webp";

import stapler6 from "../assets/images/stapler6.webp";
import stapler7 from "../assets/images/stapler7.webp";
import stapler8 from "../assets/images/stapler8.webp";
import stapler9 from "../assets/images/stapler9.webp";

import scissor1 from "../assets/images/scissor1.webp";
import scissor2 from "../assets/images/scissor2.webp";
import scissor3 from "../assets/images/scissor3.webp";
import marker1 from "../assets/images/marker1.png";
import marker2 from "../assets/images/marker2.jpg";
import highlighter1 from "../assets/images/highlighter1.jpg";
import organizer1 from "../assets/images/organiser1.jpg";
import stickynote1 from "../assets/images/stickynote1.jpg";
import clip1 from "../assets/images/clip1.jpg";
import pencil9 from "../assets/images/pencil9.webp";
import ruler1 from "../assets/images/ruler1.jpg";
import geometry1 from "../assets/images/geometry1.jpg";
import crayon1 from "../assets/images/crayon1.jpg";
import colorpencil1 from "../assets/images/pencil.jpeg";
import glue1 from "../assets/images/glue1.jpg";
import drawingbook1 from "../assets/images/drawingbook1.jpg";
import backpack1 from "../assets/images/backpack1.jpg";
import brush1 from "../assets/images/brush1.jpg";
import clay1 from "../assets/images/clay1.jpg";

const ProductData = [
  {
    id: 1,
    name: "Casio FX-991MS Scientific Calculator",
    price:  45,
    category: "Office Basics",
    image: calculator1,
    description:
      "This scientific calculator is designed to meet the needs of students, engineers, and professionals. Equipped with a high-contrast display, it supports over 200 functions including algebraic, trigonometric, statistical, and complex number calculations.",
    features: [
      "Supports fractions, exponents, logarithms, and trigonometric functions",
      "Multi-line display for reviewing inputs and results",
      "Ideal for high school, college, and professional use",
      "Battery-powered with auto power-off for extended life",
      "Lightweight and compact design for portability",
    ],
    bulkOption: {
      quantity: 10,
      price: 249,
    },
    reviews: [
      {
        id: 1,
        title: "Positive Review – Student Perspective",
        rating: 5,
        text: "This calculator has been a lifesaver for my high school math and physics classes. It’s easy to use, has all the necessary functions, and the multi-line display makes checking work super simple. Definitely worth it for students!",
      },
      {
        id: 2,
        title: "Positive Review – Professional/Engineer",
        rating: 5,
        text: "Excellent build quality and functionality. I use this for quick field calculations, and it’s accurate and responsive. The layout is intuitive, and it handles complex equations with no trouble. Great value for engineers or technicians.",
      },
      {
        id: 3,
        title: "Neutral Review – General Use",
        rating: 4,
        text: "Good calculator overall. It covers all the basic and advanced functions I need, though the user manual could be clearer for beginners. Once you get used to the button layout, it’s a solid tool.",
      },
      {
        id: 4,
        title: "Critical Review – Beginner User",
        rating: 3,
        text: "I found this calculator a bit overwhelming at first. It has a lot of functions, but the instructions weren’t very beginner-friendly. It works fine, but I had to look up tutorials online to figure it out.",
      },
    ]
  },
  {
    id: 2,
    name: "A4 Copier Paper – 500 Sheets",
    price: 12,
    category: "Office Basics",
    image: paper1,
    ...commonInfo,
  },
  {
    id: 3,
    name: "Plastic File Folder Set (Pack of 10)",
    price: 18,
    category: "Office Basics",
    image: folder1,
    description: "Durable file folders for organizing important documents in offices and schools.",
    features: [
      "Pack of 10 assorted colors",
      "Water-resistant plastic",
      "Snap button closure",
      "Lightweight and reusable",
    ],
    reviews: [
      { id: 1, title: "Very useful", rating: 5, text: "Keeps my bills and notes safe." },
      { id: 2, title: "Colors fade", rating: 3, text: "Good product but fades over time." },
    ],
  },
  {
    id: 4,
    name: "Office Scissors – 8 Inch",
    price: 8,
    category: "Office Basics",
    image: scissor1,
    description: "Sharp stainless steel scissors designed for smooth cutting of paper and fabric.",
    features: [
      "Ergonomic grip handle",
      "Durable stainless steel blades",
      "Rust-resistant finish",
      "Multi-purpose cutting tool",
    ],
    reviews: [
      { id: 1, title: "Sharp and reliable", rating: 5, text: "Cuts through thick paper with ease." },
      { id: 2, title: "Handle small", rating: 4, text: "Could be more comfortable for long use." },
    ],
  },
  {
    id: 5,
    name: "Ballpoint Pens – Blue Ink (Pack of 20)",
    price: 10,
    category: "Office Basics",
    image: pen1,
    ...commonInfo,
  },
  {
    id: 6,
    name: "Stapler Machine with Pins",
    price: 15,
    category: "Office Basics",
    image: stapler6,
    description: "Heavy-duty stapler ideal for binding papers and documents in office use.",
    features: [
      "Metal build with plastic cover",
      "Comes with 500 pins",
      "Easy refill system",
      "Staples up to 30 sheets",
    ],
    reviews: [
      { id: 1, title: "Durable stapler", rating: 5, text: "Been using it for months, works like new." },
      { id: 2, title: "Sometimes jams", rating: 4, text: "Works fine but needs occasional fixing." },
    ],
  },
  {
    id: 7,
    name: "Permanent Marker – Black (Pack of 5)",
    price: 6,
    category: "Office Basics",
    image: marker1,
    description: "Bold black permanent markers for office, school, and labeling use.",
    features: [
      "Pack of 5 markers",
      "Water-resistant ink",
      "Quick drying, smudge-proof",
      "Writes on multiple surfaces",
    ],
    reviews: [
      { id: 1, title: "Best markers", rating: 5, text: "Perfect for labeling and writing on files." },
      { id: 2, title: "Dries fast", rating: 4, text: "Ink finishes quickly if used daily." },
    ],
  },
  {
    id: 8,
    name: "Whiteboard Markers – Assorted Colors (Pack of 6)",
    price: 9,
    category: "Office Basics",
    image: marker2,
    description: "Smooth erasable markers for whiteboards, perfect for classrooms and offices.",
    features: [
      "Pack of 6 assorted colors",
      "Easy wipe-off ink",
      "Non-toxic and odorless",
      "Comfortable grip",
    ],
    reviews: [
      { id: 1, title: "Very smooth", rating: 5, text: "Erases easily without stains." },
      { id: 2, title: "Cap quality average", rating: 3, text: "Caps loosen after some time." },
    ],
  },
  {
    id: 9,
    name: "Highlighter Set – Fluorescent Colors (Pack of 5)",
    price: 7,
    category: "Office Basics",
    image: highlighter1,
    description: "Bright fluorescent highlighters for study, notes, and office work.",
    features: [
      "5 bright colors",
      "Chisel tip for fine & bold lines",
      "Long-lasting ink",
      "Smudge-proof on most papers",
    ],
    reviews: [
      { id: 1, title: "Great colors", rating: 5, text: "Perfect for highlighting notes." },
      { id: 2, title: "Ink dries if left open", rating: 3, text: "Need to close cap tightly." },
    ],
  },
  {
    id: 10,
    name: "Desk Organizer Tray",
    price: 22,
    category: "Office Basics",
    image: organizer1,
    ...commonInfo,
  },
  {
    id: 11,
    name: "Sticky Notes – Multicolor (Pack of 400 Sheets)",
    price: 5,
    category: "Office Basics",
    image: stickynote1,
    description: "Colorful sticky notes for reminders, bookmarking, and office communication.",
    features: [
      "Pack of 400 sheets",
      "Bright colors for visibility",
      "Strong adhesive",
      "Easy to remove without residue",
    ],
    reviews: [
      { id: 1, title: "So useful", rating: 5, text: "I use them for quick notes and reminders." },
      { id: 2, title: "Adhesive could be stronger", rating: 4, text: "Sometimes they fall off." },
    ],
  },
  {
    id: 12,
    name: "Paper Clips – 100 pcs",
    price: 3,
    category: "Office Basics",
    image: clip1,
    description: "Rust-resistant paper clips for organizing papers and documents.",
    features: [
      "Pack of 100 clips",
      "Made from stainless steel",
      "Reusable and durable",
      "Smooth edges for safe use",
    ],
    reviews: [
      { id: 1, title: "Great value", rating: 5, text: "So many clips for a small price." },
      { id: 2, title: "A bit small", rating: 3, text: "Not ideal for thick stacks of paper." },
    ],
  },


  {
    id: 13,
    name: "HB Pencils – Pack of 10",
    price: 6,
    category: "School Supplies",
    image: pencil9,
    description: "Durable wooden HB pencils for smooth writing and sketching.",
    features: [
      "Pack of 10 pencils",
      "Pre-sharpened tips",
      "Dark graphite lead",
      "Eco-friendly wood",
    ],
    reviews: [
      { id: 1, title: "Best for school", rating: 5, text: "Writes smoothly and doesn’t break easily." },
      { id: 2, title: "Average eraser tip", rating: 3, text: "The attached eraser wears out fast." },
    ],
  },
  {
    id: 14,
    name: "Eraser Set – Pack of 5",
    price: 3,
    category: "School Supplies",
    image: eraser1,
    description: "Soft erasers for clean and smudge-free erasing on notebooks and drawings.",
    features: [
      "Pack of 5 erasers",
      "Dust-free design",
      "Non-toxic material",
      "Gentle on paper",
    ],
    reviews: [
      { id: 1, title: "Very smooth", rating: 5, text: "Doesn’t tear the paper at all." },
      { id: 2, title: "Small size", rating: 4, text: "Gets used up quickly." },
    ],
  },
  {
    id: 15,
    name: "12-inch Plastic Ruler",
    price: 2,
    category: "School Supplies",
    image: ruler1,
    description: "Transparent ruler for accurate measurements in school and craft projects.",
    features: [
      "12-inch / 30cm scale",
      "Clear visibility",
      "Strong plastic build",
      "Dual side markings",
    ],
    reviews: [
      { id: 1, title: "Very clear", rating: 5, text: "The numbers are bold and easy to read." },
      { id: 2, title: "Breaks if bent", rating: 3, text: "Not flexible enough." },
    ],
  },
  {
    id: 16,
    name: "Geometry Box – Deluxe",
    price: 15,
    category: "School Supplies",
    image: geometry1,
    ...commonInfo,
  },
  {
    id: 17,
    name: "Pencil Sharpener – Single Hole",
    price: 1,
    category: "School Supplies",
    image: sharpener4,
    description: "Compact sharpener with stainless steel blade for smooth sharpening.",
    features: [
      "Single hole design",
      "Portable size",
      "Durable blade",
      "Available in assorted colors",
    ],
    reviews: [
      { id: 1, title: "Very sharp", rating: 5, text: "Sharpens quickly without breaking the pencil." },
      { id: 2, title: "Too small", rating: 4, text: "Easy to lose, better if it came with a box." },
    ],
  },
  {
    id: 18,
    name: "Crayons – 24 Colors",
    price: 7,
    category: "School Supplies",
    image: crayon1,
    description: "Bright and long-lasting crayons for school art projects and coloring.",
    features: [
      "Box of 24 assorted colors",
      "Non-toxic wax",
      "Smooth coloring experience",
      "Break-resistant",
    ],
    reviews: [
      { id: 1, title: "Great for kids", rating: 5, text: "Colors are vibrant and smooth." },
      { id: 2, title: "Melts in heat", rating: 3, text: "Not suitable for hot weather." },
    ],
  },
  {
    id: 19,
    name: "Color Pencils – 12 Shades",
    price: 9,
    category: "School Supplies",
    image: colorpencil1,
    description: "Premium color pencils for drawing and school projects.",
    features: [
      "12 bright shades",
      "Smooth blending",
      "Non-toxic lead",
      "Pre-sharpened tips",
    ],
    reviews: [
      { id: 1, title: "Very smooth", rating: 5, text: "Kids love using them for school homework." },
      { id: 2, title: "Leads break", rating: 3, text: "Breaks if pressed too hard." },
    ],
  },
  {
    id: 20,
    name: "Glue Stick – Pack of 2",
    price: 4,
    category: "School Supplies",
    image: glue1,
    ...commonInfo,
  },
  {
    id: 21,
    name: "Drawing Book – A4 Size",
    price: 6,
    category: "School Supplies",
    image: drawingbook1,
    ...commonInfo,
  },
  {
    id: 22,
    name: "School Backpack – Medium",
    price: 30,
    category: "School Supplies",
    image: backpack1,
    description: "Lightweight backpack designed for school children with multiple compartments.",
    features: [
      "Water-resistant fabric",
      "2 large compartments + bottle holder",
      "Comfortable padded straps",
      "Durable zippers",
    ],
    reviews: [
      { id: 1, title: "Perfect for school", rating: 5, text: "Fits books and lunchbox easily." },
      { id: 2, title: "Small for high school", rating: 3, text: "Better for younger kids." },
    ],
  },
  {
    id: 23,
    name: "Erasers",
    price: 18,
    category: "School Supplies",
    image: eraser2,
    ...commonInfo,
  },
  {
    id: 24,
    name: "Erasers – 1L Plastic",
    price: 8,
    category: "School Supplies",
    image: eraser3,
    description: "Lightweight BPA-free water bottle designed for school use.",
    features: [
      "1L capacity",
      "Leak-proof cap",
      "Easy to carry",
      "Durable plastic build",
    ],
    reviews: [
      { id: 1, title: "Great for school kids", rating: 5, text: "Doesn’t leak at all." },
      { id: 2, title: "Cap cracks", rating: 3, text: "Cap broke after 3 months of use." },
    ],
  },


  {
    id: 25,
    name: "Acrylic Paint Set – 12 Colors",
    price: 20,
    category: "pens-writing",
    image: schoolkit1,
    description: "Bright, water-based acrylic paints for canvas, paper, and craft projects.",
    features: [
      "12 vibrant shades",
      "Quick-drying formula",
      "Non-toxic and washable",
      "Suitable for beginners and professionals",
    ],
    reviews: [
      { id: 1, title: "Excellent quality", rating: 5, text: "Colors are bright and long-lasting." },
      { id: 2, title: "Dries too fast", rating: 3, text: "Hard to blend because it dries quickly." },
    ],
  },
  {
    id: 26,
    name: "Sketch Pen Set – 24 Shades",
    price: 12,
    category: "pens-writing",
    image: pen4,
    ...commonInfo,
  },
  {
    id: 27,
    name: "Oil Pastels – 36 Shades",
    price: 18,
    category: "pens-writing",
    image: pen5,
    description: "Soft oil pastels ideal for blending and shading art projects.",
    features: [
      "Box of 36 shades",
      "Smooth texture",
      "Excellent color blending",
      "Non-toxic formula",
    ],
    reviews: [
      { id: 1, title: "Professional feel", rating: 5, text: "Blends beautifully for shading work." },
      { id: 2, title: "Messy", rating: 3, text: "Smudges easily on paper." },
    ],
  },
  {
    id: 28,
    name: "Paint Brushes – Pack of 10",
    price: 14,
    category: "pens-writing",
    image: brush1,
    ...commonInfo,
  },
  {
    id: 29,
    name: "Craft Paper – 100 Sheets",
    price: 10,
    category: "pens-writing",
    image: paper6,
    description: "Assorted color craft papers for origami, card making, and decoration.",
    features: [
      "Pack of 100 sheets",
      "A4 size assorted colors",
      "Smooth texture",
      "Non-bleeding colors",
    ],
    reviews: [
      { id: 1, title: "Perfect for origami", rating: 5, text: "Good foldability and bright colors." },
      { id: 2, title: "Thin paper", rating: 3, text: "Tears if folded too much." },
    ],
  },
  {
    id: 30,
    name: "Glitter Tubes – Pack of 12",
    price: 8,
    category: "pens-writing",
    image: paper6,
    description: "Assorted color craft papers for origami, card making, and decoration.",
    features: [
      "Pack of 100 sheets",
      "A4 size assorted colors",
      "Smooth texture",
      "Non-bleeding colors",
    ],
    reviews: [
      { id: 1, title: "Perfect for origami", rating: 5, text: "Good foldability and bright colors." },
      { id: 2, title: "Thin paper", rating: 3, text: "Tears if folded too much." },
    ],
  },
  {
    id: 31,
    name: "Air Dry Clay – 500g",
    price: 16,
    category: "pens-writing",
    image: clay1,
    ...commonInfo,
  },
  {
    id: 32,
    name: "Canvas Board – 12x16 inch",
    price: 11,
    category: "pens-writing",
    image: schoolkit1,
    description: "Pre-stretched canvas board for painting with acrylics and oils.",
    features: [
      "12x16 inch size",
      "Strong wooden frame",
      "Triple primed surface",
      "Ready to use",
    ],
    reviews: [
      { id: 1, title: "Good quality", rating: 5, text: "Holds paint very well." },
      { id: 2, title: "Slightly expensive", rating: 4, text: "Pricey for students." },
    ],
  },
  {
    id: 33,
    name: "Glue Gun – Mini",
    price: 14,
    category: "pens-writing",
    image: pen3,
    description: "Compact glue gun for craft and DIY projects.",
    features: [
      "Quick heating",
      "Compatible with 7mm glue sticks",
      "Lightweight design",
      "Safety nozzle",
    ],
    reviews: [
      { id: 1, title: "Works perfectly", rating: 5, text: "Sticks paper and cloth easily." },
      { id: 2, title: "Glue sticks not included", rating: 3, text: "Had to buy separately." },
    ],
  },
  {
    id: 34,
    name: "Stencil Set – Alphabet & Shapes",
    price: 7,
    category: "pens-writing",
    image: sketchbook1,
    ...commonInfo,
    
  },
  {
    id: 35,
    name: "Sticker Pack – 200 Pieces",
    price: 6,
    category: "pens-writing",
    image: schoolkit3,
    description: "Assorted fun stickers for decoration, crafts, and scrapbooking.",
    features: [
      "200 assorted stickers",
      "Self-adhesive",
      "Kid-friendly designs",
      "Durable prints",
    ],
    reviews: [
      { id: 1, title: "Kids love them", rating: 5, text: "Perfect for scrapbooks and school projects." },
      { id: 2, title: "Some repeats", rating: 3, text: "Many duplicate designs." },
    ],
  },
  {
    id: 36,
    name: "Craft Scissors – Zigzag Blade",
    price: 9,
    category: "pens-writing",
    image: scissor3,
    ...commonInfo,
  },


  {
    id: 37,
    name: "Plastic File with Clip",
    price: 6,
    category: "files-folders",
    image: file6,
    ...commonInfo,
  },
  {
    id: 38,
    name: "Expanding File Organizer – 13 Pockets",
    price: 15,
    category: "files-folders",
    image: file7,
    description: "Accordion-style expanding file organizer with 13 sections for easy categorization.",
    features: [
      "13 expandable pockets",
      "Elastic closure for safety",
      "Color-coded tabs",
      "Water-resistant cover",
    ],
    reviews: [
      { id: 1, title: "Super useful", rating: 5, text: "Keeps all my bills and receipts organized." },
    ],
  },
  {
    id: 39,
    name: "Ring Binder – 2 Inch",
    price: 8,
    category: "files-folders",
    image: file8,
    ...commonInfo,
  },
  {
    id: 40,
    name: "Transparent Report File – Pack of 5",
    price: 5,
    category: "files-folders",
    image: file9,
    description: "Set of 5 transparent files for quick document presentation.",
    features: [
      "Pack of 5 assorted colors",
      "Perfect for resumes, projects, and reports",
      "Slim and lightweight",
      "Reusable and long-lasting",
    ],
    reviews: [
      { id: 1, title: "Good pack", rating: 4, text: "Very useful for school projects." },
    ],
  },
  {
    id: 41,
    name: "A4 Document Folder with Button",
    price: 3,
    category: "files-folders",
    image: folder1,
    ...commonInfo,
  },
  {
    id: 42,
    name: "Multi-Pocket Display Book – 40 Pockets",
    price: 12,
    category: "files-folders",
    image: folder2,
    ...commonInfo,
  },
  {
    id: 43,
    name: "Lever Arch File – 3 Inch",
    price: 9,
    category: "files-folders",
    image: folder3,
    ...commonInfo,
  },
  {
    id: 44,
    name: "Clear Plastic Folder – Pack of 10",
    price: 7,
    category: "files-folders",
    image: folder4,
    description: "Set of 10 transparent folders for storing loose sheets.",
    features: [
      "10 folders in pack",
      "Fits standard A4 sheets",
      "Reusable and lightweight",
      "Ideal for quick storage",
    ],
    reviews: [
      { id: 1, title: "Economical", rating: 4, text: "Good value pack." },
    ],
  },
  {
    id: 45,
    name: "Executive Zipper File Folder",
    price: 20,
    category: "files-folders",
    image: folder5,
    description: "Premium leatherette folder with zipper for business professionals.",
    features: [
      "Zipper closure",
      "Built-in card slots and pen holder",
      "Holds A4 documents securely",
      "Professional design",
    ],
    reviews: [
      { id: 1, title: "Excellent", rating: 5, text: "Perfect for office meetings." },
    ],
  },
  {
    id: 46,
    name: "Clip File – Assorted Colors (Pack of 5)",
    price: 6,
    category: "files-folders",
    image: clip1,
    ...commonInfo,
  },
  {
    id: 47,
    name: "Document Box File – A4",
    price: 11,
    category: "files-folders",
    image: folder3,
    ...commonInfo,
  },
  {
    id: 48,
    name: "Plastic Sheet Protector – Pack of 50",
    price: 14,
    category: "files-folders",
    image: folder2,
    description: "Set of 50 transparent sheet protectors for binders.",
    features: [
      "Fits A4 documents",
      "Punched holes for binder compatibility",
      "Anti-glare finish",
      "Durable and tear-resistant",
    ],
    reviews: [
      { id: 1, title: "Good deal", rating: 5, text: "Must-have for keeping certificates safe." },
    ],
  },


  {
    id: 49,
    name: "A4 Spiral Notebook – 200 Pages",
    price: 6,
    category: "paper-notebooks",
    image: paper6,
    ...commonInfo,
  },
  {
    id: 50,
    name: "Soft Cover Notebook – Pack of 5",
    price: 10,
    category: "paper-notebooks",
    image: sketchbook1,
    description: "Economical pack of 5 soft cover ruled notebooks for daily writing.",
    features: [
      "Pack of 5 notebooks",
      "Ruled pages",
      "Lightweight and easy to carry",
      "Best for students",
    ],
    reviews: [
      { id: 1, title: "Affordable", rating: 4, text: "Good for bulk use at school." },
    ],
  },
  {
    id: 51,
    name: "Hardcover Diary – A5 Size",
    price: 8,
    category: "paper-notebooks",
    image: sketchbook2,
    ...commonInfo,
  },
  {
    id: 52,
    name: "Drawing Book – A3 Size",
    price: 12,
    category: "paper-notebooks",
    image: sketchbook4,
    ...commonInfo,
  },
  {
    id: 53,
    name: "Sticky Notes – 3x3 inches (Pack of 6)",
    price: 5,
    category: "paper-notebooks",
    image: sketchbook5,
    ...commonInfo,
  },
  {
    id: 54,
    name: "Project Paper Sheets – A4 Ruled (100 Pages)",
    price: 4,
    category: "paper-notebooks",
    image: sketchbook6,
    description: "A4 ruled loose sheets for assignments and reports.",
    features: [
      "100 ruled pages",
      "Standard A4 size",
      "High-quality paper",
      "Compatible with ring binders",
    ],
    reviews: [
      { id: 1, title: "Good value", rating: 4, text: "Useful for school projects." },
    ],
  },
  {
    id: 55,
    name: "A4 Graph Notebook – 100 Pages",
    price: 7,
    category: "paper-notebooks",
    image: sharp2,
    ...commonInfo,
  },
  {
    id: 56,
    name: "Exam Pad – A4 Size (Top Bound)",
    price: 3,
    category: "paper-notebooks",
    image: sharp3,
    ...commonInfo,
  },
  {
    id: 57,
    name: "Mini Pocket Notebook – Pack of 3",
    price: 4,
    category: "paper-notebooks",
    image: ink1,
    description: "Small pocket-sized notebooks for on-the-go writing.",
    features: [
      "Pack of 3 mini notebooks",
      "Unruled pages",
      "Compact and portable",
      "Durable stitching",
    ],
    reviews: [
      { id: 1, title: "So cute", rating: 5, text: "Perfect for carrying in my handbag." },
    ],
  },
  {
    id: 58,
    name: "Executive Notepad – A5",
    price: 5,
    category: "paper-notebooks",
    image: ink2,
    description: "Professional notepad with tearable sheets, ideal for meetings.",
    features: [
      "A5 size",
      "Top-glued sheets",
      "Premium quality paper",
      "Ideal for office use",
    ],
    reviews: [
      { id: 1, title: "Professional", rating: 4, text: "Great for jotting notes during meetings." },
    ],
  },
  {
    id: 59,
    name: "Coloring Book – Kids Edition",
    price: 6,
    category: "paper-notebooks",
    image: ink3,
    description: "Fun coloring book with themed illustrations for kids.",
    features: [
      "50 coloring pages",
      "High-quality thick paper",
      "Attractive cover",
      "Non-toxic ink",
    ],
    reviews: [
      { id: 1, title: "My kids love it", rating: 5, text: "Perfect to keep them engaged." },
    ],
  },
  {
    id: 60,
    name: "Premium Journal with Elastic Band",
    price: 9,
    category: "paper-notebooks",
    image: ink4,
    ...commonInfo,
  },
];
export default ProductData;