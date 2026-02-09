import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
// import Products from "./pages/Products";
// import Cart from "./pages/Cart";
import { CartProvider } from "./context/CartContext";
import CategoryDetails from "./pages/CategoryDetails";
import { useState } from "react";
export default function App() {
   const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <CartProvider>
      <BrowserRouter>
       <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <Navbar onMenuClick={() => setSidebarOpen(true)} />

        <div className="mt-16 lg:ml-64 w-full">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/category/:id" element={<CategoryDetails />} />
            {/* <Route path="/products" element={<Products />} />
            <Route path="/cart" element={<Cart />} /> */}
          </Routes>
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}
