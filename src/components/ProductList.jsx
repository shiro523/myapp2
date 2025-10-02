import ProductCard from "./ProductCard.jsx";

export default function ProductList({ products = [], addToCart, setSelectedProduct }) {
  if (!products || products.length === 0) {
    return <p style={{ textAlign: "center" }}>No products found.</p>;
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          addToCart={addToCart}
          setSelectedProduct={setSelectedProduct}
        />
      ))}
    </div>
  );
}
