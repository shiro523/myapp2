export default function Cart({ cart = [], updateQuantity, removeItem, clearCart }) {
  const total = cart.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 0), 0);

  return (
    <div className="cart-box">
      <h2>🛍 Cart ({cart.length})</h2>
      <ul>
        {cart.map((item) => (
          <li key={item.id} className="cart-item">
            {item.title} - ${item.price} × {item.quantity}
            <div className="cart-controls">
              <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
              <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
              <button onClick={() => removeItem(item.id)} className="remove-btn">🗑 Remove</button>
            </div>
          </li>
        ))}
      </ul>
      <h3>Total: ${total.toFixed(2)}</h3>
      <button className="checkout-btn" onClick={clearCart}>Checkout</button>
    </div>
  );
}
