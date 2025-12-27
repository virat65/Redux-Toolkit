import React from 'react'
import { useSelector } from 'react-redux';

const AddtoCart = () => {
  const cartselector = useSelector((state)=>state.cart.items )
  console.log(cartselector)
  return (
    <div>
      {" "}
      <div className="cart">
        <i className="fa-solid fa-cart-shopping"></i>
        <span>{cartselector.length ? cartselector.length :0}</span>
      </div>
    </div>
  );
}

export default AddtoCart
