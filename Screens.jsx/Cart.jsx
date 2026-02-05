import React, { useContext } from 'react'
import { MyStore } from '../src/Mycontext'

const Cart = () => {
  const { cart, setcart } = useContext(MyStore)

  const Remove = (id) => {
    let updateArr = cart.filter(item => item.id !== id)
    setcart(updateArr)
  }

  const updateQuantity = (id, value) => {
  const qty = Number(value)

  if (qty < 1 || isNaN(qty)) return

  const updatedCart = cart.map(item =>
    item.id === id
      ? { ...item, quantity: qty }
      : item
  )

  setcart(updatedCart)
}

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-2xl font-bold mb-4">🛒 My Cart</h1>

      {cart.length === 0 ? (
        <p className="text-gray-500">Cart is empty</p>
      ) : (
        <div className="flex flex-wrap gap-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="w-[320px] bg-white rounded-lg shadow p-3 hover:shadow-md transition"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-50 object-cover rounded"
              />
              <div>
                <h2 className="text-sm font-semibold mt-2 truncate">
                  {item.name}
                </h2>

                <p className="text-gray-600 text-sm">
                  ₹{item.price}
                </p>
                <div className="mt-2">
                  <label className="text-sm text-gray-500">Quantity</label>

                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.id, e.target.value)}
                    className="w-20 mt-1 px-2 py-1 border rounded outline-none focus:ring-1 focus:ring-blue-400"
                  />
                </div>
              </div>


              <button
                onClick={() => Remove(item.id)}
                className="mt-2 w-full bg-red-500 text-white text-sm py-1 rounded hover:bg-red-600 transition active:scale-95"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Cart
