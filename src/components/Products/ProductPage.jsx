import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { db } from "../../firebase"; 
import { doc, getDoc } from "firebase/firestore";
import ProductDesc from "./ProductDesc"; // Import your ProductDesc component

const ProductPage = () => {
  const { productId } = useParams(); // Get productId from URL
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch product data from Firestore based on productId
  useEffect(() => {
    const fetchProduct = async () => {
        try {
          // Reference to the product document in Firestore
          const productRef = doc(db, "ProductItem", productId);
          const productSnapshot = await getDoc(productRef);
      
         // Log the product snapshot
      
          if (productSnapshot.exists()) {
            // Log product data if it exists
            setProduct(productSnapshot.data());
          } else {
            setError("Product not found");
          }
        } catch (error) {
          console.error("Error fetching product details:", error);  // Log the error
          setError("Error fetching product details");
        } finally {
          setLoading(false);
        }
      };
      

    fetchProduct();
  }, [productId]);
 

  if (loading) {
    return <div>Loading...</div>; // Show loading message while fetching
  }

  if (error) {
    return <div>{error}</div>; // Show error message if any
  }

  return <ProductDesc product={product} />;
};

export default ProductPage;
