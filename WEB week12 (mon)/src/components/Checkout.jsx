
function Checkout({ cartItems = [], onClose, onPlaceOrder }) {
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="checkout-overlay">
      <div className="checkout-modal">
        <button
          className="close-checkout"
          onClick={onClose}
        >
          ×
        </button>

        <h2>Checkout</h2>
        <p className="checkout-subtitle">
          Review your order before placing it.
        </p>

        <div className="checkout-products">
          {cartItems.map((item) => (
            <div className="checkout-product" key={item.id}>
              <span>
                {item.name} × {item.quantity}
              </span>

              <strong>
                ₩{(item.price * item.quantity).toLocaleString("ko-KR")}
              </strong>
            </div>
          ))}
        </div>

        <div className="checkout-total">
          <span>Order Total</span>
          <strong>
            ₩{totalPrice.toLocaleString("ko-KR")}
          </strong>
        </div>

        <div className="demo-payment">
          <p>Payment Method</p>
          <div>💳 Demo Payment</div>
          <small>
            This is a demonstration. No real payment will be processed.
          </small>
        </div>

        <button
          className="place-order-button"
          onClick={onPlaceOrder}
        >
          Place Order
        </button>

        <button
          className="back-to-cart"
          onClick={onClose}
        >
          Back to Shopping
        </button>
      </div>
    </div>
  );
}

export default Checkout;
