import './Categories.css';

const Categories = () => {
  return (
    <section className="categories container section">
      <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '2rem' }}>Our Category List</h2>
      
      <div className="category-grid">
        <div className="category-card dark hover-scale">
          <img src="/assets/category_set_collection_1777553700244.png" alt="Set Collection" />
          <div className="category-content">
            <h3>Set Collection</h3>
            <p>35 Items</p>
          </div>
        </div>
        
        <div className="category-card hover-scale">
          <img src="/assets/category_shirt_outfit_1777553721314.png" alt="Shirt Outfit" />
          <div className="category-content">
            <h3>Shirt Outfit</h3>
            <p>25 Items</p>
          </div>
        </div>
        
        <div className="category-card dark hover-scale">
          <img src="/assets/gallery_jackets_1777553662708.png" alt="T-Shirt" />
          <div className="category-content">
            <h3>T-Shirt</h3>
            <p>20 Items</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Categories;
