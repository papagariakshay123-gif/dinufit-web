import { Route, Routes } from 'react-router-dom';
import './App.css';
import Blog from './components/blog';
import Contact from './components/contact';
import FAQs from './components/FAQs';
import Footer from './components/footer';
import Header from './components/header';
import Hero from './components/hero';
import Services from './components/services';



function App() {
  return (
    <div className="App">
      <Header />

      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/services" element={<Services />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/FAQs" element={<FAQs />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
