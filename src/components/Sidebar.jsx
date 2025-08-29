import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="bg-[#097AFA] text-white p-4 rounded-lg">
      {/* Categories */}
      <h3 className="font-bold mb-3">Categories</h3>
      <ul className="space-y-2">
  <li><NavLink to="/shop/office-basics" className="hover:underline">Office Basics</NavLink></li>
  <li><NavLink to="/shop/files-folders" className="hover:underline">Files & Folders</NavLink></li>
  <li><NavLink to="/shop/paper-notebooks" className="hover:underline">Paper & Notebooks</NavLink></li>
  <li><NavLink to="/shop/pens-writing" className="hover:underline">Pens & Writing</NavLink></li>
  <li><NavLink to="/shop/school-supplies" className="hover:underline">School Supplies</NavLink></li>
</ul>

      {/* Price Filter */}
      <h3 className="font-bold mt-6 mb-2">Filter by Price</h3>
      <ul className="space-y-1">
        <li><NavLink to="?price=0-50">0 - $50</NavLink></li>
        <li><NavLink to="?price=50-100">$50 - $100</NavLink></li>
        <li><NavLink to="?price=100-200">$100 - $200</NavLink></li>
        <li><NavLink to="?price=200-500">$200 - $500</NavLink></li>
      </ul>
    </div>
  );
};

export default Sidebar;
