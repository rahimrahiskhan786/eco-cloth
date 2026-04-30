import './Promo.css';

const Promo = () => {
  return (
    <section className="promo container section">
      <div className="promo-banner">
        <div className="promo-content">
          <h2>Get 50% Off</h2>
          <p>for all new product purchases<br/>min. purchase $450.000</p>
          <button className="btn-primary hover-scale" style={{ marginBottom: 0, marginTop: '1.5rem' }}>
            Shop Now
            <span className="icon-arrow">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </span>
          </button>
        </div>
        
        <div className="promo-images">
          {/* using some images for decorative purpose */}
          <img src="/assets/hero_model_1777553627857.png" alt="Promo Left" className="promo-img-left" />
          <img src="/assets/category_set_collection_1777553700244.png" alt="Promo Right" className="promo-img-right" />
        </div>
      </div>
    </section>
  );
};

export default Promo;
