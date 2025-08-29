import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// import pages
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import ContactUs from "./pages/ContactUs";
import Signin from "./pages/Signin";
import Shop from "./pages/Shop";
import CategoryPage from "./pages/CategoryPage";
import ProductDetails from "./pages/ProductDetails";
import MyCart from "./pages/MyCart";
import Billing from "./pages/Billing";
import MyOrder from "./pages/MyOrder";
import OrderTracking from "./pages/OrderTracking";

function App() {
  return (
    <>
      <Navbar />
      <ScrollToTop /> {/* ✅ Add here */}
      <div className="min-h-screen">

        <Routes>
          {/* Public pages */}
          <Route path="/" element={<Home />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<ContactUs />} />

          {/* Shop & Categories (nested) */}
          <Route path="/shop" element={<Shop />}>
            <Route path=":category" element={<CategoryPage />} />
          </Route>

          {/* Products */}
          <Route path="/product/:id" element={<ProductDetails />} />

          {/* Cart & Orders */}
          <Route path="/mycart" element={<MyCart />} />
          <Route path="/billing" element={<Billing />} />
          <Route path="/myorders" element={<MyOrder />} />
          <Route path="/tracking/:orderId" element={<OrderTracking />} />
        </Routes>
      </div>
      <Footer />
    </>
  );
}

export default App;
