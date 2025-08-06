import React, { useState, useEffect } from "react";
import { collection, addDoc, doc, updateDoc } from "firebase/firestore";
import { db } from "../../firebase"; // Assuming Firebase Firestore is initialized
import CloudinaryImage from "./CloudinaryImage";
import useUserData from '../hooks/useUserData';

const AddProduct = ({ onBack, productToEdit }) => {
  const { userData, loading, error } = useUserData();
  const [product, setProduct] = useState({
    name: "",
    category: "",
    price: "",
    quantity: "",
    rating: 0,
    sold: 0,
    available: 0,
    image: null,
  });
  const [uploadedImageUrl, setUploadedImageUrl] = useState("");
  const [status, setStatus] = useState({ type: "", message: "" });

  useEffect(() => {
    if (productToEdit) {
      setProduct({
        ...productToEdit,
        price: productToEdit.price.toString(),
        quantity: productToEdit.quantity.toString(),
        sold: productToEdit.sold.toString(),
        available: productToEdit.available.toString(),
      });
    }
  }, [productToEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: value });
  };

  const handleFileChange = (e) => {
    setProduct({ ...product, image: e.target.files[0] });
  };

  const uploadToCloudinary = async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', 'farmpure');
    formData.append('cloud_name', 'dkbhfvjqn');

    const response = await fetch('https://api.cloudinary.com/v1_1/dkbhfvjqn/image/upload', {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Image upload failed');
    }

    const data = await response.json();
    return data.secure_url;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    if (!product.name || !product.category || !product.price || !product.quantity || !product.rating || !product.sold || !product.available || !product.image) {
      setStatus({ type: "error", message: "All fields are required!" });
      return;
    }

    try {
      const imageURL = await uploadToCloudinary(product.image);
      setUploadedImageUrl(imageURL);

      const productData = {
        ...product,
        price: parseFloat(product.price),
        quantity: parseInt(product.quantity),
        sold: parseInt(product.sold),
        available: parseInt(product.available),
        rating: parseInt(product.rating),
        image: imageURL,
        userUid: userData?.uid,
        createdAt: new Date(),
      };

      if (productToEdit) {
        // If we are editing an existing product
        const productRef = doc(db, "ProductItem", productToEdit.id); // Assuming the product has an 'id'
        await updateDoc(productRef, productData);
        setStatus({ type: "success", message: "Product updated successfully!" });
      } else {
        // If it's a new product
        await addDoc(collection(db, "ProductItem"), productData);
        setStatus({ type: "success", message: "Product added successfully!" });
      }

      setProduct({
        name: "",
        category: "",
        price: "",
        quantity: "",
        rating: 0,
        sold: 0,
        available: 0,
        image: null,
      });

      setTimeout(() => {
        if (onBack) onBack();
      }, 2000);

    } catch (error) {
      console.error("Error:", error);
      setStatus({ type: "error", message: "Error saving product. Please try again." });
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto bg-white shadow rounded">
      <button onClick={onBack} className="mb-4 px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">
        Back
      </button>
      <h1 className="text-2xl font-bold mb-4">{productToEdit ? "Edit Product" : "Add a New Product"}</h1>
      {status.message && (
        <div
          className={`mb-4 p-2 rounded ${status.type === "success" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}
        >
          {status.message}
        </div>
      )}
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-gray-700">Product Name</label>
          <input
            type="text"
            name="name"
            value={product.name}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="Enter product name"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Product Category</label>
          <select
            name="category"
            value={product.category}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            required
          >
            <option value="" disabled>Select a category</option>
            <option value="Vegetables">Vegetables</option>
            <option value="Fruits">Fruits</option>
            <option value="Grains">Grains</option>
            <option value="Fertilizers">Fertilizers</option>
            <option value="Compost">Compost</option>
            <option value="Equipments">Equipments</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Price</label>
          <input
            type="text"
            name="price"
            value={product.price}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="Enter price"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Quantity</label>
          <input
            type="text"
            name="quantity"
            value={product.quantity}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="Enter quantity"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Rating</label>
          <input
            type="number"
            name="rating"
            value={product.rating}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="Enter rating (1-5)"
            min="1"
            max="5"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Sold</label>
          <input
            type="number"
            name="sold"
            value={product.sold}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="Enter number of sold items"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Available</label>
          <input
            type="number"
            name="available"
            value={product.available}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="Enter available quantity"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Product Image</label>
          <input
            type="file"
            name="image"
            onChange={handleFileChange}
            className="w-full p-2 border rounded"
            required
          />
        </div>
        <button type="submit" className="px-4 py-2 bg-teal-500 text-white rounded hover:bg-teal-600">
          {productToEdit ? "Update Product" : "Add Product"}
        </button>
      </form>

      {uploadedImageUrl && (
        <div className="mt-4">
          <h2 className="text-lg font-bold mb-2">Uploaded Image Preview:</h2>
          <CloudinaryImage />
        </div>
      )}
    </div>
  );
};

export default AddProduct;
