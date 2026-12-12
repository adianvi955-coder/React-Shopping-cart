import React from "react";
import NavBar from "./Component/NavBar";
import ProductList from "./Component/ProductList";
import CartItem from "./Component/CartItem";
import CheckOut from "./Component/CheckOut";
import ProductDetail from "./Component/ProductDetail";
import Footer from "./Component/Footer";
import Cart from "./Component/Cart"

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { ToastContainer, toast,Bounce } from "react-toastify";

const App = () => {
  return (
    <>
      <Router>
        <ToastContainer
          position="top-right"
          autoClose={1500}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="dark"
          transition={Bounce}
        />
        <div className="min-h-screen bg-gray-950 font-sans">
          <NavBar />
          <Routes>
            <Route path="/" element={<ProductList />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cartItem" element={<CartItem />} />
            <Route path="/checkOut" element={<CheckOut />} />
            <Route path="/cart" element={<Cart />} />

          </Routes>
          <Footer />
        </div>
      </Router>
    </>
  );
};

export default App;