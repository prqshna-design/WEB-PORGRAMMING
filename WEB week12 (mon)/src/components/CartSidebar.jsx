
function CartSidebar({
  cartItems,
  onUpdateQuantity,
  onRemove,
  onCheckout,
}) {
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <aside className="cart-sidebar">
      <div className="cart-heading">
        <h2>Shopping Cart 🛒</h2>
        <span>
          {cartItems.reduce(
            (total, item) => total + item.quantity,
            0
          )} items
        </span>
      </div>

      {cartItems.length === 0 ? (
        <p className="empty-cart">
          Your cart is empty. Start shopping!
        </p>
      ) : (
        <div className="cart-items">
          {cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div className="cart-item-info">
                <h3>{item.name}</h3>
                <p>₩{item.price.toLocaleString("ko-KR")}</p>

                <div className="quantity-controls">
                  <button
                    onClick={() => onUpdateQuantity(item.id, -1)}
                  >
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => onUpdateQuantity(item.id, 1)}
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                className="remove-button"
                onClick={() => onRemove(item.id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="cart-total">
        <h3>Total</h3>
        <strong>
          ₩{totalPrice.toLocaleString("ko-KR")}
        </strong>
      </div>

      <button
        className="checkout-button"
        onClick={onCheckout}
        disabled={cartItems.length === 0}
      >
        Proceed to Checkout →
      </button>
    </aside>
  );
}

export default CartSidebar;
