import React from "react";
import AddtoCart from "./AddtoCart";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div>
      {" "}
      <header>
        <Link className="logo" to="/">ShopEasy</Link>

        <nav>
          <a href="/">Home</a>
          <a href="/">Products</a>
        </nav>
        <Link to="/cart" className="logo">
          <AddtoCart />
        </Link>
      </header>
    </div>
  );
};

export default Header;
