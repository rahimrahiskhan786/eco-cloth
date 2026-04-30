import './Featured.css';

const Featured = () => {
  return (
    <section className="featured container section">
      <div className="section-header">
        <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>Our Featured Collections</h2>
        <p className="section-subtitle">Recently added shirts!</p>
      </div>

      <div className="featured-grid">
        <div className="featured-item f-1 hover-scale">
          <img src="/assets/gallery_jackets_1777553662708.png" alt="Featured 1" />
          <div className="featured-info">
            <span>Top Pants Series</span>
            <div className="arrow-icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </div>
          </div>
        </div>
        
        <div className="featured-item f-2 hover-scale">
          <img src="/assets/category_shirt_outfit_1777553721314.png" alt="Featured 2" />
          <div className="featured-info">
            <span>Winter Collection Series</span>
            <div className="arrow-icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </div>
          </div>
        </div>
        
        <div className="featured-item f-3 hover-scale">
          <img src="/assets/category_set_collection_1777553700244.png" alt="Featured 3" />
          <div className="featured-info">
            <span>Full Set Series</span>
            <div className="arrow-icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </div>
          </div>
        </div>
        
        <div className="featured-item f-4 hover-scale">
          <img src="/assets/product_blue_jacket_1777553779453.png" alt="Featured 4" />
          <div className="featured-info">
            <span>Top Pants Series</span>
            <div className="arrow-icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Featured;
