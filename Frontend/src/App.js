import { BrowserRouter, Routes, Route } from 'react-router-dom';
import "./custom.scss";
import "bootstrap/dist/css/bootstrap.min.css";

// pages & components
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import NavBar from './components/Navbar'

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
          <Route
            path='/login'
            element={<Login />}
          />
          <Route
            path='/register'
            element={<Register />}
          />
        </Routes>
      </div>
      </BrowserRouter>
    </div>
  );
}

export default App;
