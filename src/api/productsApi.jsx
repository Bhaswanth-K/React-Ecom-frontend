// Real API endpoints
const PRODUCTS_API = 'https://fakestoreapi.com/products';
const SINGLE_PRODUCT_API = (id) => `https://fakestoreapi.com/products/${id}`;

// Simulate API delay (optional—remove for instant loads)
const simulateDelay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Fetch all products
export const fetchProducts = async () => {
  await simulateDelay(1000); // 1s delay
  const response = await fetch(PRODUCTS_API);
  if (!response.ok) throw new Error('Failed to fetch products');
  const data = await response.json();
  
  // Map to our expected shape (API has 'title' not 'name', price as number)
  return data.map((p) => ({
    id: p.id,
    name: p.title, // Use 'title' as name
    price: `$${p.price.toFixed(2)}`, // Format number to $
    category: p.category,
    image: p.image,
    description: p.description,
  }));
};

// Fetch single product by ID
export const fetchProductById = async (id) => {
  await simulateDelay(500); // 0.5s delay
  const response = await fetch(SINGLE_PRODUCT_API(id));
  if (!response.ok) throw new Error('Product not found');
  const product = await response.json();
  
  // Map to our shape
  return {
    id: product.id,
    name: product.title,
    price: `$${product.price.toFixed(2)}`,
    category: product.category,
    image: product.image,
    description: product.description,
  };
};