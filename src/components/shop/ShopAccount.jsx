import React, { useState } from 'react';
import UserNavbar from '../user/UserNavbar';
import SellerCard from './SellerCard';
import ProductSection from '../Products/ProductSection';
import SellerShop from './SellerShop';

const ShopAccount = () => {
  const [selectedOption, setSelectedOption] = useState('Products'); // Track selected option

  // Function to handle selection from SellerCard
  const handleSelection = (option) => {
    setSelectedOption(option);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div>
        <UserNavbar />
      </div>
      <h1 className="text-center text-2xl font-semibold mt-4">Shop Account</h1>

      <div className="flex flex-col lg:flex-row gap-5 mt-10 px-5">
        <div className="lg:w-1/3 w-full flex justify-center lg:justify-start">
          <SellerCard onSelect={handleSelection} selectedOption={selectedOption} />
        </div>

        <div className="lg:w-4/5 w-full border-2 rounded-md p-6 shadow-md bg-white">
          {selectedOption === 'Products' && (
            <div className="text-xl font-medium"><ProductSection /></div>
          )}
          {selectedOption === 'Edit Shop' && (
            <div className="text-xl font-medium"><SellerShop/></div>
          )}
          {selectedOption === 'Couriers' && (
            <p className="text-xl font-medium">Showing Courier Details</p>
          )}
          {selectedOption === 'Message' && (
            <p className="text-xl font-medium">Showing Messaging Options</p>
          )}
          {selectedOption === 'Order History' && (
            <p className="text-xl font-medium">Showing Order History</p>
          )}
          {selectedOption === 'Seller Account' && (
            <p className="text-xl font-medium">Showing Seller Account Information</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShopAccount;
