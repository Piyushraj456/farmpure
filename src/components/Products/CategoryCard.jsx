import React from "react";
import { HiMiniPencilSquare } from "react-icons/hi2";
import { RiDeleteBin5Line } from "react-icons/ri";
import { db } from "../../firebase"; 
import { doc, deleteDoc } from "firebase/firestore";

const CategoryCard = ({ category, onEdit, onDelete }) => {
  const handleDelete = async () => {
    if (window.confirm(`Are you sure you want to delete the category '${category.name}'?`)) {
      try {
        const categoryRef = doc(db, "CategoryCollection", category.id); 
        await deleteDoc(categoryRef); 
        if (onDelete) {
          onDelete(category.id); 
        }
      } catch (error) {
        console.error("Error deleting category:", error);
      }
    }
  };

  if (!category) {
    return (
      <div className="flex flex-col border-2 p-4 bg-white rounded-lg shadow-md w-full max-w-[300px] text-center mx-auto">
        <p>Loading category...</p>
      </div>
    );
  }

  // Destructure category properties with fallback/default values
  const {
    name = "Default Category",
    image = "https://via.placeholder.com/300", // Default image if none provided
  } = category;

  return (
    <div className="flex flex-col border-2 p-4 bg-white rounded-lg shadow-md w-full max-w-[300px] text-center mx-auto">
      {/* Image Section */}
      <div className="flex items-center justify-center">
        <img
          src={image}
          alt={name}
          className="w-full h-[180px] rounded-md border-2 border-gray-300 object-cover"
        />
      </div>
      {/* Category Name */}
      <div className="font-bold text-lg mt-2 truncate">
        <p>{name}</p>
      </div>
      {/* Actions */}
      <div className="flex items-center justify-around mt-4 text-xl">
        <button
          className="p-2 hover:bg-yellow-100 rounded-full"
          onClick={() => onEdit(category)}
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

export default CategoryCard;
