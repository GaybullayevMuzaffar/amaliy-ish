import "./App.css";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import logoImg from "./assets/logoImg.png";
import Home from "./Components/Home/Home";
import About from "./Components/About/About";
import Blog from "./Components/Blog/Blog";
import FAQ from "./Components/FAQ/FAQ";
import Cart from "./Components/Cart/Cart";
import UserProfile from "./Components/UserProfile/UserProfile";
import PageNotFound from "./Components/PageNotFound/PageNoutFound";

function App() {
  return (
    <BrowserRouter>
      <nav className='navbar'>
        <div className="navbar-logo">
          <Link to="/">
            <img src={logoImg} alt="" />
          </Link>
        </div>

        <div className="navbar-links">
          <Link className='navbar-links-link' to="/">Home</Link>
          <Link className='navbar-links-link' to="/about">About us</Link>
          <Link className='navbar-links-link' to="/blog">Blog</Link>
          <Link className='navbar-links-link' to="/faq">FAQ</Link>
          <Link className='navbar-links-link' to="/cart">Cart</Link>
          <Link className='navbar-links-link' to="/userProfile">User</Link>
        </div>

        <div className="navbar-btn">
          <button>Register</button>
        </div>
      </nav>

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/blog' element={<Blog />} />
        <Route path='/faq' element={<FAQ />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/userProfile' element={<UserProfile />} />
        <Route path='*' element={<PageNotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App;