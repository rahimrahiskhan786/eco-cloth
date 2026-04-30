import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer container section">
      <div className="footer-top">
        <div className="footer-brand">
          <div className="logo">STYLEHIVE</div>
          <p>StyleHive is an e-commerce platform offering premium quality clothing.</p>
          <div className="socials">
            <a href="#"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg></a>
            <a href="#"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg></a>
            <a href="#"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg></a>
          </div>
        </div>

        <div className="footer-links">
          <div className="link-col">
            <h4>About</h4>
            <a href="#">Company</a>
            <a href="#">Marketing</a>
            <a href="#">Press</a>
            <a href="#">Careers</a>
          </div>
          <div className="link-col">
            <h4>Help</h4>
            <a href="#">Help Center</a>
            <a href="#">Support Team</a>
            <a href="#">Community</a>
            <a href="#">FAQ</a>
          </div>
          <div className="link-col">
            <h4>Menu</h4>
            <a href="#">Sale</a>
            <a href="#">Women</a>
            <a href="#">Children</a>
            <a href="#">Men's</a>
          </div>
          <div className="link-col">
            <h4>Company</h4>
            <a href="#">Terms & Conditions</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Contact Us</a>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>Copyright © 2026 StyleHive. All Rights Reserved.</p>
        <p>Privacy Policy | Terms of Service</p>
      </div>
    </footer>
  );
};

export default Footer;
