import React, { useState } from 'react';
import UserNavbar from './UserNavbar';
import UserCard from './UserCard';
import useUserData from '../hooks/useUserData';

const UserProfile = () => {
  const { userData, loading, error } = useUserData();
  const [currentPage, setCurrentPage] = useState(1);
  const ordersPerPage = 2; // Display only two orders per page

  // Sample data for orders
  const orders = [
    {
      product: 'Laptop',
      quantity: 1,
      deliveryDate: '2024-11-20',
      deliveryService: 'FedEx',
      amount: '$1200',
      paymentMethod: 'Credit Card',
    },
    {
      product: 'Smartphone',
      quantity: 2,
      deliveryDate: '2024-11-25',
      deliveryService: 'DHL',
      amount: '$1800',
      paymentMethod: 'PayPal',
    },
    {
      product: 'Headphones',
      quantity: 3,
      deliveryDate: '2024-11-15',
      deliveryService: 'UPS',
      amount: '$450',
      paymentMethod: 'Debit Card',
    },
    {
      product: 'Tablet',
      quantity: 1,
      deliveryDate: '2024-11-30',
      deliveryService: 'USPS',
      amount: '$600',
      paymentMethod: 'Credit Card',
    },
    {
      product: 'Monitor',
      quantity: 1,
      deliveryDate: '2024-12-05',
      deliveryService: 'FedEx',
      amount: '$300',
      paymentMethod: 'Bank Transfer',
    },
  ];

  // Pagination logic
  const indexOfLastOrder = currentPage * ordersPerPage;
  const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;
  const currentOrders = orders.slice(indexOfFirstOrder, indexOfLastOrder);

  const totalPages = Math.ceil(orders.length / ordersPerPage);

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(prevPage => prevPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(prevPage => prevPage - 1);
    }
  };

  return (
    <div>
        
      <div><UserNavbar /></div>
      
      <div className="flex flex-col lg:flex-row gap-5 mt-10 p-5">
        {/* Address and orders container */}
        <div className="lg:flex-1 flex flex-col lg:gap-5 lg:flex-row gap-5">
          {/* Current Orders on the left side on large devices */}
          <div className="lg:w-2/3 w-full">
            <div className="address border-2 w-full h-auto rounded-md p-4">
              <h1 className="text-2xl font-semibold text-center">Current Orders</h1>
              <div className="bg-[#cad9cd] w-full h-auto rounded-sm mt-2 p-4 shadow-lg">
                {/* Orders List */}
                {currentOrders.map((order, index) => (
                  <div key={index} className="order-card bg-white p-4 rounded-lg shadow-md mb-4">
                    <div className="order-detail flex flex-col gap-3">
                      <p><strong>Product:</strong> {order.product}</p>
                      <p><strong>Quantity:</strong> {order.quantity}</p>
                      <p><strong>Delivery Date:</strong> {order.deliveryDate}</p>
                      <p><strong>Delivery Service:</strong> {order.deliveryService}</p>
                      <p><strong>Amount:</strong> {order.amount}</p>
                      <p><strong>Payment Method:</strong> {order.paymentMethod}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              <div className="flex justify-center gap-5 mt-5">
                <button
                  className="px-4 py-2 bg-gray-300 rounded-md"
                  onClick={handlePrevPage}
                  disabled={currentPage === 1}
                >
                  Previous
                </button>
                <span>{currentPage} / {totalPages}</span>
                <button
                  className="px-4 py-2 bg-gray-300 rounded-md"
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages}
                >
                  Next
                </button>
              </div>
            </div>
          </div>

          {/* User Card and Address on the right side */}
          <div className="lg:w-1/3 w-full flex flex-col gap-5">
            {/* User Card container */}
            <div className="flex justify-center lg:justify-start">
              <UserCard userData={userData} />
            </div>

            {/* User Address */}
            <div className="address border-2 w-full h-auto rounded-md p-4">
              <h1 className="text-2xl font-semibold">Address</h1>
              <div className="text-gray-500 gap-3 mt-2">
                <p>House Number: {userData?.houseNumber}</p>
                <p>Street: {userData?.street}</p>
                <p>City: {userData?.city}</p>
                <p>District: {userData?.district}</p>
                <p>Contact: 0{userData?.phoneNumber}</p>
                <p>Account: {userData?.accountType}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
