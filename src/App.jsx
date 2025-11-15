import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Menu from "./Pages/Menu";
import Payments from "./Pages/Payments.jsx";
import Contact from "./Pages/Contact";
import Login from "./Pages/Login.jsx";
import Cart from "./Pages/Cart.jsx";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/payments" element={<Payments />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Cart" element={<Cart />} />

      </Routes>
      
    </>
  );
}

export default App;
