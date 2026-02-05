import React, { useContext, useState } from 'react'
import { MyStore } from '../src/Mycontext'
import { useNavigate } from 'react-router';

const Product = ({ elem ={}}) => {

  const [isCart, setisCart] = useState(false)
  const { cart, setcart } = useContext(MyStore)

  let navigate=useNavigate();

  let checkProductInCart = cart.find((val) => val.id === elem.id);

  const HandleaddToCart = () => {
    setcart((prev)=>[...prev, {...elem,quantity:1}])
    alert("Item Added to Cart")
  }

  const HandleQuantityInc=(value)=>{
    checkProductInCart.quantity++;
    setcart((prev)=>[...prev])
  }

  const HandleQuantityDec = () => {
  setcart((prev) =>
    prev
      .map((item) =>
        item.id === elem.id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0)
  );
};
   return (
    <div className="p-4 border rounded-xl w-[18%] flex flex-col ">
      <div
        onClick={() => navigate(`/products/${elem.id}`)}
        className="h-[250px] mb-5 "
      >
        <img className="h-full w-full object-cover" src={elem?.image} alt={elem?.productName} />
      </div>
      <div className="flex flex-col">
        <h4>BrandName:{elem?.name}</h4>
        <p className="mb-5">Price: ₹{elem?.price}</p>
        {!checkProductInCart || isCart ? (
          <button
            onClick={HandleaddToCart}
            className="w-full py-2 rounded-xl bg-blue-800 text-white cursor-pointer"
          >
            Add to cart
          </button>
        ) : (
          <div className="flex gap-5 items-center self-center">
            <button
              onClick={HandleQuantityDec}
              className="px-3 py-1 cursor-pointer rounded text-3xl bg-red-600 text-white"
            >
              -
            </button>
            <p className="text-2xl">{checkProductInCart?.quantity}</p>
            <button
              onClick={HandleQuantityInc}
              className="px-3 py-1 cursor-pointer rounded text-3xl bg-green-600 text-white"
            >
              +
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Product
