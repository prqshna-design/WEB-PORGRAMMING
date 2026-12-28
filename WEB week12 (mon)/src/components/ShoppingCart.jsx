
import { useState } from 'react'
import './ShoppingCart.css'

const products = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 45000,
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500'
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: 65000,
    imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500'
  },
  {
    id: 3,
    name: 'Camera',
    price: 120000,
    imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500'
  },
  {
    id: 4,
    name: 'Sneakers',
    price: 75000,
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500'
  },
  {
    id: 5,
    name: 'Backpack',
    price: 38000,
    imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500'
  }
]

function ShoppingCart() {
  const [cartItems, setCartItems] = useState([])

  const addToCart = (product) => {
    const existingItem = cartItems.find(item => item.id === product.id)

    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }])
    }
  }

  const increaseQuantity = (id) => {
    setCartItems(cartItems.map(item =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    ))
  }

  const decreaseQuantity = (id) => {
    setCartItems(cartItems
      .map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter(item => item.quantity > 0)
    )
  }

  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id))
  }

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity, 0
  )

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity, 0
  )

  const formatPrice = (price) => `₩${price.toLocaleString('ko-KR')}`

  return (
    <div className="shopping-page">
      <header className="shop-header">
        <div>
          <p className="shop-label">ONLINE STORE</p>
          <h1>Discover Our Products</h1>
          <p>Find your favorite products and add them to your cart.</p>
        </div>
        <div className="cart-count">🛍️ {totalItems} Items</div>
      </header>

      <div className="shopping-layout">
        <section className="products-section">
          <h2>Our Products</h2>

          <div className="product-grid">
            {products.map(product => (
              <article className="product-card" key={product.id}>
                <img src={product.imageUrl} alt={product.name} />

                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p>{formatPrice(product.price)}</p>

                  <button
                    className="add-button"
                    onClick={() => addToCart(product)}
                  >
                    + Add to Cart
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="cart-panel">
          <h2>Your Shopping Cart</h2>
          <p className="cart-subtitle">
            {totalItems} items in your cart
          </p>

          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <span>🛒</span>
              <h3>Your cart is empty</h3>
              <p>Add some products to get started!</p>
            </div>
          ) : (
            <div className="cart-items">
              {cartItems.map(item => (
                <div className="cart-item" key={item.id}>
                  <img src={item.imageUrl} alt={item.name} />

                  <div className="cart-item-info">
                    <h3>{item.name}</h3>
                    <p>{formatPrice(item.price)}</p>

                    <div className="quantity-controls">
                      <button onClick={() => decreaseQuantity(item.id)}>
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button onClick={() => increaseQuantity(item.id)}>
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    className="remove-button"
                    onClick={() => removeItem(item.id)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="cart-total">
            <div className="total-row">
              <span>Total</span>
              <strong>{formatPrice(totalPrice)}</strong>
            </div>

            <button
              className="checkout-button"
              disabled={cartItems.length === 0}
              onClick={() => alert('Thank you for shopping!')}
            >
              Checkout →
            </button>
          </div>
        </aside>
      </div>
    </div>
  )
}

export default ShoppingCart
