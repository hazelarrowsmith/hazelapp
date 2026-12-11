import {HashRouter, Routes, Route} from 'react-router-dom';
import About from './pages/About';
import Work from './pages/Work';
import Resume from './pages/Resume';
import Home from './pages/Home';
import Header from './components/Header';
import Footer from './components/Footer';
import './index.css';

function App() {
  return (
    <HashRouter>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/work" element={<Work />} />
          <Route path="/resume" element={<Resume />} />
        </Routes>
      </main>
      <Footer />
    </HashRouter>
  )
}

export default App