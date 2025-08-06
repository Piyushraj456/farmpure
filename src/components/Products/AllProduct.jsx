import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase";
import { AiFillStar } from "react-icons/ai";
import UserNavbar from "../user/UserNavbar";
import Footer from "../Footer";
import { Link } from "react-router-dom";

const AllProduct = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 10; // Number of products per page

  // Fetch products from Firestore
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "ProductItem"));
        const productList = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setProducts(productList);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Calculate the products to show on the current page
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = products.slice(indexOfFirstProduct, indexOfLastProduct);

  // Pagination logic
  const totalPages = Math.ceil(products.length / productsPerPage);

  // Determine which page numbers to show
  const pageNumbers = [];
  if (totalPages > 3) {
    if (currentPage === 1) {
      pageNumbers.push(1, 2, 3);
    } else if (currentPage === totalPages) {
      pageNumbers.push(totalPages - 2, totalPages - 1, totalPages);
    } else {
      pageNumbers.push(currentPage - 1, currentPage, currentPage + 1);
    }
  } else {
    // If there are 3 or fewer pages, show all
    for (let i = 1; i <= totalPages; i++) {
      pageNumbers.push(i);
    }
  }

  // Change page
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  if (loading) {
    return <p className="text-center mt-10">Loading products...</p>;
  }

  return (
    <>
      {/* <UserNavbar /> */}
      <div className="p-4">
        {/* Heading */}
        <h1 className="text-2xl font-bold mb-6 text-left">Available Products</h1>

        {/* Grid Layout for Products */}
        <div className="grid grid-cols-1 justify-items-center sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {currentProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white w-full max-w-xs border border-gray-200 rounded-lg shadow-md overflow-hidden"
            >
                 <Link to={`/dashboard/item/${product.id}`} key={product.id}>
              {/* Product Image */}
              <img
                src={product.image}
                alt={product.name}
                className="h-40 w-full object-cover border-b-2 border-gray-300"
              />

            
              <div className="p-4">
                
                <h3 className="text-lg font-semibold text-gray-800 truncate">
                  {product.name}
                </h3>

              
                <div className="flex items-center text-yellow-500 mt-1">
                  {Array.from({ length: product.rating }).map((_, index) => (
                    <AiFillStar key={index} />
                  ))}
                  <p className="text-gray-500">({product.sold})</p>
                </div>

               
                <p className="text-gray-700 mt-2">
                  <span className="font-bold text-green-600">₹{product.price}</span> /kg
                </p>
                <p className="text-sm text-gray-500">
                  Available: {product.available}
                </p>
              </div>
              </Link>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center mt-6">
          {/* Previous Button */}
          <button
            className={`px-4 py-2 mx-2 text-white bg-blue-500 rounded-lg ${currentPage === 1 ? "cursor-not-allowed opacity-50" : ""}`}
            onClick={() => paginate(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </button>

          {/* Page Numbers */}
          <div className="flex items-center mx-2">
            <span className="text-gray-700">Page {currentPage} of {totalPages}</span>
          </div>

          {/* Next Button */}
          <button
            className={`px-4 py-2 mx-2 text-white bg-blue-500 rounded-lg ${currentPage === totalPages ? "cursor-not-allowed opacity-50" : ""}`}
            onClick={() => paginate(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>

       
      </div>
      {/* <Footer /> */}
    </>
  );
};

export default AllProduct;
