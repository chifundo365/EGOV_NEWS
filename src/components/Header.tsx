import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  FaTwitter, 
  FaFacebookF, 
  FaLinkedinIn, 
  FaInstagram, 
  FaYoutube,
  FaSearch
} from 'react-icons/fa';
import { FaGooglePlusG } from 'react-icons/fa6';
import "../styles/components/header.css"; 
import Clock from './Clock';

const Header = () => {
  const location = useLocation();
  const [navCollapsed, setNavCollapsed] = useState(true);

  const isActive = (path: string ) => {
    return location.pathname === path ? 'active' : '';
  };

  const handleNavToggle = () => {
    setNavCollapsed(!navCollapsed);
  };

  return (
    <>
    {/* Topbar Start */}
    <header>
      <div className="container-fluid d-none d-lg-block">
        <div className="row align-items-center px-lg-5 tool-tip">
          <div className="col-lg-9">
            <nav className="navbar navbar-expand-sm p-0">
              <ul className="navbar-nav ml-n2">
                <li className="nav-item border-right border-secondary">
                  <a className="nav-link text-body small" href="#">{<Clock/>}</a>
                </li>
                <li className="nav-item border-right border-secondary">
                  <a className="nav-link text-body small" href="#">Advertise</a>
                </li>
                <li className="nav-item border-right border-secondary">
                  <Link className="nav-link text-body small" to="/contact">Contact</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-body small" to="/login">Login</Link>
                </li>
                 <li className="nav-item">
                  <Link className="nav-link text-body small" to="/register">Register</Link>
                </li>
              </ul>
            </nav>
          </div>
          <div className="col-lg-3 text-right d-none d-md-block">
            <nav className="navbar navbar-expand-sm p-0">
              <ul className="navbar-nav ml-auto mr-n2">
                <li className="nav-item">
                  <a className="nav-link text-body" href="#"><small><FaTwitter /></small></a>
                </li>
                <li className="nav-item">
                  <a className="nav-link text-body" href="#"><small><FaFacebookF /></small></a>
                </li>
                <li className="nav-item">
                  <a className="nav-link text-body" href="#"><small><FaLinkedinIn /></small></a>
                </li>
                <li className="nav-item">
                  <a className="nav-link text-body" href="#"><small><FaInstagram /></small></a>
                </li>
                <li className="nav-item">
                  <a className="nav-link text-body" href="#"><small><FaGooglePlusG /></small></a>
                </li>
                <li className="nav-item">
                  <a className="nav-link text-body" href="#"><small><FaYoutube /></small></a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
        <div className="row align-items-center bg-white py-3 px-lg-5">
          <div className="col-lg-4">
            <Link to="/" className="navbar-brand p-0 d-none d-lg-block">
              <h1 className="m-0 display-4 text-uppercase text-primary">EGOV<span className="text-secondary font-weight-normal">News</span></h1>
            </Link>
          </div>
          {/* Commented out ad space - intentionally left without closing tag as it's commented */}
          {/* <div className="col-lg-8 text-center text-lg-right">
            <a href="https://htmlcodex.com"><img className="img-fluid" src="img/ads-728x90.png" alt="" /></a>
          </div> */}
        </div>
      </div>
      {/* Topbar End */}

      {/* Navbar Start */}
      <div className="container-fluid p-0">
        <nav className="navbar navbar-expand-lg bg-dark navbar-dark py-2 py-lg-0 px-3">
          <Link to="/" className="navbar-brand d-block d-lg-none">
            <h1 className="m-0 display-4 text-uppercase text-body">EGOV<span className="text-secondary font-weight-normal">News</span></h1>
          </Link>
          <button 
            type="button" 
            className="navbar-toggler" 
            aria-label="Toggle navigation"
            onClick={handleNavToggle}
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div
            className={`collapse navbar-collapse justify-content-between px-0 px-lg-3${navCollapsed ? '' : ' show'}`}
            id="navbarCollapse"
          >
            <div
              className="navbar-nav mr-auto py-0"
              style={{ minWidth: 300 }} // was 250
            >
              <Link to="/" className={`nav-item nav-link ${isActive('/')}`} onClick={() => setNavCollapsed(true)}>Home</Link>
              <Link to="/news" className={`nav-item nav-link ${isActive('/news')}`} onClick={() => setNavCollapsed(true)}>News</Link>
              <Link to="/local_services" className={`nav-item nav-link ${isActive('/local_services')}`} onClick={() => setNavCollapsed(true)}>Local Services</Link>
              <Link to="/resources" className={`nav-item nav-link ${isActive('/resources')}`} onClick={() => setNavCollapsed(true)}>Documents</Link>
              <Link to="/vacancies" className={`nav-item nav-link ${isActive('/vacancies')}`} onClick={() => setNavCollapsed(true)}>Vacancies</Link>
              <Link to="/events" className={`nav-item nav-link ${isActive('/events')}`} onClick={() => setNavCollapsed(true)}>Events</Link>
              <Link to="/councils" className={`nav-item nav-link ${isActive('/councils')}`} onClick={() => setNavCollapsed(true)}>Councils</Link>
              <Link to="/forum" className={`nav-item nav-link ${isActive('/forum')}`} onClick={() => setNavCollapsed(true)}>Forum</Link>
            </div>
            {/* Search bar for large devices */}
            <div className="input-group ml-auto d-none d-lg-flex" style={{ width: '100%', maxWidth: '300px' }}>
              <input type="text" className="form-control border-0" placeholder="Keyword" />
              <button className="input-group-text bg-primary text-dark border-0 px-3" type="button">
                <FaSearch />
              </button>
            </div>
            {/* Search bar for small devices */}
            <div className="input-group mt-3 d-flex d-lg-none w-100">
              <input type="text" className="form-control border-0" placeholder="Keyword" />
              <button className="input-group-text bg-primary text-dark border-0 px-3" type="button">
                <FaSearch />
              </button>
            </div>
            {/* Topbar links for small devices */}
            <ul className="navbar-nav mt-3 d-lg-none w-100">
              <li className="nav-item border-bottom border-secondary">
                <span className="nav-link text-body small">{<Clock />}</span>
              </li>
              <li className="nav-item border-bottom border-secondary">
                <a className="nav-link text-body small" href="#">Advertise</a>
              </li>
              <li className="nav-item border-bottom border-secondary">
                <Link className="nav-link text-body small" to="/contact">Contact</Link>
              </li>
              <li className="nav-item border-bottom border-secondary">
                <Link className="nav-link text-body small" to="/login">Login</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-body small" to="/register">Register</Link>
              </li>
            </ul>
          </div>
        </nav>
      </div>
      {/* Navbar End */}
    </header>
  </>
  );
};

export default Header;