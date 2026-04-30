import './Hero.css';

const Hero = () => {
  return (
    <section className="hero container animate-fade-in">
      <div className="hero-top">
        <div className="hero-content">
          <h1 className="hero-title">
            Unleash Your Style<br />
            Shop the Latest<br />
            Trends
          </h1>
          <p className="hero-description">
            Discover the latest trends & express your style effortlessly. Shop exclusive collections with premium designs, just for you!
          </p>
          <button className="btn-primary hover-scale">
            Shop Now
            <span className="icon-arrow">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </span>
          </button>

          <div className="reviews">
            <div className="review-text">
              <h3>25 Million+</h3>
              <p>Real reviews from our happy customers! See what fashion lovers are saying about our quality, style, and service.</p>
            </div>
            <div className="avatars">
              <div className="avatar"><img src="https://i.pravatar.cc/100?img=1" alt="Avatar 1" /></div>
              <div className="avatar"><img src="https://i.pravatar.cc/100?img=2" alt="Avatar 2" /></div>
              <div className="avatar"><img src="https://i.pravatar.cc/100?img=3" alt="Avatar 3" /></div>
              <div className="avatar"><img src="https://i.pravatar.cc/100?img=4" alt="Avatar 4" /></div>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <img src="/assets/hero_model_1777553627857.png" alt="Hero Model" />
        </div>
      </div>

      <div className="hero-bottom">
        <div className="small-card">
          <img src="/assets/product_olive_jacket_1777553867539.png" alt="Jacket detail" />
        </div>
        <div className="small-card">
          <img src="/assets/gallery_jackets_1777553662708.png" alt="Jackets on hangers" />
        </div>
        <div className="outfits-card">
          <h2>Models wearing<br/>full outfits</h2>
          <button className="btn-secondary hover-scale">Explore more</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
