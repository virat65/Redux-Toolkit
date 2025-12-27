import React from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
import Header from "./components/Header";
import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Product from "./components/Product";
import CartList from "./components/CartList";
// import { useDispatch } from "react-redux";
// import { clearcart } from "./redux/slice";
const App = () => {
  // const dispatch = useDispatch()
  return (
    <div>
      <BrowserRouter>
          <Header />
        <Routes>
          <Route path="/" element={<Product />} />
          <Route path="/cart" element={<CartList />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
