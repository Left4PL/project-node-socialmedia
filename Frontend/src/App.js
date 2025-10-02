import { BrowserRouter, Routes, Route } from 'react-router-dom';
import "./index.css"

// pages & components
import Home from './pages/Home'
import NavBar from './components/Navbar'
import Footer from './components/Footer'

function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <NavBar />
      <div className="pages">
        <Routes>
          <Route
            path='/'
            element={<Home />}
          />
        </Routes>
        <Footer />
      </div>
      </BrowserRouter>
    </div>
  );
}

export default App;
