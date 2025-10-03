import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import "./custom.scss";
import "bootstrap/dist/css/bootstrap.min.css";

// pages & components
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import CreatePost from './pages/CreatePost'
import PageNotFound from './pages/PageNotFound'
import ForgotPwd from './pages/ForgotPassword';
import ResetPwd from './pages/ResetPassword';
import { useUserContext } from './hooks/useUserContext';

function App() {
  const { user } = useUserContext()

  // const AuthLayout = ({ authenticated }) => {
  //   authenticated ? <Outlet /> : <Navigate to='/'/>
  // }

  return (
    <div className="App">
      <BrowserRouter>
      <div className="pages">
        <Routes>
          <Route path='/' element={ user ? <Home /> : <Navigate to='/login' />} />
          {/* routes enabled after authenticating wrapped in AuthLayout to protect them before logging in */}
          {/* <Route element={<AuthLayout authenticated={user} />}> */}
            <Route path='/post/create' element={<CreatePost/>} />
          {/* </Route> */}
          <Route
            path='/login'
            element={ !user ? <Login /> : <Navigate to='/' />}
          />
          <Route
            path='/register'
            element={ !user ? <Register /> : <Navigate to='/' />}
          />
          <Route
            path='/reset/:id'
            element={ !user ? <ResetPwd /> : <Navigate to='/' />}
          />
          <Route
            path='/register'
            element={ !user ? <Register /> : <Navigate to='/' />}
          />
          <Route
            path='*'
            element={<PageNotFound />}
          />
        </Routes>
      </div>
      </BrowserRouter>
    </div>
  );
}

export default App;
