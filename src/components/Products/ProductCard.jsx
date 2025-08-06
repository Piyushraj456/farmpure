import React from 'react';
import { FaRegStar, FaStar } from "react-icons/fa";
import { HiMiniPencilSquare } from "react-icons/hi2";
import { RiDeleteBin5Line } from "react-icons/ri";
import { db } from "../../firebase"; 
import { doc, deleteDoc } from "firebase/firestore";

const ProductCard = ({ product, onEdit, onDelete }) => {
 
  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        const productRef = doc(db, "ProductItem", product.id); 
        await deleteDoc(productRef); 
        if (onDelete) {
          onDelete(product.id); 
        }
      } catch (error) {
        console.error("Error deleting product:", error);
      }
    }
  };

  if (!product) {
    return (
      <div className="flex flex-col border-2 p-4 bg-white rounded-lg shadow-md w-full max-w-[300px] text-center mx-auto">
        <p>Loading product...</p>
      </div>
    );
  }

  // Destructure product properties with fallback/default values
  const {
    name = 'Default Product',
    image = 'https://via.placeholder.com/300',
    sold = 10,
    available = 20,
    price = 100,
    rating = 4,
  } = product;

  return (
    <div className="flex flex-col border-2 p-4 bg-white rounded-lg shadow-md w-full max-w-[300px] text-center mx-auto">
      {/* Image Section */}
      <div className="flex items-center justify-center">
        <img
          src={image}
          alt="Product"
          className="w-full h-[180px] rounded-md border-2 border-slate-900 object-cover"
        />
      </div>
      {/* Product Name */}
      <div className="font-bold text-lg mt-2 truncate">
        <p>{name}</p>
      </div>
      {/* Product Details */}
      <div className="flex flex-col items-center gap-2 mt-2">
        <p className="flex items-center text-lg">
          {/* Display rating stars */}
          {Array.from({ length: 5 }).map((_, index) => (
            <span key={index}>
              {index < rating ? (
                <FaStar className="text-yellow-500" />
              ) : (
                <FaRegStar className="text-yellow-500" />
              )}
            </span>
          ))}
          <span className="ml-2 text-sm">{rating}</span>
        </p>
        <p className="text-sm md:text-base">Sold: {sold}</p>
        <p className="text-sm md:text-base">Available: {available}</p>
        <p className="text-lg font-medium text-teal-500">₹{price}/kg</p>
      </div>
      {/* Actions */}
      <div className="flex items-center justify-around mt-4 text-xl">
        <button
          className="p-2 hover:bg-yellow-100 rounded-full"
          onClick={() => onEdit(product)}
        >
          <HiMiniPencilSquare className="text-yellow-300 hover:text-yellow-600" />
        </button>
        <button
          className="p-2 hover:bg-red-100 rounded-full"
          onClick={handleDelete}
        >
          <RiDeleteBin5Line className="text-red-500 hover:text-red-900" />
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
