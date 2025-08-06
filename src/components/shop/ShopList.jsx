import React, { useState, useEffect } from "react";
import { getFirestore, collection, query, getDocs } from "firebase/firestore";
import Footer from "../Footer";
import UserNavbar from "../user/UserNavbar";

const ShopList = () => {
  const [shops, setShops] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortOption, setSortOption] = useState('name'); // Sorting by name by default
  const [filterStatus, setFilterStatus] = useState('');
  const shopsPerPage = 6;

  const fetchShops = async () => {
    try {
      const db = getFirestore();
      const shopCollection = collection(db, "Shops");
      const shopQuery = query(shopCollection);
      const querySnapshot = await getDocs(shopQuery);

      const shopData = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setShops(shopData);
    } catch (error) {
      console.error("Error fetching shops: ", error);
    }
  };

  useEffect(() => {
    fetchShops();
  }, []);

  useEffect(() => {
    if (sortOption) {
      const sortedShops = [...shops].sort((a, b) => {
        if (sortOption === "name") {
          return a.name.localeCompare(b.name);
        } else if (sortOption === "status") {
          return a.status.localeCompare(b.status);
        }
        return 0;
      });
      setShops(sortedShops);
    }
  }, [sortOption]);

  const totalPages = Math.ceil(shops.length / shopsPerPage);
  const indexOfLastShop = currentPage * shopsPerPage;
  const indexOfFirstShop = indexOfLastShop - shopsPerPage;
  const currentShops = shops
    .filter((shop) => (filterStatus ? shop.status === filterStatus : true))
    .slice(indexOfFirstShop, indexOfLastShop);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <>
      <UserNavbar />
      <div className="min-h-screen bg-gray-100 p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Shops List</h1>
          {/* <div className="flex space-x-4">
           
            <select
              className="border p-2 rounded-md"
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
            >
              <option value="name">Sort by Name</option>
              <option value="status">Sort by Status</option>
            </select>

            
            <select
              className="border p-2 rounded-md"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="">All Statuses</option>
              <option value="Open">Open</option>
              <option value="Closed">Closed</option>
            </select>
          </div> */}


        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 justify-items-center">
          {currentShops.map((shop) => (
            <div
              key={shop.id}
              className="bg-white shadow-lg rounded-md p-4 flex flex-col max-w-xs w-full"
            >
              <img
                src={shop.shopLogo}
                alt={shop.name}
                className="w-full h-40 object-cover rounded-md mb-4"
              />
              <h2 className="text-lg font-bold mb-2">{shop.name}</h2>
              <p className="text-sm text-gray-600 mb-2 truncate">{shop.description}</p>
              <p className="text-sm mb-2">
                <strong>Location:</strong> {shop.location.street},{" "}
                {shop.location.city}, {shop.location.district}
              </p>
              <p className="text-sm mb-2">
                <strong>Status:</strong> {shop.status}
              </p>
              <p className="text-sm">
                <strong>Contact:</strong> {shop.contactDetail}
              </p>
            </div>
          ))}
        </div>

        {/* Pagination Controls */}
        <div className="flex justify-center items-center mt-6">
          {Array.from({ length: totalPages }, (_, index) => index + 1).map(
            (pageNumber) => (
              <button
                key={pageNumber}
                onClick={() => handlePageChange(pageNumber)}
                className={`px-4 py-2 mx-1 rounded-md ${
                  currentPage === pageNumber
                    ? "bg-green-500 text-white"
                    : "bg-gray-200 text-gray-800"
                }`}
              >
                {pageNumber}
              </button>
            )
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ShopList;
