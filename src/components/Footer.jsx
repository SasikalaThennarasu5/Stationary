// src/components/Footer.jsx
import logo from "../assets/images/footerlogo.png";
import instagram from "../assets/images/instagram.png";
import facebook from "../assets/images/facebook.png";
import whatsapp from "../assets/images/whatsapp.png";
import googlePlay from "../assets/images/googleplay.png";
import appStore from "../assets/images/appstore.png";

export default function Footer() {
  return (
    <footer className="bg-white text-gray-700 font-roboto border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 py-10">
        {/* Logo Row */}
        <div className="flex items-center gap-3 mb-6">
          <img src={logo} alt="Supplyhive" className="h-20 w-50 rounded-full" />
          
        </div>

        {/* Footer Info Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 text-sm">
          <div>
            <h4 className="text-gray-900 font-bold text-xl mb-2">Company</h4>
            <ul className="font-normal text-lg tracking-relax space-y-1">
              <li><a href="#" className="hover:text-[#097AFA]">About us</a></li>
              <li><a href="#" className="hover:text-[#097AFA]">Supplyhive corporate</a></li>
              <li><a href="#" className="hover:text-[#097AFA]">Careers</a></li>
              <li><a href="#" className="hover:text-[#097AFA]">Team</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gray-900 font-bold text-xl mb-2">Contact us</h4>
            <ul className="font-normal text-lg tracking-relax space-y-1">
              <li><a href="#" className="hover:text-[#097AFA]">Help & Support</a></li>
              <li><a href="#" className="hover:text-[#097AFA]">Partner with us</a></li>
              <li><a href="#" className="hover:text-[#097AFA]">Ride with us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gray-900 font-bold text-xl mb-2">Available in</h4>
            <ul className="font-normal text-lg tracking-relax space-y-1">
              <li>Coimbatore</li>
              <li>Bengaluru</li>
              <li>Chennai</li>
              <li>Kolkata</li>
            </ul>
          </div>

          <div>
            <h4 className="text-gray-900 font-bold text-xl mb-2">Legal</h4>
            <ul className="font-normal text-lg tracking-relax space-y-1">
              <li><a href="#" className="hover:text-[#097AFA]">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-[#097AFA]">Cookie policy</a></li>
              <li><a href="#" className="hover:text-[#097AFA]">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gray-900 font-bold text-xl mb-2">Information</h4>
            <ul className="font-normal text-lg tracking-relax space-y-1">
              <li><a href="#" className="hover:text-[#097AFA]">Location</a></li>
              <li><a href="#" className="hover:text-[#097AFA]">Email</a></li>
              <li><a href="#" className="hover:text-[#097AFA]">Social Media</a></li>
            </ul>

            {/* Social Icons */}
            <div className="flex gap-4 mt-3">
              <a href="#"><img src={instagram} alt="Instagram" className="h-10 w-10 hover:opacity-75" /></a>
              <a href="#"><img src={facebook} alt="Facebook" className="h-10 w-10 hover:opacity-75" /></a>
              <a href="#"><img src={whatsapp} alt="WhatsApp" className="h-15 w-10 hover:opacity-75" /></a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-10 flex flex-col md:flex-row justify-between items-center gap-4 border-t border-gray-200 pt-6">
          <p className="text-2xl">For better experience, download the app now</p>

          {/* App Store Buttons */}
          <div className="flex gap-4">
            <a href="#" className="flex items-center   px-4 py-2 rounded-lg hover:bg-gray-100">
              <img src={googlePlay} alt="Google Play" className="h-20 w-60 " />
            </a>
            <a href="#" className="flex items-center px-4 py-2 rounded-lg hover:bg-gray-100">
              <img src={appStore} alt="App Store" className="h-20 w-60 " />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
