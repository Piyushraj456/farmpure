import React, { useState } from "react";
import { FaTrashAlt, FaHeart } from "react-icons/fa";
import { Link } from "react-router-dom";
import Footer from "./Footer";
import UserNavbar from "./user/UserNavbar";
import { useCart } from "./context/CartContext";

const Cart = () => {
  const { cart, updateCartQuantity, removeFromCart } = useCart();
  const [voucherCode, setVoucherCode] = useState(""); // State to manage voucher code input
  const [isVoucherApplied, setIsVoucherApplied] = useState(false); // Flag for voucher application

  const originalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const savingsPercentage = 0.05; // 5% savings
  const savings = originalPrice * savingsPercentage;
  const storePickupPercentage = 0.08; // 8% of total price
  const storePickup = originalPrice * storePickupPercentage;
  const taxPercentage = 0.06; // 6% tax
  const tax = originalPrice * taxPercentage;

  // Apply the additional 5% discount if "FARMPURE" code is entered
  const voucherDiscount = voucherCode.toUpperCase() === "FARMPURE" ? originalPrice * 0.05 : 0;

  const totalPrice = originalPrice - savings + storePickup + tax - voucherDiscount; // Adjust total price after voucher discount

  const handleVoucherCodeChange = (e) => {
    setVoucherCode(e.target.value); // Update voucher code input
    setIsVoucherApplied(false); // Reset voucher status when code is changed
  };

  const applyVoucherCode = () => {
    if (voucherCode.toUpperCase() === "FARMPURE") {
      setIsVoucherApplied(true); // Set flag to true when valid code is applied
    } else {
      alert("Invalid voucher code");
      setIsVoucherApplied(false); // Reset if invalid code is entered
    }
  };

  return (
    <>
      <UserNavbar />
      <div className="bg-gray-900 text-white min-h-screen flex flex-col items-center py-8 px-4">
        <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>
        {cart.length === 0 ? (
          <div className="text-center text-gray-400">Your cart is empty</div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-6 w-full max-w-6xl">
            {/* Cart Items Section */}
            <div className="bg-gray-800 p-4 rounded-lg shadow-md w-full lg:w-2/3">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between border-b border-gray-700 py-4"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={item.image || "https://via.placeholder.com/100"}
                      alt={item.name}
                      className="w-16 h-16 rounded"
                    />
                    <div>
                      <h2 className="font-semibold">{item.name}</h2>
                      <p className="text-gray-400">Price: ₹{item.price}</p>
                      <div className="flex gap-4 mt-2">
                        <button className="text-blue-400 flex items-center gap-1">
                          <FaHeart /> Add to Favorites
                        </button>
                        <button
                          className="text-red-400 flex items-center gap-1"
                          onClick={() => removeFromCart(item.id)}
                        >
                          <FaTrashAlt /> Remove
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      className="px-3 py-1 bg-gray-700 rounded hover:bg-gray-600"
                      onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                    >
                      -
                    </button>
                    <span className="text-lg">{item.quantity}</span>
                    <button
                      className="px-3 py-1 bg-gray-700 rounded hover:bg-gray-600"
                      onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <p className="text-lg">₹{item.price * item.quantity}</p>
                </div>
              ))}
            </div>

            {/* Order Summary Section */}
            <div className="bg-gray-800 p-4 rounded-lg shadow-md w-full lg:w-1/3">
              <h2 className="text-xl font-bold mb-4">Order Summary</h2>
              <div className="text-gray-400 space-y-2">
                <p className="flex justify-between">
                  <span>Original Price:</span>
                  <span>₹{originalPrice.toFixed(2)}</span>
                </p>
                <p className="flex justify-between text-green-500">
                  <span>Savings (5%):</span>
                  <span>-₹{savings.toFixed(2)}</span>
                </p>
                <p className="flex justify-between">
                  <span>Store Pickup (8%):</span>
                  <span>₹{storePickup.toFixed(2)}</span>
                </p>
                <p className="flex justify-between">
                  <span>Tax (6%):</span>
                  <span>₹{tax.toFixed(2)}</span>
                </p>
                {isVoucherApplied && (
                  <p className="flex justify-between text-green-500">
                    <span>Voucher Discount (FARMPURE):</span>
                    <span>-₹{voucherDiscount.toFixed(2)}</span>
                  </p>
                )}
                <p className="flex justify-between font-bold text-lg mt-4">
                  <span>Total:</span>
                  <span>₹{totalPrice.toFixed(2)}</span>
                </p>
              </div>
              <Link to={"/dashboard/checkout"}>
                <button className="mt-4 w-full bg-blue-600 py-2 rounded hover:bg-blue-700">
                  Proceed to Checkout
                </button>
              </Link>
              <button className="mt-2 w-full text-blue-400 hover:underline">
                Continue Shopping →
              </button>
              <div className="mt-6">
                <h3 className="font-semibold mb-2">Voucher or Gift Card?</h3>
                <input
                  type="text"
                  value={voucherCode}
                  onChange={handleVoucherCodeChange}
                  placeholder="Enter Code"
                  className="w-full p-2 rounded bg-gray-700 text-white"
                />
                <button
                  className="mt-2 w-full bg-green-600 py-2 rounded hover:bg-green-700"
                  onClick={applyVoucherCode}
                >
                  Apply Code
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default Cart;
