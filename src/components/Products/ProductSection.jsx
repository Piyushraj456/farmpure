import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import AddProduct from './AddProduct';
import { db } from "../../firebase";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import useUserData from '../hooks/useUserData';

const ProductSection = () => {
  const [isAdding, setIsAdding] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [productToEdit, setProductToEdit] = useState(null);
  const [products, setProducts] = useState([]);
  const { userData } = useUserData();

  useEffect(() => {
    if (!userData?.uid) return;

    const productQuery = query(
      collection(db, "ProductItem"),
      where("userUid", "==", userData.uid)
    );

    const unsubscribe = onSnapshot(productQuery, (snapshot) => {
      const productData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setProducts(productData);
    });

    return () => unsubscribe();
  }, [userData]);

  const handleEditProduct = (product) => {
    setProductToEdit(product);
    setIsEditing(true);
  };

  const handleDeleteProduct = (productId) => {
    setProducts((prevProducts) => {
      const updatedProducts = prevProducts.filter((product) => product.id !== productId);

      if (currentPage > Math.ceil(updatedProducts.length / itemsPerPage)) {
        setCurrentPage((prevPage) => Math.max(prevPage - 1, 1));
      }

      return updatedProducts;
    });
  };

  const handleAddProduct = () => {
    setIsAdding(false);
    setIsEditing(false);
    setProductToEdit(null);
  };

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = products.slice(indexOfFirstItem, indexOfLastItem);

  const totalPages = Math.ceil(products.length / itemsPerPage);

  return (
    <div className="p-4 max-w-7xl mx-auto">
      {isAdding || isEditing ? (
        <AddProduct
          onBack={handleAddProduct}
          productToEdit={isEditing ? productToEdit : null}
        />
      ) : (
        <>
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold">My Products</h1>
            <button
              className="px-4 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600"
              onClick={() => setIsAdding(true)}
            >
              Add New Product
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {currentItems.length > 0 ? (
              currentItems.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onEdit={handleEditProduct}
                  onDelete={handleDeleteProduct}
                />
              ))
            ) : (
              <p>No products available.</p>
            )}
          </div>
          <div className="flex justify-center items-center mt-8 space-x-4">
            <button
              className={`px-4 py-2 mx-1 border rounded ${
                currentPage === 1 ? 'cursor-not-allowed text-gray-400' : 'hover:bg-gray-200'
              }`}
              onClick={() => setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
            >
              Previous
            </button>
            <p className="px-4 py-2">{`Page ${currentPage} of ${totalPages}`}</p>
            <button
              className={`px-4 py-2 mx-1 border rounded ${
                currentPage === totalPages ? 'cursor-not-allowed text-gray-400' : 'hover:bg-gray-200'
              }`}
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default ProductSection;
