import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import "./custom.scss";
import "bootstrap/dist/css/bootstrap.min.css";

// pages & components
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import { useUserContext } from './hooks/useUserContext';

function App() {
  const { user } = useUserContext()

  return (
    <div className="App">
      <BrowserRouter>
      <div className="pages">
        <Routes>
          <Route
            path='/'
            element={ user ? <Home /> : <Navigate to='/login' />}
          />
          <Route
            path='/login'
            element={ !user ? <Login /> : <Navigate to='/' />}
          />
          <Route
            path='/register'
            element={ !user ? <Register /> : <Navigate to='/' />}
          />
        </Routes>
      </div>
      </BrowserRouter>
    </div>
  );
}

export default App;
