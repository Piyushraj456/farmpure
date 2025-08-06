import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase"; // Adjust the path to your Firebase config
import { useNavigate, Link } from "react-router-dom"; // Import useNavigate

const SearchDropdown = ({ searchTerm, setSearchTerm }) => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [shops, setShops] = useState([]);
  const [focusedIndex, setFocusedIndex] = useState(null); // Track focused item index
  const navigate = useNavigate(); // Initialize useNavigate hook

  // Fetch products and shops from Firestore
  useEffect(() => {
    const fetchData = async () => {
      try {
        const productsSnapshot = await getDocs(collection(db, "ProductItem"));
        const shopsSnapshot = await getDocs(collection(db, "Shops"));

        const productsData = productsSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        const shopsData = shopsSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setProducts(productsData);
        setShops(shopsData);
      } catch (error) {
        console.error("Error fetching data: ", error);
      }
    };

    fetchData();
  }, []);

  // Filter products based on search term
  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredProducts([]);
    } else {
      const lowercasedTerm = searchTerm.toLowerCase();
      const filtered = products.filter((product) =>
        product.name.toLowerCase().includes(lowercasedTerm)
      );
      setFilteredProducts(filtered);
    }
  }, [searchTerm, products]);

  // Get shop name for a given userUid
  const getShopName = (userUid) => {
    const shop = shops.find((shop) => shop.owner.uid === userUid);
    return shop ? shop.name : "Unknown Shop";
  };

  // Handle product click
  const handleProductClick = (productId) => {
    navigate(`/dashboard/item/${productId}`); // Navigate to the product detail page
    setSearchTerm(""); // Reset search input after selection
  };

  // Handle keydown for navigation (up/down arrow keys and Enter key)
  const handleKeyDown = (event) => {
    if (event.key === "ArrowDown") {
      setFocusedIndex((prevIndex) =>
        prevIndex === null ? 0 : Math.min(filteredProducts.length - 1, prevIndex + 1)
      );
    } else if (event.key === "ArrowUp") {
      setFocusedIndex((prevIndex) =>
        prevIndex === null ? 0 : Math.max(0, prevIndex - 1)
      );
    } else if (event.key === "Enter" && focusedIndex !== null) {
      // Trigger click on the focused item
      const productId = filteredProducts[focusedIndex].id;
      navigate(`/dashboard/item/${productId}`);
      setSearchTerm(""); // Reset search input after selection
    }
  };

  // Apply focus and hover effect based on focusedIndex
  useEffect(() => {
    // Attach keydown listener for arrow and Enter navigation
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown); // Clean up event listener
    };
  }, [filteredProducts, focusedIndex]);

  return (
    <div className="relative w-full">
      {/* Dropdown */}
      {searchTerm && filteredProducts.length > 0 && (
        <div className="absolute bg-white border rounded overflow-y-auto shadow w-full mt-1 max-h-60 z-10">
          {filteredProducts.map((product, index) => (
            <Link to={`/dashboard/item/${product.id}`} key={product.id}>
              <div
                key={product.id}
                className={`flex items-center justify-between p-2 border-b hover:bg-gray-100 cursor-pointer ${
                  index === focusedIndex ? "bg-gray-200" : ""
                }`}
                onClick={() => handleProductClick(product.id)} // Add click handler
                onMouseEnter={() => setFocusedIndex(index)} // Focus item on hover
              >
                {/* Left Section: Product Image and Info */}
                <div className="flex items-center">
                  <img
                    src={product.image || "/placeholder.jpg"}
                    alt={product.name}
                    className="w-10 h-10 rounded mr-3"
                  />
                  <div className="flex flex-col">
                    <span className="font-medium">{product.name}</span>
                    <span className="text-sm text-gray-500">{product.category}</span>
                  </div>
                </div>

                {/* Right Section: Shop Name */}
                <span className="text-sm text-gray-700">{getShopName(product.userUid)}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchDropdown;
