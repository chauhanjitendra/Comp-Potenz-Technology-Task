import React, { useEffect, useState } from "react";
import { fetchProducts } from "../api/api";
import { Link } from "react-router-dom";

const PER_PAGE = 10;

const Products = () => {
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const load = async (pageNum = 1) => {
    try {
      setLoading(true);
      const skip = (pageNum - 1) * PER_PAGE;
      const res = await fetchProducts(PER_PAGE, skip);
      // DummyJSON returns { products: [], total, skip, limit }
      const data = res.data;
      setProducts(data.products || data.items || []);
      setTotal(data.total || data.length || 0);
    } catch (e) {
      console.error(e);
      alert("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load(page);
  }, [page]);

  const totalPages = Math.ceil(total / PER_PAGE) || 1;

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      <h2 className="text-2xl font-semibold mb-4">Products</h2>

      {loading ? (
        <p>Loading products...</p>
      ) : products.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <div key={p.id} className="bg-white p-4 rounded shadow">
                <img
                  src={p.thumbnail || p.images?.[0] || p.image}
                  alt={p.title}
                  className="h-40 w-full object-contain mb-2"
                />
                <h3 className="font-semibold">{p.title}</h3>
                <p className="text-gray-600">₹ {p.price}</p>
                <Link to={`/products/${p.id}`} className="mt-3 inline-block text-blue-600">
                  View details
                </Link>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-3 py-1 border rounded disabled:opacity-50"
            >
              Prev
            </button>
            <span>Page {page} / {totalPages}</span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-3 py-1 border rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Products;
