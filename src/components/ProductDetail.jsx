export default function ProductDetail({ product, close, addToCart }) {
  if (!product) return null;

  return (
    <div className="modal" onClick={close}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <img src={product.thumbnail} alt={product.title} style={{ maxWidth: "100%", height: "200px", objectFit: "cover", borderRadius: 6 }} />
        <h2>{product.title}</h2>
        <p>{product.description}</p>
        <p><b>Brand:</b> {product.brand}</p>
        <p><b>Category:</b> {product.category}</p>
        <p><b>Rating:</b> ⭐ {product.rating}</p>
        <h3>${product.price}</h3>

        <button onClick={() => addToCart(product)}>Add to Cart</button>
        <button onClick={close} className="close-btn">Close</button>
      </div>
    </div>
  );
}
