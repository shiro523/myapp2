export default function ProductCard({
  product,
  addToCart,
  setSelectedProduct,
}) {
  return (
    <div className="product-card">
      <img
        src={product.thumbnail}
        alt={product.title}
        onClick={() => setSelectedProduct(product)}
      />
      <h3>{product.title}</h3>
      <p>${product.price}</p>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
}
