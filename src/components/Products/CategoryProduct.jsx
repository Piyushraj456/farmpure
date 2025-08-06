import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../../firebase";
import { AiFillStar } from "react-icons/ai";
import Footer from "../Footer";
import UserNavbar from "../user/UserNavbar";

const CategoryProduct = () => {
  const { category } = useParams(); // Get category from URL
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategoryProducts = async () => {
      try {
        const categoryQuery = query(
          collection(db, "ProductItem"),
          where("category", "==", category)
        );
        const querySnapshot = await getDocs(categoryQuery);
        const filteredProducts = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setProducts(filteredProducts);
      } catch (error) {
        console.error("Error fetching category products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategoryProducts();
  }, [category]);

  if (loading) {
    return <p className="text-center mt-10">Loading products...</p>;
  }

  return (
    <>
      <UserNavbar />
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-6 text-left">
          {category} Products
        </h1>
        <div className="grid grid-cols-1 justify-items-center sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white w-full max-w-xs border border-gray-200 rounded-lg shadow-md overflow-hidden"
            >
              <Link to={`/dashboard/item/${product.id}`}>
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
                    <span className="font-bold text-green-600">
                      ₹{product.price}
                    </span>{" "}
                    /kg
                  </p>
                  <p className="text-sm text-gray-500">
                    Available: {product.available}
                  </p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default CategoryProduct;
