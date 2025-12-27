import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProduts } from "../redux/productSlice";
import { addItem, removeItem } from "../redux/slice";

const Product = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProduts());
  }, [dispatch]);

  const productsSelector = useSelector((state) => state.products.items);

  const cartSelector = useSelector((state) => state.cart.items);

  return (
    <div className="gridd">
      {productsSelector?.map((item) => (
        <div className="product-card" key={item.id}>
          <div className="product-img">
            <img src={item.thumbnail} alt={item.title} />
          </div>

          <div className="product-info">
            <h3 className="product-title">{item.title}</h3>
            <p className="brand">{item.brand}</p>
            <div className="price">${item.price}</div>
            <div className="rating">⭐ {item.rating}</div>

            {cartSelector.some((cartitem) => cartitem.id === item.id) ? (
              <button className="btn remove-cart-btn" onClick={()=>dispatch(removeItem(item))} >
                Remove from cart
              </button>
            ) : (
              <button
                onClick={() => dispatch(addItem(item))}
                className="btn cart-btn"
              >
                Add to Cart
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Product;
