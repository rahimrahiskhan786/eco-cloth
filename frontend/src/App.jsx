import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Logos from './components/Logos';
import Categories from './components/Categories';
import Products from './components/Products';
import Promo from './components/Promo';
import Featured from './components/Featured';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <Logos />
        <Categories />
        <Products />
        <Promo />
        <Featured />
      </main>
      <Footer />
    </div>
  );
}

export default App;
