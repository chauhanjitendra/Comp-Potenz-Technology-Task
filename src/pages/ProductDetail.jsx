import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchProductById } from "../api/api";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const res = await fetchProductById(id);
        setProduct(res.data);
      } catch (e) {
        console.error(e);
        alert("Failed to load product");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) return <p className="p-6">Loading...</p>;
  if (!product) return <p className="p-6">Product not found</p>;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="bg-white rounded shadow p-6 flex flex-col lg:flex-row gap-6">
        <img
          src={product.thumbnail || product.images?.[0] || product.image}
          alt={product.title}
          className="w-full lg:w-1/3 object-contain"
        />
        <div className="flex-1">
          <h2 className="text-2xl font-bold mb-2">{product.title}</h2>
          <p className="text-gray-700 mb-2">{product.description}</p>
          <p className="text-lg font-semibold mb-2">₹ {product.price}</p>
          <p className="text-sm text-gray-600">Category: {product.category}</p>
          {product.rating && <p className="text-sm">Rating: {product.rating}</p>}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
