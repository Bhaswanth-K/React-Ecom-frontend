import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { fetchProductById } from '../api/productsApi';

function ProductDetail() {
  const { id } = useParams();

  const { data: product, isLoading, error } = useQuery({
    queryKey: ['product', id],
    queryFn: () => fetchProductById(id),
  });

  if (isLoading) return <div className="text-center py-8">Loading product...</div>;
  if (error) return <div className="text-center py-8 text-red-500">Error: {error.message}</div>;

  return (
    <div>
      <Link
        to="/"
        className="inline-block mb-6 text-blue-600 hover:text-blue-800 font-medium"
      >
        ← Back to Home
      </Link>
      <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col md:flex-row">
        <img
          src={product.image}
          alt={product.name}
          className="w-full md:w-80 h-80 object-cover"
        />
        <div className="p-6 flex-1">
          <h1 className="text-3xl font-bold text-gray-900 mb-4 line-clamp-3">{product.name}</h1> {/* Truncate long titles */}
          <p className="text-2xl text-green-600 font-bold mb-4">{product.price}</p>
          <p className="text-lg text-gray-600 mb-6">Category: <span className="font-medium">{product.category}</span></p>
          
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Description</h3>
            <p className="text-gray-700 leading-relaxed">{product.description}</p>
          </div>
          
          <div className="flex space-x-4">
            <button className="px-6 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors">
              Add to Cart
            </button>
            <button className="px-6 py-3 bg-orange-500 text-white font-medium rounded-lg hover:bg-orange-600 transition-colors">
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;