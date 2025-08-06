import React from 'react';
import { FaCarrot, FaAppleAlt, FaSeedling, FaTractor, FaLeaf } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import useUserData from './hooks/useUserData';

const HeroSection = () => {
  const { userData, loading, error } = useUserData();
  return (
    <div
      className="bg-cover bg-center min-h-screen text-white flex flex-col justify-center items-center"
      style={{
        backgroundImage: `url("https://i.postimg.cc/L5WrWYQS/6-KI-T8ya2-Fu-I9q-OH-pkf-W-transformed.png")`,
      }}
    >
      {/* Hero Text Section */}
      <div className="text-center mb-8 px-4 md:px-0">
        <h1 className="text-3xl md:text-5xl font-bold text-[#84bd66]">
          Don't miss out on exclusive deals.
        </h1>
        <p className="text-lg md:text-xl text-[#84bd66] mt-2">
          Limited Stock at Rock-Bottom Prices!
        </p>
        <Link  to={userData ? "/dashboard/products" : "/products"}>
        <button   
        className="bg-[#1bb786] text-white px-6 py-3 mt-4 rounded-md hover:bg-[#148f62] transition-all duration-300">
          Shop now
        </button>
        </Link>
       
      </div>

      {/* Category Grid Section */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 w-full max-w-6xl px-4">
      <CategoryCard
  icon={<FaCarrot size={40} />}
  name="Vegetables"
  link="/dashboard/products/Vegetables"
/>

<CategoryCard
  icon={<FaAppleAlt size={40} />}
  name="Fruits"
  link="/dashboard/products/Fruits"
/>

<CategoryCard
  icon={<FaSeedling size={40} />}
  name="Grains"
  link="/dashboard/products/Grains"
/>

<CategoryCard
  icon={<FaTractor size={40} />}
  name="Equipments"
  link="/dashboard/products/Equipments"
/>
<CategoryCard
  icon={<FaLeaf size={40} />}
  name="Vegetables"
  link="/dashboard/products/Compost"
/>
       
      </div>
    </div>
  );
};

const CategoryCard = ({ icon, name }) => {
  return (
    <div
      className="flex flex-col items-center justify-center p-4 bg-[#196f11c0] rounded-lg shadow-md cursor-pointer hover:shadow-lg hover:bg-[#1bb786] transition-all duration-300 ease-in-out"
    >
      <div className="text-[#c7d042]">{icon}</div>
      <p className="mt-2 text-sm md:text-base">{name}</p>
    </div>
  );
};

export default HeroSection;
