import React, { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../../firebase"; // Assuming Firebase Firestore is initialized
import CloudinaryImage from "../Products/CloudinaryImage"; // Assuming CloudinaryImage is a component to handle image uploads
import useUserData from "../hooks/useUserData"; // Custom hook to get user data

const SellerShop = ({ onBack }) => {
  const { userData, loading, error } = useUserData();
  const [shop, setShop] = useState({
    name: "",
    description: "",
    location: {
      houseNumber: "",
      street: "",
      city: "",
      district: "",
    },
    contactDetail: "",
    shopLogo: null,
    products: [], 
    status: "active", 
  });
  const [uploadedLogoUrl, setUploadedLogoUrl] = useState("");
  const [status, setStatus] = useState({ type: "", message: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setShop((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLocationChange = (e) => {
    const { name, value } = e.target;
    setShop((prev) => ({
      ...prev,
      location: {
        ...prev.location,
        [name]: value,
      },
    }));
  };

  const handleFileChange = (e) => {
    setShop({ ...shop, shopLogo: e.target.files[0] });
  };

  const uploadToCloudinary = async (file) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "farmpure"); // Replace with your Cloudinary upload preset
    formData.append("cloud_name", "dkbhfvjqn"); // Replace with your Cloudinary cloud name

    const response = await fetch("https://api.cloudinary.com/v1_1/dkbhfvjqn/image/upload", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error("Image upload failed");
    }

    const data = await response.json();
    return data.secure_url;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    if (
      !shop.name ||
      !shop.description ||
      !shop.location.houseNumber ||
      !shop.location.street ||
      !shop.location.city ||
      !shop.location.district ||
      !shop.contactDetail || // Make sure contactDetail is filled
      !shop.shopLogo
    ) {
      setStatus({ type: "error", message: "All fields are required!" });
      return;
    }

    try {
      const logoURL = await uploadToCloudinary(shop.shopLogo);
      setUploadedLogoUrl(logoURL);

      const shopData = {
        ...shop,
        shopLogo: logoURL,
        sellerId: userData?.uid,  // Storing the logged-in user's UID as the sellerId
        owner: {
          uid: userData?.uid,   // Store logged-in user as the shop owner
        },
        createdAt: new Date(),
      };

      // Add the shop to the "Shops" collection
      await addDoc(collection(db, "Shops"), shopData);
      setStatus({ type: "success", message: "Shop added successfully!" });

      // Clear the form fields
      setShop({
        name: "",
        description: "",
        location: {
          houseNumber: "",
          street: "",
          city: "",
          district: "",
        },
        contactDetail: "",
        shopLogo: null,
        products: [],
        status: "active",
      });

      // Redirect to previous screen after successful addition
      setTimeout(() => {
        if (onBack) onBack();
      }, 2000);
    } catch (error) {
      console.error("Error:", error);
      setStatus({ type: "error", message: "Error saving shop. Please try again." });
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto bg-white shadow rounded">
      <button onClick={onBack} className="mb-4 px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">
        Back
      </button>
      <h1 className="text-2xl font-bold mb-4">Add a New Shop</h1>
      {status.message && (
        <div
          className={`mb-4 p-2 rounded ${status.type === "success" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}
        >
          {status.message}
        </div>
      )}
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-gray-700">Shop Name</label>
          <input
            type="text"
            name="name"
            value={shop.name}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="Enter shop name"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Shop Description</label>
          <textarea
            name="description"
            value={shop.description}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="Enter shop description"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">House Number</label>
          <input
            type="text"
            name="houseNumber"
            value={shop.location.houseNumber}
            onChange={handleLocationChange}
            className="w-full p-2 border rounded"
            placeholder="Enter house number"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Street</label>
          <input
            type="text"
            name="street"
            value={shop.location.street}
            onChange={handleLocationChange}
            className="w-full p-2 border rounded"
            placeholder="Enter street"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">City</label>
          <input
            type="text"
            name="city"
            value={shop.location.city}
            onChange={handleLocationChange}
            className="w-full p-2 border rounded"
            placeholder="Enter city"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">District</label>
          <input
            type="text"
            name="district"
            value={shop.location.district}
            onChange={handleLocationChange}
            className="w-full p-2 border rounded"
            placeholder="Enter district"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Contact Details (Phone/Email)</label>
          <input
            type="text"
            name="contactDetail"
            value={shop.contactDetail}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="Enter contact details"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Shop Logo</label>
          <input
            type="file"
            name="shopLogo"
            onChange={handleFileChange}
            className="w-full p-2 border rounded"
            required
          />
        </div>
        <button type="submit" className="px-4 py-2 bg-teal-500 text-white rounded hover:bg-teal-600">
          Add Shop
        </button>
      </form>

      {uploadedLogoUrl && (
        <div className="mt-4">
          <h2 className="text-lg font-bold mb-2">Uploaded Logo Preview:</h2>
          <CloudinaryImage url={uploadedLogoUrl} />
        </div>
      )}
    </div>
  );
};

export default SellerShop;
