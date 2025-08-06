import React, { useState } from "react";
import { auth, db } from "../firebase"; 
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { collection, setDoc ,doc,getDoc} from "firebase/firestore"; 
import ToastContainer from './ToastContainer';


function Register() {
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    email: "abc@example.com",
    houseNumber: "",
    street: "",
    city: "",
    district: "",
    password: "",
    confirmPassword: "",
    accountType: "buyer", 
  });
  const navigate=useNavigate();
    const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [toasts, setToasts] = useState([]); // State for toasts
  const addToast = (message, type) => {
    const id = new Date().getTime();
    setToasts((prevToasts) => [
      ...prevToasts,
      { id, message, type }
    ]);
  
    setTimeout(() => {
      setToasts((prevToasts) =>
        prevToasts.filter((toast) => toast.id !== id)
      );
    }, 3000);
  };
  

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleTogglePassword = () => {
    setShowPassword(!showPassword);
  };

  const handleToggleConfirmPassword = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  const setDefaultCredentials = () => {
    setFormData({
      fullName: "Guest User",   
      phoneNumber: "1234567890",
      email: "guest@example.com",
      houseNumber: "Guest House",
      street: " Guest Street",
      city: " Delhi",
      district: "Guest District",
      password: "guestPassword123",
      confirmPassword: "guestPassword123",
      accountType: "buyer",
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
  
    const { fullName, phoneNumber, email, houseNumber, street, city, district, password, confirmPassword, accountType } = formData;
  
    if (!fullName || !phoneNumber || !email || !houseNumber || !street || !city || !district || !password || !confirmPassword) {
      setError("All fields are required!");
      addToast('All fields are required!', 'error');
      return;
    }
  
    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      addToast('Passwords do not match!', 'error');
      return;
    }
  
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address.");
      addToast('Please enter a valid email address!', 'error');
      return;
    }
  
    if (password.length < 6) {
      setError("Password should be at least 6 characters.");
      addToast('Password should be at least 6 characters', 'error');
      return;
    }
  
    setError(""); // Clear errors
  
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
  
      console.log("Creating user in Firestore with UID:", user.uid);
  
      // Save user to Firestore
      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        fullName,
        phoneNumber,
        email,
        houseNumber,
        street,
        city,
        district,
        accountType,
        createdAt: new Date(),
      });
  
      // Log to confirm user is saved
      console.log(`User with UID: ${user.uid} saved successfully to Firestore`);
  
      addToast('Registration successful!', 'success');
      alert("Registration successful!");
  
      navigate('/dashboard');  // Optional navigation to another page
  
    } catch (error) {
      console.error("Error during registration!", error);
      addToast('Error during registration!', 'error');
      setError("Error during registration.");
    }
  };
  

  return (
    <div className="bg-white bg-opacity-90 p-6 max-w-lg mx-auto mt-10 rounded-lg shadow-lg">
      
      <h2 className="text-center text-2xl font-semibold text-gray-800">Sign up to Farmpure</h2>
      <img src="./src/assets/logo.avif" alt="Logo" height={100} width={100} />
      <p className="text-center text-gray-600 mb-4">Please enter your details below</p>

      {error && <div className="text-red-600 mb-4">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Full Name</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Account Type</label>
            <select
              name="accountType"
              value={formData.accountType}
              onChange={handleChange}
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
              required
            >
              <option value="buyer">Buyer</option>
              <option value="seller">Seller</option>
            </select>
          </div>
        </div>


        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Phone Number</label>
            <input
              type="text"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
              required
            />
            <button
              type="button"
              onClick={handleTogglePassword}
              className="absolute inset-y-0 right-3 top-8 text-gray-600"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700">Re-Enter Password</label>
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
              required
            />
            <button
              type="button"
              onClick={handleToggleConfirmPassword}
              className="absolute inset-y-0 right-3 top-8 text-gray-600"
            >
              {showConfirmPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

      

        <div className="grid grid-cols-1 gap-4">
        <label className="block text-sm font-medium text-gray-700">Address</label>
          <div className="flex flex-row gap-4">
            <input
              type="text"
              name="houseNumber"
              value={formData.houseNumber}
              placeholder="House Number"
              onChange={handleChange}
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
              required
            />
              <input
              type="text"
              name="street"
              placeholder="Street Address"
              value={formData.street}
              onChange={handleChange}
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
              required
            />


          </div>


          <div className="flex flex-row gap-4">
            <input
              type="text"
              name="city"
              placeholder="City"
              value={formData.city}
              onChange={handleChange}
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
              required
            />
              <input
              type="text"
              name="district"
              placeholder="District"
              value={formData.district}
              onChange={handleChange}
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
              required
            />


          </div>

         
        </div>

        <button
          type="submit"
          className="w-full bg-green-500 text-white py-2 rounded-md mt-4 hover:bg-green-600"
        >
          Register
        </button>
        <button type="button" onClick={setDefaultCredentials} className="w-full bg-yellow-500 text-white py-2 rounded-md mt-4 hover:bg-purple-300">
    Use Guest Credentials
  </button>
      </form>

      <p className="mt-4 text-center text-gray-600">
  Already have an account?{" "}
  <button
    onClick={() => navigate("/login")}
    className="text-green-600 font-semibold hover:text-green-800"
  >
    Login
  </button>
</p>
  

    </div>
  );
}

export default Register;
