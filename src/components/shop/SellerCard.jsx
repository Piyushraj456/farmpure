import React from 'react';
import useUserData from '../hooks/useUserData';
import { useNavigate } from 'react-router-dom';


const SellerCard = ({ onSelect, selectedOption }) => {
  const { userData, loading, error } = useUserData();
  const navigate = useNavigate();

  if (loading) {
    return <p className="text-center">Loading...</p>;
  }

  const handleSelect = (feature) => {
    if (feature === 'Seller Account') {
      navigate('/dashboard/userprofile');
    } else {
      onSelect(feature);
    }
  };

  if (error) {
    return <p className="text-center text-red-500">Error loading user data</p>;
  }

  return (
    <div className='flex flex-col md:w-96 w-full border-2 shadow-xl p-4 rounded-lg'>
      {/* User Profile Section */}
      <div className='image flex items-center justify-center'>
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/7/7c/Profile_avatar_placeholder_large.png?20150327203541"
          alt="User Avatar"
          className='w-32 h-32 md:w-40 md:h-40 rounded-full m-2'
        />
      </div>
      <div className='flex flex-col text-center font-semibold gap-3'>
        <p className='text-xl'>{userData?.fullName || 'Seller Name'}</p>
        <p className='text-gray-500 font-normal mb-2'>{userData?.email || 'example@example.com'}</p>
      </div>

      {/* Features Section */}
      <div className='feature text-center flex flex-col gap-1'>
        {['Products', 'Edit Shop', 'Couriers', 'Message', 'Order History', 'Seller Account'].map((feature, index) => (
          <div
            key={index}
            className={`m-1 p-2 cursor-pointer font-bold text-black rounded-md 
              ${selectedOption === feature ? 'bg-[#4CAF50] text-white' : 'bg-[#bef4c9] hover:bg-green-900 hover:text-white'}`}
            onClick={() => handleSelect(feature)}
          >
            {feature}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SellerCard;
