import React, { useState, useEffect } from "react";
import Footer from "../Footer";
import UserNavbar from "../user/UserNavbar";
import { useCart } from "../context/CartContext"; // Importing the CartContext

const ProductDesc = ({ product }) => {
  const { addToCart, updateCartQuantity, cart } = useCart(); // Include `updateCartQuantity`
  const [quantity, setQuantity] = useState(0); // Local state for product quantity

  // Check if the product already exists in the cart
  const existingCartItem = cart.find((item) => item.id === product.id);

  // Retrieve the stored product quantity from localStorage when the component mounts
  useEffect(() => {
    const storedProduct = localStorage.getItem(`product_${product.id}`);
    if (storedProduct) {
      const parsedProduct = JSON.parse(storedProduct);
      setQuantity(parsedProduct.quantity);
    } else {
      setQuantity(0);
    }
  }, [product]);

  // Handle adding the product to the cart
  const handleAddToCart = () => {
    const newQuantity = existingCartItem ? existingCartItem.quantity + quantity : quantity;
  
    // Update the cart quantity or add the product to the cart
    if (existingCartItem) {
      updateCartQuantity(product.id, newQuantity);
    } else {
      addToCart({ ...product, quantity: newQuantity });
    }
  
    // Save the updated product to localStorage
    localStorage.setItem(
      `product_${product.id}`,
      JSON.stringify({ ...product, quantity: newQuantity })
    );
  
    // Clear the local quantity state after updating the cart
    setQuantity(0);
  
    // Save the updated cart in localStorage
    const updatedCart = [...cart];
    const existingProductIndex = updatedCart.findIndex((item) => item.id === product.id);
  
    if (existingProductIndex !== -1) {
      updatedCart[existingProductIndex].quantity = newQuantity;
    } else {
      updatedCart.push({ ...product, quantity: newQuantity });
    }
  
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  
    console.log(`Product Added: ${product.name}, Quantity: ${newQuantity}`);
  };
  
  

  // Increase quantity for the local state
  const increaseQuantity = () => {
    setQuantity((prev) => prev + 1);
  };

  // Decrease quantity for the local state
  const decreaseQuantity = () => {
    if (quantity > 0) {
      setQuantity((prev) => prev - 1);
    }
  };

  // Sync the cart state with localStorage when the cart is updated
  useEffect(() => {
    if (cart.length > 0) {
      localStorage.setItem("cart", JSON.stringify(cart));
    }
  }, [cart]);

  return (
    <>
      <UserNavbar />
      <div className="p-4 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Product Image */}
        <div className="lg:col-span-1">
          <div className="bg-white shadow-md rounded-md overflow-hidden">
            <img
              src={product.image || "https://via.placeholder.com/300"}
              alt="Product"
              className="w-full h-72 object-cover"
            />
          </div>
        </div>

        {/* Product Details */}
        <div className="lg:col-span-2 bg-white shadow-md rounded-md p-6">
          <h1 className="text-2xl font-semibold">{product.name}</h1>
          <div className="text-yellow-500 text-sm mb-1">
            ★★★★★ {product.rating} out of 5{" "}
            <span className="text-gray-600">({product.sold})</span>
          </div>
          <p className="text-sm text-gray-600">{product.category}</p>
          <h2 className="text-3xl font-bold text-green-600 mt-2">
            ₹{product.price}/kg
          </h2>

          {/* Quantity Controls */}
          <div className="mt-4 flex items-center">
            <button
              className="text-gray-600 px-3 border border-gray-300 rounded hover:bg-gray-200"
              onClick={decreaseQuantity}
            >
              &#8722;
            </button>
            <span className="mx-4 text-lg">
              {existingCartItem ? existingCartItem.quantity : quantity}
            </span>
            <button
              className="text-gray-600 px-3 border border-gray-300 rounded hover:bg-gray-200"
              onClick={increaseQuantity}
            >
              &#43;
            </button>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 mt-6">
            <button className="flex-1 bg-green-600 text-white py-3 rounded-md hover:bg-green-700">
              Buy Now
            </button>
            <button
              className="flex-1 border border-green-600 text-green-600 py-3 rounded-md hover:bg-green-100"
              onClick={handleAddToCart}
            >
              Add to Cart
            </button>
          </div>
        </div>

        {/* Delivery and Seller Sections */}
        <div className="lg:col-span-3 bg-white shadow-md rounded-md p-6 space-y-4">
          <div>
            <h2 className="text-xl font-semibold">Delivery</h2>
            <ul className="mt-2 space-y-1 text-sm">
              <li>Delivery Address</li>
              <li>Estimated Delivery Date</li>
              <li>Delivery Cost</li>
            </ul>
            <button className="text-blue-500 text-sm hover:underline">Change</button>
          </div>

          <div>
            <h2 className="text-xl font-semibold">Seller Shop</h2>
            <div className="flex items-center mt-2 space-x-4">
              <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-green-600">
                💬
              </div>
              <div className="flex-1">
                <div className="text-lg font-semibold">Visit Store</div>
                <div className="text-yellow-500 text-sm">★★★★★ 4.95 out of 5</div>
              </div>
            </div>
            <button className="text-blue-500 text-sm hover:underline mt-2">
              Visit Store
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ProductDesc;
