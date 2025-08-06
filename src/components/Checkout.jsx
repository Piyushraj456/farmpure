import React, { useState } from "react";

const Checkout = () => {
  const [selectedPayment, setSelectedPayment] = useState("");

  const handlePaymentSelection = (method) => {
    setSelectedPayment(method);
  };

  return (
    <div className="min-h-screen bg-green-100 flex flex-col justify-center items-center py-10 px-4">

      {/* Shipping Address Container */}
      <div className="bg-white shadow-lg rounded-md w-full max-w-6xl p-6 mb-6">
        <div className="border border-gray-300 rounded-md p-4">
          <h2 className="text-lg font-bold mb-2">Shipping Address</h2>
          <p>
            <strong>Ravindu Sayuranga</strong> 0784567883 <br />
            No: 22/9, Kanaththa Road, Weligama <br />
            <strong>District - Galle</strong>
          </p>
          <button className="text-green-500 font-medium mt-2">Change</button>
        </div>
      </div>

      {/* Payment Method Container */}
      <div className="bg-white shadow-lg rounded-md w-full max-w-6xl p-6 mb-6">
        <div className="border border-gray-300 rounded-md p-4">
          <h2 className="text-lg font-bold mb-2">Choose the Payment Method</h2>
          <div className="flex gap-4">
            <button
              className={`flex-1 py-2 rounded-md font-medium ${selectedPayment === "COD" ? "bg-green-500 text-white" : "bg-gray-200 text-gray-800"}`}
              onClick={() => handlePaymentSelection("COD")}
            >
              Cash On Delivery
            </button>
            <button
              className={`flex-1 py-2 rounded-md font-medium ${selectedPayment === "PayPal" ? "bg-green-500 text-white" : "bg-gray-200 text-gray-800"}`}
              onClick={() => handlePaymentSelection("PayPal")}
            >
              Pay with Paytm
            </button>
          </div>
          <p className="text-sm text-gray-600 mt-2">
            FarmPure keeps your information and payment safe.
          </p>
        </div>
      </div>

      {/* Order Details Container */}
      <div className="bg-white shadow-lg rounded-md w-full max-w-6xl p-6 mb-6">
        <div className="border border-gray-300 rounded-md p-4">
          <h2 className="text-lg font-bold mb-2">Your Order</h2>
          <div className="overflow-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr>
                  <th className="border-b border-gray-300 py-2">Product Name</th>
                  <th className="border-b border-gray-300 py-2">Unit Price (Rs.)</th>
                  <th className="border-b border-gray-300 py-2">Total Price (Rs.)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="py-2">Mangos</td>
                  <td className="py-2">350.00</td>
                  <td className="py-2">1050.00</td>
                </tr>
                {/* Add more products dynamically as needed */}
              </tbody>
            </table>
            <div className="mt-4">
              <div className="flex justify-between text-sm">
                <span>Shipping Cost</span>
                <span>Rs. 200</span>
              </div>
              <div className="flex justify-between font-bold text-sm">
                <span>Total</span>
                <span>Rs. 1250</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Place Order Button */}
      <div className="mt-6 text-center lg:text-left w-full lg:w-auto">
        <button className="bg-green-500 text-white py-2 px-6 rounded-md font-medium hover:bg-green-600">
          Place Order
        </button>
      </div>
    </div>
  );
};

export default Checkout;
