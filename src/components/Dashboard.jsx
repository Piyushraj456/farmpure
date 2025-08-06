import React from 'react';
import { Link } from 'react-router-dom'; // If you use Link instead of <a> tags
import UserNavbar from './user/UserNavbar';
import Footer from './Footer';
import ProductCard from './Products/ProductCard';
import HeroSection from './HeroSection';
import ProductDesc from './Products/ProductDesc';
import AllProduct from './Products/AllProduct';
import Newsletter from './Newsletter';
import FAQ from './FAQ';
import UserValidation from './UserValidation';

const Dashboard = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <UserNavbar />
      <div className="flex-grow">
        {/* Ensure the HeroSection spans full width */}
        <HeroSection />
       
      </div>
    
      <div>
        <AllProduct/>
      </div>
     
      <div> <FAQ/></div>
      <div> <UserValidation/></div>
      <div>
        <Newsletter/>
      </div>
      <Footer />
    </div>
  );
};

export default Dashboard;
