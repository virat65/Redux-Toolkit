import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearcart, removeItem } from "../redux/slice";
import { useNavigate } from "react-router-dom";
const CartList = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cartSelector = useSelector((state) => state.cart.items);
  const [cartitems, setCartitems] = useState([]);

  useEffect(() => {
    setCartitems(cartSelector);
  }, [cartSelector]);
  const handlPlaceOrder = () => {
    localStorage.clear();
    dispatch(clearcart());
    alert("Order Placed successfully  ");
    navigate("/");
  };
  const managequatity = (idd, q) => {
    let quantity = parseInt(q) > 1 ? parseInt(q) : 1;

    const updatedItems = cartitems.map((item) =>
      item.id === idd ? { ...item, quantity } : item
    );

    setCartitems(updatedItems);
  };

  return (
    <div className="cartlists">
      <h2>Total {cartitems.length} items</h2>

      <div className="cartflex">
        {cartitems.map((item) => (
          <div className="cart-cards" key={item.id}>
            <div className="cart-image">
              <img src={item.thumbnail} alt={item.title} />
              <div className="carinfo">
                <h3>{item.title}</h3>
                <p>{item.brand}</p>
              </div>
            </div>

            <div className="right">
              <div className="uuper">
                <input
                  type="number"
                  value={item.quantity || 1}
                  onChange={(e) => managequatity(item.id, e.target.value)}
                />
                <button
                  onClick={() => dispatch(removeItem(item))}
                  className="
remove-cart-btn"
                >
                  Remove From Cart
                </button>
              </div>
              <div className="price">
                $ {item.quantity || 1} × {item.price}
              </div>
            </div>
          </div>
        ))}
      </div>

      <h2 className="carttotalPrice">
        Total : $
        {cartitems
          .reduce((sum, item) => sum + (item.quantity || 1) * item.price, 0)
          .toFixed(1)}
      </h2>
      <button className="btn" onClick={() => handlPlaceOrder()}>
        Place Order
      </button>
    </div>
  );
};

export default CartList;
