
import { useState } from "react";
import ProductList from "./ProductList";
import CartSidebar from "./CartSidebar";
import Checkout from "./Checkout";

const products = [
  {
    id: 1,
    name: "Canvas Tote Bag",
    price: 12000,
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=500",
  },
  {
    id: 2,
    name: "Ceramic Coffee Mug",
    price: 8500,
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500",
  },
  {
    id: 3,
    name: "Desk Plant",
    price: 6500,
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500",
  },
  {
    id: 4,
    name: "Notebook",
    price: 5000,
    image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=500",
  },
  {
    id: 5,
    name: "Headphones",
    price: 25000,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
  },
];

function ShoppingCart() {
  const [cartItems, setCartItems] = useState([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleAddToCart = (product) => {
    setCartItems((previousItems) => {
      const existingItem = previousItems.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        return previousItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousItems, { ...product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (id, amount) => {
    setCartItems((previousItems) =>
      previousItems
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemove = (id) => {
    setCartItems((previousItems) =>
      previousItems.filter((item) => item.id !== id)
    );
  };

  const handlePlaceOrder = () => {
    setCartItems([]);
    setShowCheckout(false);
    setOrderPlaced(true);
  };

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className="shopping-cart-page">
      <header className="shop-header">
        <div>
          <h1>Little Market.</h1>
          <p>Find something lovely for your everyday life.</p>
        </div>

        <div className="header-cart">
          🛒 {totalItems} items
        </div>
      </header>

      <main className="shopping-layout">
        <ProductList
          products={products}
          onAddToCart={handleAddToCart}
        />

        <CartSidebar
          cartItems={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemove={handleRemove}
          onCheckout={() => setShowCheckout(true)}
        />
      </main>

      {showCheckout && (
        <Checkout
          cartItems={cartItems}
          onClose={() => setShowCheckout(false)}
          onPlaceOrder={handlePlaceOrder}
        />
      )}

      {orderPlaced && (
        <div className="success-message">
          <div className="success-card">
            <h2>🎉 Order Placed!</h2>
            <p>Thank you for shopping at Little Market.</p>
            <button onClick={() => setOrderPlaced(false)}>
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ShoppingCart;
