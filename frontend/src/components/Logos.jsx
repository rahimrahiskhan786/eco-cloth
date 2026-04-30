import './Logos.css';

const Logos = () => {
  return (
    <section className="logos container section">
      <div className="logos-grid">
        <div className="logo-item">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"></polygon></svg>
          <div className="logo-text">
            <strong>GRAPHIC</strong>
            <span>STUDIO</span>
          </div>
        </div>
        
        <div className="logo-item">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
          <div className="logo-text">
            <strong>S. SALVA</strong>
            <span>ART DIRECTOR</span>
          </div>
        </div>
        
        <div className="logo-item">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
          <div className="logo-text">
            <strong>GOLDEN STUDIO</strong>
          </div>
        </div>
        
        <div className="logo-item">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
          <div className="logo-text">
            <strong>FURNITURE</strong>
            <span>DESIGN</span>
          </div>
        </div>
        
        <div className="logo-item">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path></svg>
          <div className="logo-text">
            <strong>TRAVEL</strong>
            <span>LOOKBOOK</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Logos;
