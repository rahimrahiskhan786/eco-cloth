import './Products.css';

const Products = () => {
  const products = [
    { id: 1, name: 'Plain Blue Jacket', price: '$29.00', image: '/assets/product_blue_jacket_1777553779453.png' },
    { id: 2, name: 'Plain Olive Shirt', price: '$29.00', image: '/assets/product_olive_jacket_1777553867539.png' },
    { id: 3, name: 'Plain Denim Shirt', price: '$29.00', image: '/assets/product_blue_jacket_1777553779453.png' },
    { id: 4, name: 'Plain Beige Shirt', price: '$29.00', image: '/assets/product_olive_jacket_1777553867539.png' },
    { id: 5, name: 'Plain Green Shirt', price: '$29.00', image: '/assets/product_blue_jacket_1777553779453.png' },
    { id: 6, name: 'Plain Black Shirt', price: '$29.00', image: '/assets/product_olive_jacket_1777553867539.png' },
  ];

  return (
    <section className="products container section">
      <div className="section-header">
        <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>Our Products</h2>
        <p className="section-subtitle">Recently added shirts!</p>
      </div>
      
      <div className="product-grid">
        {products.map(product => (
          <div key={product.id} className="product-card hover-scale">
            <div className="product-image">
              <img src={product.image} alt={product.name} />
            </div>
            <div className="product-info">
              <h4>{product.name}</h4>
              <p className="price">{product.price}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;
