
import ProductCard from "./ProductCard";

function ProductList({ products, onAddToCart }) {
  return (
    <section className="product-list">
      <div className="section-title">
        <h2>Our Products</h2>
        <p>Explore our collection and find your favorites.</p>
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </section>
  );
}

export default ProductList;
